// ===== PREGUNTAS DE FÚTBOL =====
const questions = [
  {
    question: "¿Qué país ganó la Copa del Mundo FIFA 2022 en Qatar?",
    options: ["Francia", "Argentina", "Brasil", "Croacia"],
    correct: 1
  },
  {
    question: "¿Quién es el máximo goleador en la historia de los Mundiales?",
    options: ["Ronaldo Nazário", "Pelé", "Miroslav Klose", "Lionel Messi"],
    correct: 2
  },
  {
    question: "¿En qué año se jugó el primer Mundial de fútbol?",
    options: ["1926", "1934", "1930", "1928"],
    correct: 2
  },
  {
    question: "¿Qué club tiene más títulos de Champions League / Copa de Europa?",
    options: ["AC Milan", "Barcelona", "Real Madrid", "Bayern Múnich"],
    correct: 2
  },
  {
    question: "¿Quién ganó el Balón de Oro 2023?",
    options: ["Kylian Mbappé", "Erling Haaland", "Lionel Messi", "Vinícius Jr."],
    correct: 2
  },
  {
    question: "¿Cuántos jugadores tiene cada equipo en el campo de juego?",
    options: ["10", "12", "9", "11"],
    correct: 3
  },
  {
    question: "¿Qué selección ganó la primera Copa del Mundo (1930)?",
    options: ["Argentina", "Brasil", "Uruguay", "Italia"],
    correct: 2
  },
  {
    question: "¿En qué estadio se jugó la final del Mundial 2014?",
    options: ["Estadio Azteca", "Wembley", "Maracaná", "Lusail"],
    correct: 2
  },
  {
    question: "¿Qué jugador es conocido como 'El Fenómeno'?",
    options: ["Zinedine Zidane", "Ronaldo Nazário", "Ronaldinho", "Diego Maradona"],
    correct: 1
  },
  {
    question: "¿Cuántas Copas del Mundo ganó Brasil en total?",
    options: ["4", "6", "3", "5"],
    correct: 3
  }
];

// ===== ESTADO DEL JUEGO =====
let currentQuestion = 0;
let score = 0;
let answered = false;

// ===== PARTÍCULAS DE FONDO =====
function createParticles() {
  const container = document.getElementById('bgParticles');
  const colors = ['#6c5ce7', '#00cec9', '#a29bfe', '#81ecec', '#fd79a8'];

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = color;
    particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(particle);
  }
}

// ===== NAVEGACIÓN DE PANTALLAS =====
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  target.classList.remove('active');
  // Force reflow to restart animation
  void target.offsetWidth;
  target.classList.add('active');
}

// ===== INICIAR JUEGO =====
function startGame() {
  currentQuestion = 0;
  score = 0;
  answered = false;
  showScreen('quizScreen');
  loadQuestion();
}

// ===== CARGAR PREGUNTA =====
function loadQuestion() {
  answered = false;
  const q = questions[currentQuestion];

  // Actualizar contador y barra
  document.getElementById('questionCounter').textContent =
    `Pregunta ${currentQuestion + 1}/10`;
  document.getElementById('scoreDisplay').textContent =
    `⭐ ${score} pts`;
  document.getElementById('progressBar').style.width =
    ((currentQuestion + 1) / 10 * 100) + '%';

  // Mostrar pregunta
  document.getElementById('questionText').textContent = q.question;

  // Generar opciones
  const container = document.getElementById('optionsContainer');
  container.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  q.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.id = `option-${index}`;
    btn.innerHTML = `
      <span class="option-letter">${letters[index]}</span>
      <span class="option-text">${option}</span>
    `;
    btn.addEventListener('click', () => selectAnswer(index));
    container.appendChild(btn);
  });

  // Ocultar feedback
  document.getElementById('feedbackArea').classList.add('hidden');
}

