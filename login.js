const input = document.getElementById('playerName');
const button = document.getElementById('playButton');
const form = document.getElementById('loginForm');

// Validar input e habilitar botão
input.addEventListener('input', (e) => {
    const name = e.target.value.trim();
    
    if (name.length >= 2) {
        button.disabled = false;
    } else {
        button.disabled = true;
    }
});

// Salvar nome e redirecionar para o jogo
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const playerName = input.value.trim();
    
    if (playerName.length >= 2) {
        // Salvar nome no localStorage
        localStorage.setItem('playerName', playerName);
        
        // Redirecionar para a página do jogo
        window.location.href = 'game.html';
    }
});