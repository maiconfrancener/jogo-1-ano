const questions = [
    // Notação Científica
    { question: "Escreva 3400000 em notação científica.", answer: "3,4 × 10^6", options: ["3,4 × 10^6", "34 × 10^5", "0,34 × 10^7", "3,4 × 10^5"] },
    { question: "Escreva 0,000056 em notação científica.", answer: "5,6 × 10^-5", options: ["5,6 × 10^-5", "56 × 10^-6", "0,56 × 10^-4", "5,6 × 10^-6"] },
    { question: "(2 × 10^3) × (3 × 10^4) = ?", answer: "6 × 10^7", options: ["6 × 10^7", "5 × 10^7", "6 × 10^12", "2 × 10^12"] },
    { question: "(8 × 10^5) ÷ (2 × 10^2) = ?", answer: "4 × 10^3", options: ["4 × 10^3", "4 × 10^7", "2 × 10^3", "8 × 10^7"] },
    { question: "Qual é o valor de 7,2 × 10^4 em forma decimal?", answer: "72000", options: ["72000", "7200", "720000", "72"] },
    { question: "Escreva 0,00000089 em notação científica.", answer: "8,9 × 10^-7", options: ["8,9 × 10^-7", "89 × 10^-8", "0,89 × 10^-6", "8,9 × 10^-6"] },
    { question: "(4 × 10^2) + (3 × 10^2) = ?", answer: "7 × 10^2", options: ["7 × 10^2", "7 × 10^4", "12 × 10^2", "7 × 10^3"] },
    { question: "Qual é o expoente de 10 em 5,4 × 10^8?", answer: "8", options: ["8", "5", "4", "54"] },
    { question: "Converta 123000 para notação científica.", answer: "1,23 × 10^5", options: ["1,23 × 10^5", "12,3 × 10^4", "0,123 × 10^6", "1,23 × 10^6"] },
    { question: "(6 × 10^3) × (5 × 10^2) = ?", answer: "3 × 10^6", options: ["3 × 10^6", "3 × 10^5", "15 × 10^5", "6 × 10^6"] },
    { question: "Escreva 0,007 em notação científica.", answer: "7 × 10^-3", options: ["7 × 10^-3", "0,7 × 10^-2", "7 × 10^-2", "70 × 10^-4"] },
    { question: "Qual é o valor de 2,5 × 10^-4 em decimal?", answer: "0,00025", options: ["0,00025", "0,0025", "0,025", "0,000025"] },
    { question: "(9 × 10^4) ÷ (3 × 10^2) = ?", answer: "3 × 10^2", options: ["3 × 10^2", "3 × 10^6", "9 × 10^2", "3 × 10^4"] },
    { question: "Converta 4560000 para notação científica.", answer: "4,56 × 10^6", options: ["4,56 × 10^6", "45,6 × 10^5", "0,456 × 10^7", "4,56 × 10^5"] },
    // Porcentagem
    { question: "Qual é 20% de 150?", answer: "30", options: ["30", "20", "15", "25"] },
    { question: "50 é quantos por cento de 200?", answer: "25%", options: ["25%", "50%", "20%", "30%"] },
    { question: "Um item custa R$80 e tem 15% de desconto. Qual o valor do desconto?", answer: "R$12", options: ["R$12", "R$15", "R$10", "R$8"] },
    { question: "Qual é 75% de 400?", answer: "300", options: ["300", "325", "275", "350"] },
    { question: "Um produto de R$200 aumenta 10%. Qual o novo preço?", answer: "R$220", options: ["R$220", "R$210", "R$230", "R$200"] },
    { question: "40 é quantos por cento de 160?", answer: "25%", options: ["25%", "40%", "20%", "30%"] },
    { question: "Um item de R$50 tem 20% de desconto. Qual o preço final?", answer: "R$40", options: ["R$40", "R$45", "R$30", "R$42"] },
    { question: "Qual é 10% de 90?", answer: "9", options: ["9", "10", "8", "12"] },
    { question: "120 é quantos por cento de 600?", answer: "20%", options: ["20%", "25%", "15%", "30%"] },
    { question: "Um produto de R$300 tem 5% de desconto. Qual o valor do desconto?", answer: "R$15", options: ["R$15", "R$10", "R$20", "R$12"] },
    { question: "Qual é 60% de 250?", answer: "150", options: ["150", "160", "140", "170"] },
    { question: "Um item de R$100 aumenta 25%. Qual o novo preço?", answer: "R$125", options: ["R$125", "R$120", "R$130", "R$115"] },
    { question: "80 é quantos por cento de 400?", answer: "20%", options: ["20%", "25%", "15%", "30%"] },
    { question: "Um item de R$150 tem 30% de desconto. Qual o preço final?", answer: "R$105", options: ["R$105", "R$110", "R$120", "R$100"] }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;
let godMode = false;
let usedQuestions = [];
let remainingQuestions = [...questions];

const startButton = document.getElementById('start-button');
const gameDiv = document.getElementById('game');
const questionDiv = document.getElementById('question');
const optionsDiv = document.getElementById('options');
const timerDiv = document.getElementById('timer');
const scoreDiv = document.getElementById('score');
const skipButton = document.getElementById('skip');
const notebookButton = document.getElementById('notebook-btn');
const giveUpButton = document.getElementById('give-up');
const nextButton = document.getElementById('next-button');
const notebookDiv = document.getElementById('notebook');
const godModeButton = document.getElementById('god-mode');

startButton.addEventListener('click', startGame);
skipButton.addEventListener('click', skipQuestion);
notebookButton.addEventListener('click', toggleNotebook);
giveUpButton.addEventListener('click', giveUp);
nextButton.addEventListener('click', nextQuestion);
godModeButton.addEventListener('click', toggleGodMode);

function startGame() {
    startButton.style.display = 'none';
    gameDiv.style.display = 'block';
    resetGame();
    loadQuestion();
}

function resetGame() {
    currentQuestion = 0;
    score = 0;
    timeLeft = 30;
    usedQuestions = [];
    remainingQuestions = [...questions];
    scoreDiv.textContent = `Pontuação: ${score}`;
    clearInterval(timer);
}

function loadQuestion() {
    if (currentQuestion >= 28 || remainingQuestions.length === 0) {
        endGame();
        return;
    }

    // Escolhe uma questão aleatória
    const randomIndex = Math.floor(Math.random() * remainingQuestions.length);
    const question = remainingQuestions[randomIndex];
    usedQuestions.push(question);
    remainingQuestions.splice(randomIndex, 1);

    questionDiv.textContent = question.question;
    optionsDiv.innerHTML = '';
    question.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.addEventListener('click', () => checkAnswer(option, question.answer));
        optionsDiv.appendChild(button);
    });

    timeLeft = 30;
    timerDiv.textContent = `Tempo: ${timeLeft}s`;
    clearInterval(timer);
    if (!godMode) {
        salido = setInterval(updateTimer, 1000);
    }
    nextButton.style.display = 'none';
    enableButtons();
}

