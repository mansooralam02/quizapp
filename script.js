const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: ["Java", "C", "Python", "JavaScript"],
    correct: 3
  },
  {
    question: "What does CSS stand for?",
    answers: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style System", "Creative Style Syntax"],
    correct: 1
  },
  {
    question: "What year was JavaScript launched?",
    answers: ["1996", "1995", "1994", "None of the above"],
    correct: 1
  },
  {
    question: "Which company developed Java?",
    answers: ["Microsoft", "Apple", "Sun Microsystems", "IBM"],
    correct: 2
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;
  const buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach((btn, index) => {
    btn.innerText = q.answers[index];
    btn.disabled = false;
    btn.style.background = "#6a82fb";
  });
  document.getElementById("next-btn").style.display = "none";
}

function checkAnswer(selected) {
  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach(btn => btn.disabled = true);

  if (selected === q.correct) {
    buttons[selected].style.background = "#00b894"; // green
    score++;
  } else {
    buttons[selected].style.background = "#d63031"; // red
    buttons[q.correct].style.background = "#00b894"; // correct answer green
  }

  document.getElementById("next-btn").style.display = "block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("score").innerText = `${score} / ${questions.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("result").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  loadQuestion();
}

// Initial load
loadQuestion();