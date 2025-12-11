// Verificar se há um jogador logado
const playerName = localStorage.getItem('playerName');
if (!playerName) {
    window.location.href = 'index.html';
}

// Elementos do DOM
const playerNameDisplay = document.getElementById('playerNameDisplay');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const gameGrid = document.getElementById('gameGrid');
const restartBtn = document.getElementById('restartBtn');
const logoutBtn = document.getElementById('logoutBtn');
const winModal = document.getElementById('winModal');
const winMessage = document.getElementById('winMessage');
const playAgainBtn = document.getElementById('playAgainBtn');
const backToMenuBtn = document.getElementById('backToMenuBtn');

// Variáveis do jogo
let moves = 0;
let seconds = 0;
let timerInterval = null;
let flippedCards = [];
let matchedPairs = 0;
let canFlip = true;

// Imagens dos animais
const animals = [
    'Raposa',
    'Elefante',
    'Ovelha',
    'Girafa',
    'Capivara',
    'Tigre',
    'Leão',
    'Panda'
];

// Inicializar jogo
function initGame() {
    playerNameDisplay.textContent = playerName;
    moves = 0;
    seconds = 0;
    matchedPairs = 0;
    flippedCards = [];
    canFlip = true;
    
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';
    
    // Parar timer anterior se existir
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Criar e embaralhar cartas
    const cards = [...animals, ...animals];
    shuffleArray(cards);
    
    // Limpar grid e criar novas cartas
    gameGrid.innerHTML = '';
    cards.forEach((animal, index) => {
        const card = createCard(animal, index);
        gameGrid.appendChild(card);
    });
}

// Criar elemento de carta
function createCard(animal, index) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.value = animal;
    card.dataset.index = index;
    
    const img = document.createElement('img');
    img.src = `${animal}.png`;
    img.alt = animal;
    img.onerror = function() {
        // Fallback: usar cores diferentes se imagens não existirem
        this.style.display = 'none';
        card.style.background = getColorForAnimal(animal);
        const text = document.createElement('span');
        text.textContent = animal;
        text.style.cssText = 'color: white; font-size: 12px; text-align: center;';
        card.appendChild(text);
    };
    
    card.appendChild(img);
    card.addEventListener('click', () => handleCardClick(card));
    
    return card;
}

// Cores de fallback para cada animal
function getColorForAnimal(animal) {
    const colors = {
        'Raposa': '#ff6b35',
        'Elefante': '#9b59b6',
        'Ovelha': '#3498db',
        'Girafa': '#f39c12',
        'Capivara': '#16a085',
        'Tigre': '#e67e22',
        'Leão': '#d35400',
        'Panda': '#2c3e50'
    };
    return colors[animal] || '#ff74c9';
}

// Embaralhar array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Manipular clique na carta
function handleCardClick(card) {
    // Verificações
    if (!canFlip || 
        card.classList.contains('flipped') || 
        card.classList.contains('disabled-card') ||
        flippedCards.length >= 2) {
        return;
    }
    
    // Iniciar timer no primeiro movimento
    if (moves === 0) {
        startTimer();
    }
    
    // Virar carta
    card.classList.add('flipped');
    flippedCards.push(card);
    
    // Verificar par quando duas cartas estiverem viradas
    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        canFlip = false;
        
        setTimeout(() => {
            checkMatch();
        }, 600);
    }
}

// Verificar se as cartas combinam
function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.value === card2.dataset.value) {
        // Par encontrado
        card1.classList.add('disabled-card');
        card2.classList.add('disabled-card');
        matchedPairs++;
        
        // Verificar vitória
        if (matchedPairs === animals.length) {
            setTimeout(() => {
                endGame();
            }, 500);
        }
    } else {
        // Não combinam - desvirar
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
    }
    
    flippedCards = [];
    canFlip = true;
}

// Iniciar cronômetro
function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timerDisplay.textContent = 
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

// Finalizar jogo
function endGame() {
    clearInterval(timerInterval);
    
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const timeStr = mins > 0 ? `${mins}min ${secs}s` : `${secs}s`;
    
    winMessage.innerHTML = `
        <strong>${playerName}</strong>, você completou o jogo!<br><br>
        Tempo: ${timeStr}<br>
        Movimentos: ${moves}
    `;
    
    winModal.classList.add('show');
}

// Reiniciar jogo
function restartGame() {
    winModal.classList.remove('show');
    initGame();
}

// Voltar ao menu
function logout() {
    localStorage.removeItem('playerName');
    window.location.href = 'index.html';
}

// Event Listeners
restartBtn.addEventListener('click', restartGame);
logoutBtn.addEventListener('click', logout);
playAgainBtn.addEventListener('click', restartGame);
backToMenuBtn.addEventListener('click', logout);

// Fechar modal ao clicar fora
winModal.addEventListener('click', (e) => {
    if (e.target === winModal) {
        winModal.classList.remove('show');
    }
});

// Iniciar jogo ao carregar
initGame();