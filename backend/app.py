import os
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import urllib3

# Desativa avisos de SSL (importante quando se usa verify=False)
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

# Carrega variáveis de ambiente do arquivo .env
load_dotenv()

app = Flask(__name__)
CORS(app)  # Permite que o frontend acesse o backend

NASA_API_KEY = os.getenv("NASA_API_KEY")
NASA_APOD_URL = "https://api.nasa.gov/planetary/apod"

@app.route('/api/nasa-image', methods=['GET'])
def get_nasa_image():
    date = request.args.get('date')
    
    if not date:
        return jsonify({"error": "A data é obrigatória (formato YYYY-MM-DD)"}), 400

    try:
        params = {
            "api_key": NASA_API_KEY,
            "date": date
        }
        
        # O verify=False ignora erros de certificado SSL (comum em algumas redes)
        response = requests.get(NASA_APOD_URL, params=params, verify=False)
        
        if response.status_code == 200:
            return jsonify(response.json())
        else:
            return jsonify({
                "error": "Erro na API da NASA", 
                "details": response.json().get("msg", "Erro desconhecido")
            }), response.status_code

    except Exception as e:
        print(f"Erro detalhado: {str(e)}") # Imprime o erro no terminal do Python
        return jsonify({
            "error": "Erro interno no servidor",
            "details": str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