function checkAnswer(selected, correct) {
    if (godMode) {
        alert(`Resposta correta: ${correct}`);
        nextButton.style.display = 'block';
        return;
    }

    disableButtons();
    clearInterval(timer);
    if (selected === correct) {
        score += 10;
        scoreDiv.textContent = `Pontuação: ${score}`;
        alert('Correto!');
    } else {
        alert(`Errado! A resposta correta é: ${correct}`);
    }
    nextButton.style.display = 'block';
}

function updateTimer() {
    timeLeft--;
    timerDiv.textContent = `Tempo: ${timeLeft}s`;
    if (timeLeft <= 0) {
        clearInterval(timer);
        disableButtons();
        alert('Tempo esgotado!');
        nextButton.style.display = 'block';
    }
}

function skipQuestion() {
    if (godMode) return;
    clearInterval(timer);
    disableButtons();
    nextButton.style.display = 'block';
}

function toggleNotebook() {
    notebookDiv.style.display = notebookDiv.style.display === 'none' ? 'block' : 'none';
}

function giveUp() {
    clearInterval(timer);
    endGame();
}

function nextQuestion() {
    currentQuestion++;
    loadQuestion();
}

function endGame() {
    clearInterval(timer);
    questionDiv.textContent = `Fim do jogo! Sua pontuação final: ${score}`;
    optionsDiv.innerHTML = '';
    actionButtons.style.display = 'none';
    timerDiv.style.display = 'none';
    scoreDiv.textContent = `Pontuação: ${score}`;
    nextButton.style.display = 'none';
    startButton.style.display = 'block';
    startButton.textContent = 'Jogar