
// ENTER HIS WORLD
document.getElementById("enterBtn").addEventListener("click", () => {
  document.getElementById("mood").scrollIntoView({ behavior: "smooth" });
});

// MOOD SELECTION
const moodMessages = {
  romantic: "Jaan, you make ordinary moments feel special. Tum meri favourite feeling ho. ♡",
  funny: "Breaking news: The birthday boy is officially getting older, but still acts like a baby. 😂",
  cute: "A little reminder: You are precious, loved and honestly very hard to ignore. 🥹"
};

document.querySelectorAll(".mood-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".mood-card").forEach(item => item.classList.remove("selected"));
    card.classList.add("selected");

    const mood = card.dataset.mood;
    document.getElementById("moodResult").textContent = moodMessages[mood];
  });
});

// STORY CHAPTERS
const chapters = document.querySelectorAll(".chapter");

chapters.forEach((chapter, index) => {
  chapter.addEventListener("click", () => {
    document.querySelectorAll(".chapter").forEach(item => item.classList.remove("active"));
    document.querySelectorAll(".chapter-content").forEach(item => item.classList.remove("show"));

    chapter.classList.add("active");
    chapter.nextElementSibling.classList.add("show");

    document.querySelectorAll(".chapter-symbol").forEach(symbol => symbol.textContent = "＋");
    chapter.querySelector(".chapter-symbol").textContent = "−";
  });
});

// THIS OR THAT GAME
const questions = [
  ["A long drive or a movie night?", "LONG DRIVE", "MOVIE NIGHT"],
  ["Hug or a forehead kiss?", "HUG", "FOREHEAD KISS"],
  ["Late-night talks or morning texts?", "LATE-NIGHT TALKS", "MORNING TEXTS"],
  ["Pizza date or ice cream date?", "PIZZA DATE", "ICE CREAM DATE"],
  ["One big adventure or a thousand little moments?", "BIG ADVENTURE", "LITTLE MOMENTS"]
];

let currentQuestion = 0;

const questionText = document.getElementById("questionText");
const questionCount = document.getElementById("questionCount");
const choiceA = document.getElementById("choiceA");
const choiceB = document.getElementById("choiceB");
const choiceFeedback = document.getElementById("choiceFeedback");
const nextQuestion = document.getElementById("nextQuestion");

function loadQuestion() {
  const q = questions[currentQuestion];

  questionText.textContent = q[0];
  choiceA.textContent = q[1];
  choiceB.textContent = q[2];
  questionCount.textContent = `QUESTION 0${currentQuestion + 1} / 05`;

  choiceA.disabled = false;
  choiceB.disabled = false;
  choiceA.classList.remove("chosen");
  choiceB.classList.remove("chosen");
  choiceFeedback.textContent = "MAKE YOUR CHOICE ↓";
  nextQuestion.classList.add("hidden");
}

function selectChoice(button) {
  choiceA.disabled = true;
  choiceB.disabled = true;
  button.classList.add("chosen");

  choiceFeedback.textContent = "Interesting choice, birthday boy! I hope you know there's no wrong answer. 😏";
  nextQuestion.classList.remove("hidden");
}

choiceA.addEventListener("click", () => selectChoice(choiceA));
choiceB.addEventListener("click", () => selectChoice(choiceB));

nextQuestion.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionText.textContent = "YOU COMPLETED THE GAME!";
    questionCount.textContent = "ALL 5 QUESTIONS DONE";
    choiceA.classList.add("hidden");
    choiceB.classList.add("hidden");
    document.querySelector(".or-text").classList.add("hidden");
    choiceFeedback.textContent = "Congratulations! You survived my questions. 😂❤️";
    nextQuestion.classList.add("hidden");
  }
});

// HOW WELL DO YOU KNOW ME QUIZ
const quizData = [
  {
    question: "What do I love more?",
    options: ["Your attention", "Your jokes", "Both, obviously!"],
    answer: 2
  },
  {
    question: "What makes a day better?",
    options: ["A sweet message", "A little surprise", "Both of these!"],
    answer: 2
  },
  {
    question: "What do I wish for you?",
    options: ["A successful life", "Endless happiness", "All the happiness in the world!"],
    answer: 2
  }
];

let quizIndex = 0;
let quizPoints = 0;
let quizAnswered = false;

