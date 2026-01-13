// const apiUrl = "https://quizapi.io/api/v1/questions?apiKey?&limit=10&category=Linux&difficulty=Easy";
// const apiKey = "gDodrsd0t2TIVZftkniEdghsc5meZ1m1NMUY2NJ7";

// async function fetchQuizQuestions() {
//     try {
//         const response = await fetch(`${apiUrl.replace('apiKey?', `apiKey=${apiKey}`)}`);
//         if (!response.ok) {
//             throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const data = await response.json();
//         console.log("Fetched quiz questions:", data);
//     } catch (error) {
//         console.error("Error fetching quiz questions:", error);
//         return [];
//     }   
// }
// fetchQuizQuestions();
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
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false }
    ]
  },
  {
    question: "Who is the father of JavaScript?",
    answers: [
      { text: "Dennis Ritchie", correct: false },
      { text: "Brendan Eich", correct: true },
      { text: "James Gosling", correct: false },
      { text: "Guido van Rossum", correct: false }
    ]
  },
  {
    question: "Which language is used for web styling?",
    answers: [
      { text: "HTML", correct: false },
      { text: "JavaScript", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false }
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