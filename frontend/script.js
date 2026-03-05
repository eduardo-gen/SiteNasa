document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('birth-date');
    const exploreBtn = document.getElementById('explore-btn');
    const resultSection = document.getElementById('result-section');
    const imageTitle = document.getElementById('image-title');
    const nasaImage = document.getElementById('nasa-image');
    const nasaVideo = document.getElementById('nasa-video');
    const imageDescription = document.getElementById('image-description');
    const errorMsg = document.getElementById('error-msg');
    const loader = document.getElementById('loader');

    // Define data máxima como hoje
    const today = new Date().toISOString().split('T')[0];
    dateInput.max = today;

    exploreBtn.addEventListener('click', async () => {
        const date = dateInput.value;
        if (!date) {
            showError('Por favor, selecione uma data válida.');
            return;
        }

        resetUI();
        loader.style.display = 'block';
        resultSection.classList.remove('hidden');

        try {
            const response = await fetch(`http://localhost:5000/api/nasa-image?date=${date}`);
            const data = await response.json();

            if (response.ok) {
                displayResult(data);
            } else {
                showError(data.details || 'Erro ao buscar dados da NASA.');
            }
        } catch (error) {
            showError('Não foi possível conectar ao servidor. Certifique-se de que o backend está rodando.');
            console.error(error);
        } finally {
            loader.style.display = 'none';
        }
    });

    function displayResult(data) {
        imageTitle.textContent = data.title;
        imageDescription.textContent = data.explanation;

        if (data.media_type === 'image') {
            nasaImage.src = data.url;
            nasaImage.classList.remove('hidden');
            nasaVideo.classList.add('hidden');
        } else if (data.media_type === 'video') {
            nasaVideo.src = data.url;
            nasaVideo.classList.remove('hidden');
            nasaImage.classList.add('hidden');
        }

        resultSection.classList.remove('hidden');
    }

    function showError(msg) {
        errorMsg.textContent = msg;
        errorMsg.classList.remove('hidden');
        resultSection.classList.add('hidden');
    }

    function resetUI() {
        errorMsg.classList.add('hidden');
        resultSection.classList.add('hidden');
        nasaImage.classList.add('hidden');
        nasaVideo.classList.add('hidden');
        nasaImage.src = '';
        nasaVideo.src = '';
    }
});