const quizQuestion = document.getElementById("quizQuestion");
const quizCount = document.getElementById("quizCount");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizNext = document.getElementById("quizNext");
const quizScore = document.getElementById("quizScore");

function loadQuiz() {
  const item = quizData[quizIndex];

  quizAnswered = false;
  quizCount.textContent = `QUESTION 0${quizIndex + 1} / 03`;
  quizQuestion.textContent = item.question;
  quizFeedback.textContent = "";
  quizNext.classList.add("hidden");

  quizOptions.innerHTML = "";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (quizAnswered) return;

      quizAnswered = true;

      if (index === item.answer) {
        quizPoints++;
        quizFeedback.textContent = "CORRECT! Someone knows me well. 🥰";
      } else {
        quizFeedback.textContent = "Oops! Wrong answer, try harder next time. 😂";
      }

      document.querySelectorAll(".quiz-option").forEach(btn => btn.disabled = true);
      quizNext.classList.remove("hidden");
    });

    quizOptions.appendChild(button);
  });
}

quizNext.addEventListener("click", () => {
  quizIndex++;

  if (quizIndex < quizData.length) {
    loadQuiz();
  } else {
    quizQuestion.textContent = "QUIZ COMPLETED!";
    quizCount.textContent = "YOUR FINAL RESULT";
    quizOptions.innerHTML = "";
    quizFeedback.textContent = "";
    quizNext.classList.add("hidden");
    quizScore.classList.remove("hidden");
    quizScore.textContent = `Your score: ${quizPoints} / 3 ❤️`;
  }
});

loadQuiz();

// SECRET PASSWORD
document.getElementById("unlockBtn").addEventListener("click", () => {
  const password = document.getElementById("secretPassword").value.trim().toLowerCase();
  const feedback = document.getElementById("passwordFeedback");
  const message = document.getElementById("secretMessage");

  if (password === "jaan") {
    feedback.textContent = "ACCESS GRANTED! ✨";
    message.classList.remove("hidden");
  } else {
    feedback.textContent = "Wrong password! Hint dekho, jaan. 😜";
    message.classList.add("hidden");
  }
});

document.getElementById("secretPassword").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    document.getElementById("unlockBtn").click();
  }
});

// BUILD A BIRTHDAY MESSAGE
document.getElementById("buildMessage").addEventListener("click", () => {
  const first = document.getElementById("wordOne").value;
  const second = document.getElementById("wordTwo").value;
  const third = document.getElementById("wordThree").value;

  const message = `${first}, happy birthday! I hope ${second}. ${third}`;

  document.getElementById("builtMessage").textContent = message;
  document.getElementById("copyMessage").classList.remove("hidden");
});

document.getElementById("copyMessage").addEventListener("click", async () => {
  const message = document.getElementById("builtMessage").textContent;

  try {
    await navigator.clipboard.writeText(message);
    document.getElementById("copyMessage").textContent = "COPIED! ✓";
  } catch {
    document.getElementById("copyMessage").textContent = "Please select and copy the message.";
  }
});

// PHOTO UPLOAD PREVIEW
document.getElementById("photoUpload").addEventListener("change", event => {
  const files = Array.from(event.target.files);
  const photoGrid = document.getElementById("photoGrid");

  if (!files.length) return;

  photoGrid.innerHTML = "";

  files.forEach(file => {
    if (!file.type.startsWith("image/")) return;

    const imageURL = URL.createObjectURL(file);
    const img = document.createElement("img");

    img.src = imageURL;
    img.alt = "Birthday memory";

    img.addEventListener("click", () => {
      window.open(imageURL, "_blank");
    });

    photoGrid.appendChild(img);
  });
});

// FINAL SURPRISE
document.getElementById("finalBtn").addEventListener("click", () => {
  const reveal = document.getElementById("finalReveal");

  reveal.classList.remove("hidden");
  document.getElementById("finalBtn").textContent = "SURPRISE UNLOCKED ♥";

  // Floating heart effects
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("div");
    heart.textContent = ["♡", "♥", "✦"][Math.floor(Math.random() * 3)];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (18 + Math.random() * 25) + "px";
    heart.style.color = Math.random() > .5 ? "#f2a6d8" : "#a78bfa";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "1000";
    heart.style.transition = "transform 3s ease, opacity 3s ease";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform = `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 180}deg)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 3200);
  }
});
