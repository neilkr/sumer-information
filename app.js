const cities = {
  uruk: { number: "01 / 05", symbol: "𒀭", label: "THE GREAT CITY", name: "Uruk", description: "One of the world's earliest great cities, Uruk was home to monumental temples and some of the earliest known writing.", known: "Early writing & grand temples" },
  nippur: { number: "02 / 05", symbol: "✳", label: "THE SACRED CENTER", name: "Nippur", description: "A sacred city for many Sumerians, Nippur was home to the great temple of Enlil, an important god of wind and authority.", known: "Enlil's temple & religious life" },
  lagash: { number: "03 / 05", symbol: "𒀸", label: "THE CITY-STATE", name: "Lagash", description: "Lagash was a powerful city-state known through inscriptions, beautiful carved monuments, and a long rivalry with nearby Umma.", known: "Art, rulers & ancient inscriptions" },
  ur: { number: "04 / 05", symbol: "𒆳", label: "THE ROYAL CITY", name: "Ur", description: "A thriving city near the ancient Gulf, Ur is famous for its royal cemetery and the great ziggurat built under King Ur-Nammu.", known: "Royal tombs & the Great Ziggurat" },
  eridu: { number: "05 / 05", symbol: "≈", label: "THE ANCIENT BEGINNING", name: "Eridu", description: "Sumerian tradition remembered Eridu as the first city. Its long history includes temples associated with Enki, god of wisdom and fresh water.", known: "Early temples & the god Enki" }
};

const pins = document.querySelectorAll(".map-pin");
const visitedCities = new Set();
const passport = document.getElementById("passport");
passport.hidden = false;
pins.forEach((pin) => {
  pin.addEventListener("click", () => {
    const city = cities[pin.dataset.city];
    if (!city) return;
    for (const otherPin of pins) {
      const selected = otherPin === pin;
      otherPin.classList.toggle("active", selected);
      otherPin.setAttribute("aria-pressed", String(selected));
    }
    for (const field of ["number", "symbol", "label", "name", "description", "known"]) {
      document.getElementById(`city-${field}`).textContent = city[field];
    }
    visitedCities.add(pin.dataset.city);
    document.getElementById("passport-count").textContent = `${visitedCities.size} of ${pins.length} cities explored`;
    document.getElementById("passport-message").textContent = visitedCities.size === pins.length
      ? "Passport complete! You explored all five cities."
      : "Select each city on the map to collect all five. Your progress lasts until you refresh.";
    document.querySelectorAll(".passport-dots span").forEach((dot, index) => {
      dot.classList.toggle("collected", index < visitedCities.size);
    });
  });
});

const motifs = {
  star: { symbol: "✳", name: "Star" },
  river: { symbol: "≈", name: "River" },
  palm: { symbol: "♧", name: "Palm" }
};
const motifButtons = document.querySelectorAll(".motif");
motifButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const motif = motifs[button.dataset.motif];
    motifButtons.forEach((option) => {
      const selected = option === button;
      option.classList.toggle("active", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    const pattern = document.getElementById("seal-pattern");
    pattern.textContent = Array(4).fill(motif.symbol).join("   ");
    pattern.setAttribute("aria-label", `${motif.name} motif repeated four times`);
  });
});

const questions = [
  { question: "Which two rivers shaped the land of Sumer?", answers: ["Tigris and Euphrates", "Nile and Amazon", "Indus and Ganges"], correct: 0, fact: "The Tigris and Euphrates supplied water for fields and cities." },
  { question: "What did scribes press early writing into?", answers: ["Paper scrolls", "Clay tablets", "Glass tiles"], correct: 1, fact: "Scribes made marks in clay; many tablets have survived for thousands of years." },
  { question: "Which city is known for its Great Ziggurat?", answers: ["Nippur", "Ur", "Eridu"], correct: 1, fact: "The Great Ziggurat of Ur was built under Ur-Nammu and his successors." },
  { question: "How did farmers bring water to their fields?", answers: ["With irrigation canals", "With rain alone", "With electric pumps"], correct: 0, fact: "Canals carried river water to fields in this dry landscape." },
  { question: "What were cylinder seals used for?", answers: ["Cooking bread", "Making impressions in clay", "Measuring rainfall"], correct: 1, fact: "A rolled seal could leave a design used as a mark of identification." }
];
let questionIndex = 0;
let score = 0;
let answered = false;
const quiz = document.getElementById("quiz");
const quizQuestion = document.getElementById("quiz-question");
const quizAnswers = document.getElementById("quiz-answers");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNext = document.getElementById("quiz-next");

function showQuestion() {
  const question = questions[questionIndex];
  answered = false;
  document.getElementById("quiz-progress").textContent = `QUESTION ${questionIndex + 1} OF ${questions.length}`;
  document.getElementById("quiz-score").textContent = `SCORE ${score}`;
  quizQuestion.textContent = question.question;
  quizAnswers.replaceChildren();
  quizFeedback.textContent = "";
  quizNext.hidden = true;
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const correct = index === question.correct;
      if (correct) score++;
      document.getElementById("quiz-score").textContent = `SCORE ${score}`;
      quizAnswers.querySelectorAll("button").forEach((option, optionIndex) => {
        option.disabled = true;
        if (optionIndex === question.correct) option.classList.add("correct");
      });
      if (!correct) button.classList.add("incorrect");
      quizFeedback.textContent = `${correct ? "That's right!" : `Not quite — ${question.answers[question.correct]} is the answer.`} ${question.fact}`;
      quizNext.textContent = questionIndex === questions.length - 1 ? "See your result →" : "Next question →";
      quizNext.hidden = false;
      quizNext.focus();
    });
    quizAnswers.append(button);
  });
}

quizNext.addEventListener("click", () => {
  if (questionIndex === questions.length) {
    questionIndex = 0;
    score = 0;
    showQuestion();
    quizQuestion.focus();
    return;
  }
  questionIndex++;
  if (questionIndex === questions.length) {
    document.getElementById("quiz-progress").textContent = "ADVENTURE COMPLETE";
    quizQuestion.textContent = `You scored ${score} out of ${questions.length}!`;
    quizAnswers.replaceChildren();
    quizFeedback.textContent = "Every great explorer keeps learning. Want to try again?";
    quizNext.textContent = "Play again ↻";
  } else {
    showQuestion();
  }
  quizQuestion.focus();
});
quizQuestion.tabIndex = -1;
quiz.hidden = false;
showQuestion();
