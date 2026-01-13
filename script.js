const questions = [
 {
  question: "Which is the largest desert in the world?",
  answers: [
    { text: "Kalahari", correct: false },
    { text: "Gobi", correct: false },
    { text: "Sahara", correct: false },
    { text: "Antarctica", correct: true }
  ]
},
{
  question: "Which planet is known as the Red Planet?",
  answers: [
    { text: "Earth", correct: false },
    { text: "Mars", correct: true },
    { text: "Venus", correct: false },
    { text: "Jupiter", correct: false }
  ]
},
{
  question: "What is the capital of India?",
  answers: [
    { text: "Mumbai", correct: false },
    { text: "New Delhi", correct: true },
    { text: "Kolkata", correct: false },
    { text: "Chennai", correct: false }
  ]
},
{
  question: "Who invented the computer?",
  answers: [
    { text: "Alan Turing", correct: false },
    { text: "Charles Babbage", correct: true },
    { text: "Bill Gates", correct: false },
    { text: "Steve Jobs", correct: false }
  ]
},
{
  question: "Which is the largest ocean in the world?",
  answers: [
    { text: "Indian Ocean", correct: false },
    { text: "Atlantic Ocean", correct: false },
    { text: "Pacific Ocean", correct: true },
    { text: "Arctic Ocean", correct: false }
  ]
},
{
  question: "Which gas do plants absorb from the atmosphere?",
  answers: [
    { text: "Oxygen", correct: false },
    { text: "Carbon Dioxide", correct: true },
    { text: "Nitrogen", correct: false },
    { text: "Hydrogen", correct: false }
  ]
},
{
  question: "Which language is used to style web pages?",
  answers: [
    { text: "HTML", correct: false },
    { text: "CSS", correct: true },
    { text: "JavaScript", correct: false },
    { text: "Python", correct: false }
  ]
},
{
  question: "What does CPU stand for?",
  answers: [
    { text: "Central Program Unit", correct: false },
    { text: "Central Processing Unit", correct: true },
    { text: "Computer Processing Unit", correct: false },
    { text: "Control Processing Unit", correct: false }
  ]
},
{
  question: "Which data structure follows LIFO?",
  answers: [
    { text: "Queue", correct: false },
    { text: "Stack", correct: true },
    { text: "Array", correct: false },
    { text: "Linked List", correct: false }
  ]
},
{
  question: "Which year did India get independence?",
  answers: [
    { text: "1945", correct: false },
    { text: "1947", correct: true },
    { text: "1950", correct: false },
    { text: "1942", correct: false }
  ]
},
{
  question: "Which is the smallest prime number?",
  answers: [
    { text: "1", correct: false },
    { text: "2", correct: true },
    { text: "3", correct: false },
    { text: "5", correct: false }
  ]
},
{
  question: "Which device is used to input text?",
  answers: [
    { text: "Monitor", correct: false },
    { text: "Keyboard", correct: true },
    { text: "Printer", correct: false },
    { text: "Speaker", correct: false }
  ]
},
{
  question: "Which continent has the most countries?",
  answers: [
    { text: "Asia", correct: false },
    { text: "Africa", correct: true },
    { text: "Europe", correct: false },
    { text: "South America", correct: false }
  ]
},
{
  question: "What is the full form of RAM?",
  answers: [
    { text: "Read Access Memory", correct: false },
    { text: "Random Access Memory", correct: true },
    { text: "Rapid Access Memory", correct: false },
    { text: "Run Access Memory", correct: false }
  ]
}

];

const question = document.getElementById("question");
const answersBox = document.getElementById("ansBtns");
const nextButton = document.getElementById("nextBtn");
const winPick = document.getElementById("winImg");
const winPicks = document.getElementById("scoreImg");

winPick.style.display = "none";
winPicks.style.display = "none";

let currentQuestionIndex = 0;
let score = 0;


function showQuestion() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  displayQuestion();
}

function displayQuestion() {
  resetState();

  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  question.innerHTML = `${questionNo}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach(answer => {
    const answerBtn = document.createElement('button');
    answerBtn.innerHTML = answer.text;
    answerBtn.classList.add('ansBtn');
    answersBox.appendChild(answerBtn);
    if (answer.correct) {
      answerBtn.dataset.correct = answer.correct;
    }
    answerBtn.addEventListener('click', selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answersBox.firstChild) {
    answersBox.removeChild(answersBox.firstChild);
  }
  winPick.style.display = "none";
  winPicks.style.display = "none";
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }
  Array.from(answersBox.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  if (score == questions.length) {
    question.innerHTML = `Excellent! You scored ${score} out of ${questions.length}!`;
    winPick.style.display = "block";
  } else {
    question.innerHTML = `You scored ${score} out of ${questions.length}!`;
    winPicks.style.display = "block";
  }
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    displayQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextQuestion();
  } else {
    showQuestion();
  }
});

showQuestion();