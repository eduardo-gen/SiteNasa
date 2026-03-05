# NASA APOD Explorer

Este é um projeto simples que consome a API da NASA (Astronomy Picture of the Day) usando um backend em Flask e um frontend em HTML/CSS/JS.

## 🚀 Como Iniciar o Projeto

Siga os passos abaixo para preparar o ambiente e rodar a aplicação.

### 1. Preparação do Backend (Ambiente Virtual)

O backend utiliza um ambiente virtual Python para as dependências.

1.  Abra o terminal na pasta raiz do projeto.
2.  Navegue até a pasta `backend`:
    ```powershell
    cd backend
    ```
3.  Ative o ambiente virtual (Windows):
    ```powershell
    .\venv\Scripts\Activate.ps1
    ```

### 2. Rodando o Servidor Backend

Com o ambiente virtual ativado:

1.  Certifique-se de que o arquivo `.env` contém sua chave da API da NASA (`NASA_API_KEY`).
2.  Inicie o servidor Flask:
    ```powershell
    python app.py
    ```
    O servidor rodará em `http://localhost:5000`.

### 3. Rodando o Frontend

O frontend é composto por arquivos estáticos e pode ser aberto diretamente no navegador.

1.  Navegue até a pasta `frontend`.
2.  Abra o arquivo `index.html` em qualquer navegador (Chrome, Edge, Firefox, etc.).
    *   *Dica: Você pode simplesmente arrastar o arquivo `index.html` para uma aba do navegador.*

## 🛠️ Tecnologias Utilizadas

- **Backend**: Python, Flask, Flask-CORS, Requests, Dotenv.
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla).
- **API**: [NASA API (APOD)](https://api.nasa.gov/).

---
*Nota: Certifique-se de que o backend está rodando antes de tentar buscar imagens no frontend.*