// ===== SELECCIONAR RESPUESTA =====
function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentQuestion];
  const isCorrect = selectedIndex === q.correct;
  const feedbackArea = document.getElementById('feedbackArea');
  const feedbackContent = document.getElementById('feedbackContent');

  // Deshabilitar todas las opciones
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.classList.add('disabled');
  });

  const selectedBtn = document.getElementById(`option-${selectedIndex}`);
  const correctBtn = document.getElementById(`option-${q.correct}`);

  if (isCorrect) {
    score++;
    selectedBtn.classList.add('correct');
    feedbackContent.className = 'feedback-content correct-feedback';
    feedbackContent.innerHTML = '✅ ¡Correcto! ¡Sos un crack!';
  } else {
    selectedBtn.classList.add('wrong');
    correctBtn.classList.add('highlight-correct');
    feedbackContent.className = 'feedback-content wrong-feedback';
    feedbackContent.innerHTML =
      `❌ Incorrecto. La respuesta correcta era: <strong>${q.options[q.correct]}</strong>`;
  }

  // Actualizar puntaje
  document.getElementById('scoreDisplay').textContent = `⭐ ${score} pts`;

  // Mostrar feedback
  feedbackArea.classList.remove('hidden');

  // Cambiar texto del botón si es la última
  const btnNext = document.getElementById('btnNext');
  if (currentQuestion === questions.length - 1) {
    btnNext.textContent = 'Ver resultados →';
  } else {
    btnNext.textContent = 'Siguiente →';
  }
}

// ===== SIGUIENTE PREGUNTA =====
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion >= questions.length) {
    showResults();
  } else {
    loadQuestion();
  }
}

// ===== MOSTRAR RESULTADOS =====
function showResults() {
  showScreen('resultScreen');

  const percentage = (score / 10) * 100;
  const resultIcon = document.getElementById('resultIcon');
  const resultTitle = document.getElementById('resultTitle');
  const resultMessage = document.getElementById('resultMessage');
  const rewardArea = document.getElementById('rewardArea');
  const scoreCircle = document.getElementById('scoreCircle');

  document.getElementById('finalScore').textContent = score;

  if (score === 10) {
    resultIcon.textContent = '🏆';
    resultTitle.textContent = '¡PERFECTO! ¡Sos un genio!';
    resultMessage.textContent = 'Respondiste todas las preguntas correctamente. ¡Sos el verdadero crack del fútbol!';
    rewardArea.classList.remove('hidden');
    scoreCircle.style.borderColor = 'var(--success)';
    launchConfetti();
  } else if (score >= 7) {
    resultIcon.textContent = '🥇';
    resultTitle.textContent = '¡Excelente!';
    resultMessage.textContent = `Acertaste ${score} de 10. ¡Muy bien! Sabés mucho de fútbol.`;
    rewardArea.classList.remove('hidden');
    scoreCircle.style.borderColor = 'var(--success)';
    launchConfetti();
  } else if (score >= 5) {
    resultIcon.textContent = '⚽';
    resultTitle.textContent = '¡Nada mal!';
    resultMessage.textContent = `Acertaste ${score} de 10. Buen intento, pero podés mejorar.`;
    rewardArea.classList.add('hidden');
    scoreCircle.style.borderColor = 'var(--warning)';
  } else {
    resultIcon.textContent = '😅';
    resultTitle.textContent = '¡Seguí intentando!';
    resultMessage.textContent = `Acertaste solo ${score} de 10. ¡No te rindas, la práctica hace al maestro!`;
    rewardArea.classList.add('hidden');
    scoreCircle.style.borderColor = 'var(--error)';
  }
}

// ===== CONFETTI =====
function launchConfetti() {
  const colors = ['#6c5ce7', '#00cec9', '#fd79a8', '#fdcb6e', '#00b894', '#e17055', '#a29bfe'];

  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = (Math.random() * 10 + 5) + 'px';
    confetti.style.height = (Math.random() * 10 + 5) + 'px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
    confetti.style.animationDelay = (Math.random() * 1.5) + 's';
    document.body.appendChild(confetti);

    // Limpiar después de la animación
    setTimeout(() => confetti.remove(), 5000);
  }
}

// ===== REINICIAR JUEGO =====
function restartGame() {
  startGame();
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
});
