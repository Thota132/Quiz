const allQuestions = [
  { question: "Capital of France?", answers: ["Berlin","Madrid","Paris","Rome"], correct: "Paris" },
  { question: "Which planet is known as the Red Planet?", answers: ["Venus","Mars","Jupiter","Saturn"], correct: "Mars" },
  { question: "Largest ocean on Earth?", answers: ["Atlantic","Pacific","Indian","Arctic"], correct: "Pacific" },
  { question: "Who wrote 'Romeo and Juliet'?", answers: ["Shakespeare","Charles Dickens","Mark Twain","Leo Tolstoy"], correct: "Shakespeare" },
  { question: "Fastest land animal?", answers: ["Cheetah","Horse","Lion","Tiger"], correct: "Cheetah" },
  { question: "Chemical symbol for Gold?", answers: ["Au","Ag","Gd","Go"], correct: "Au" },
  { question: "Which gas do plants absorb for photosynthesis?", answers: ["Oxygen","Nitrogen","Carbon Dioxide","Helium"], correct: "Carbon Dioxide" },
  { question: "First man to walk on the moon?", answers: ["Neil Armstrong","Buzz Aldrin","Yuri Gagarin","Michael Collins"], correct: "Neil Armstrong" },
  { question: "Smallest prime number?", answers: ["0","1","2","3"], correct: "2" },
  { question: "H2O is the chemical formula for?", answers: ["Hydrogen Peroxide","Water","Ozone","Salt"], correct: "Water" },
  { question: "Currency of Japan?", answers: ["Yuan","Won","Yen","Ringgit"], correct: "Yen" },
  { question: "Which continent is the Sahara Desert in?", answers: ["Asia","Africa","Australia","South America"], correct: "Africa" },
  { question: "Instrument used to measure temperature?", answers: ["Barometer","Thermometer","Hygrometer","Altimeter"], correct: "Thermometer" },
  { question: "Who painted the Mona Lisa?", answers: ["Van Gogh","Leonardo da Vinci","Picasso","Michelangelo"], correct: "Leonardo da Vinci" },
  { question: "Which is the hardest natural substance?", answers: ["Diamond","Gold","Iron","Granite"], correct: "Diamond" },
  { question: "Which planet has the most moons?", answers: ["Earth","Saturn","Jupiter","Neptune"], correct: "Saturn" },
  { question: "Speed of light is approximately?", answers: ["3x10^8 m/s","3x10^6 m/s","3x10^5 m/s","3x10^7 m/s"], correct: "3x10^8 m/s" },
  { question: "Which country hosted the 2016 Summer Olympics?", answers: ["China","Brazil","UK","Russia"], correct: "Brazil" },
  { question: "First element on the periodic table?", answers: ["Helium","Hydrogen","Lithium","Oxygen"], correct: "Hydrogen" },
  { question: "Who discovered gravity?", answers: ["Newton","Einstein","Galileo","Faraday"], correct: "Newton" },
  { question: "World’s longest river?", answers: ["Amazon","Nile","Yangtze","Mississippi"], correct: "Nile" },
  { question: "Which organ pumps blood?", answers: ["Brain","Liver","Heart","Lungs"], correct: "Heart" },
  { question: "How many continents are there?", answers: ["5","6","7","8"], correct: "7" },
  { question: "Which gas is most abundant in the Earth’s atmosphere?", answers: ["Oxygen","Nitrogen","Carbon Dioxide","Argon"], correct: "Nitrogen" },
  { question: "Who invented the telephone?", answers: ["Alexander Graham Bell","Edison","Marconi","Tesla"], correct: "Alexander Graham Bell" },
  { question: "Which is the tallest mountain in the world?", answers: ["K2","Kangchenjunga","Everest","Makalu"], correct: "Everest" },
  { question: "Which blood type is known as universal donor?", answers: ["A","B","O negative","AB positive"], correct: "O negative" },
  { question: "Which instrument measures atmospheric pressure?", answers: ["Thermometer","Barometer","Altimeter","Anemometer"], correct: "Barometer" },
  { question: "Which is the largest mammal?", answers: ["Elephant","Blue Whale","Giraffe","Hippopotamus"], correct: "Blue Whale" },
  { question: "Primary language spoken in Brazil?", answers: ["Spanish","Portuguese","English","French"], correct: "Portuguese" }
];


const setupContainer = document.getElementById("setup-container");
const quizContainer = document.getElementById("quiz-container");
const scoreContainer = document.getElementById("score-container");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

let selectedQuestions = [];
let currentIndex = 0;
let score = 0;
let timePerQuestion = 10;
let timerInterval;

startBtn.addEventListener("click", () => {
  const numQ = parseInt(document.getElementById("num-questions").value);
  timePerQuestion = parseInt(document.getElementById("time-per-question").value);
  startQuiz(numQ);
});

restartBtn.addEventListener("click", () => location.reload());

function startQuiz(numQuestions) {
  setupContainer.classList.add("hide");
  quizContainer.classList.remove("hide");

  // Randomly pick questions
  selectedQuestions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, numQuestions);
  currentIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  resetState();
  const q = selectedQuestions[currentIndex];
  questionElement.textContent = q.question;

  q.answers.forEach(ans => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.classList.add("answer-btn");
    btn.addEventListener("click", () => selectAnswer(btn, ans === q.correct));
    answerButtons.appendChild(btn);
  });

  startTimer();
}

function resetState() {
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
  clearInterval(timerInterval);
}

function selectAnswer(button, correct) {
  // highlight selected
  [...answerButtons.children].forEach(btn => btn.classList.remove("selected"));
  button.classList.add("selected");

  // disable all buttons after selection
  [...answerButtons.children].forEach(btn => btn.disabled = true);

  if (correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    // highlight correct answer
    const q = selectedQuestions[currentIndex];
    [...answerButtons.children].forEach(btn => {
      if (btn.textContent === q.correct) btn.classList.add("correct");
    });
  }
  nextButton.style.display = "inline-block";
  clearInterval(timerInterval);
}

nextButton.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < selectedQuestions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function startTimer() {
  let timeLeft = timePerQuestion;
  timerElement.textContent = timeLeft;
  timerInterval = setInterval(() => {
    timeLeft--;
    timerElement.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      // Auto move to next question if time runs out
      [...answerButtons.children].forEach(btn => btn.disabled = true);
      nextButton.style.display = "inline-block";
      // Show correct answer
      const q = selectedQuestions[currentIndex];
      [...answerButtons.children].forEach(btn => {
        if (btn.textContent === q.correct) btn.classList.add("correct");
      });
    }
  }, 1000);
}

function showScore() {
  quizContainer.classList.add("hide");
  scoreContainer.classList.remove("hide");
  scoreElement.textContent = `${score} / ${selectedQuestions.length}`;
}
