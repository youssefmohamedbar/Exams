const $ = (selector) => document.querySelector(selector);

const sections = document.querySelectorAll(".section");

const state = {
  username: localStorage.getItem("exam_username") || "",
  subject: "",
  difficulty: "",
  questions: [],
  current: 0,
  score: 0,
  answers: [],
  timer: null,
  timeLeft: 0,

  xp: Number(localStorage.getItem("exam_xp")) || 0,
  level: Number(localStorage.getItem("exam_level")) || 1,
  streak: Number(localStorage.getItem("exam_streak")) || 0,
  lastDate: localStorage.getItem("exam_last_date") || "",
};

const questionBank = {
  html: {
    easy: [
      [
        "What does HTML stand for?",
        [
          "HyperText Markup Language",
          "HighText Machine Language",
          "Home Tool Markup Language",
          "Hyperlink Text Mode",
        ],
        0,
      ],
      ["Which tag creates a paragraph?", ["<p>", "<div>", "<h1>", "<span>"], 0],
      ["Which tag creates a link?", ["<a>", "<link>", "<href>", "<url>"], 0],
      [
        "Which tag displays the biggest heading?",
        ["<h1>", "<h6>", "<head>", "<header>"],
        0,
      ],
      [
        "Which attribute gives image alternative text?",
        ["alt", "src", "href", "title"],
        0,
      ],
    ],

    medium: [
      [
        "Which element contains the main content?",
        ["<main>", "<div>", "<section>", "<body>"],
        0,
      ],
      [
        "Which input hides typed characters?",
        ["password", "hidden", "secure", "private"],
        0,
      ],
      [
        "Which tag creates an ordered list?",
        ["<ol>", "<ul>", "<li>", "<dl>"],
        0,
      ],
      [
        "Which tag sets text encoding?",
        ["<meta charset='UTF-8'>", "<title>", "<script>", "<style>"],
        0,
      ],
      [
        "Which tag is used for navigation?",
        ["<nav>", "<aside>", "<footer>", "<article>"],
        0,
      ],
    ],

    hard: [
      [
        "Which attribute connects label and input?",
        ["for", "name", "value", "type"],
        0,
      ],
      [
        "Which element is self-contained content?",
        ["<article>", "<span>", "<b>", "<br>"],
        0,
      ],
      [
        "Which attribute makes input required?",
        ["required", "must", "validate", "needed"],
        0,
      ],
      [
        "Which tag captions a figure?",
        ["<figcaption>", "<caption>", "<legend>", "<label>"],
        0,
      ],
      [
        "Which tag is best for page footer?",
        ["<footer>", "<bottom>", "<end>", "<aside>"],
        0,
      ],
    ],
  },

  css: {
    easy: [
      [
        "What does CSS stand for?",
        [
          "Cascading Style Sheets",
          "Creative Style System",
          "Computer Style Sheets",
          "Color Style Syntax",
        ],
        0,
      ],
      [
        "Which property changes text color?",
        ["color", "font-color", "text-color", "foreground"],
        0,
      ],
      ["Which symbol selects a class?", [".", "#", "*", "@"], 0],
      [
        "Which property changes background color?",
        ["background-color", "bg-color", "color-bg", "fill"],
        0,
      ],
      [
        "Which property makes text bold?",
        ["font-weight", "font-style", "text-bold", "weight"],
        0,
      ],
    ],

    medium: [
      [
        "Which layout is one-dimensional?",
        ["Flexbox", "Grid", "Float", "Position"],
        0,
      ],
      [
        "What does margin control?",
        [
          "Space outside element",
          "Space inside element",
          "Text size",
          "Border size",
        ],
        0,
      ],
      [
        "Which property rounds corners?",
        ["border-radius", "corner-radius", "radius", "round"],
        0,
      ],
      ["Which unit is based on viewport width?", ["vw", "px", "em", "rem"], 0],
      [
        "Which property creates smooth changes?",
        ["transition", "transform", "filter", "animation"],
        0,
      ],
    ],

    hard: [
      [
        "Which property controls stacking order?",
        ["z-index", "layer", "stack", "position-index"],
        0,
      ],
      [
        "Which selector has highest specificity?",
        ["#id", ".class", "div", "*"],
        0,
      ],
      [
        "What does border-box do?",
        [
          "Includes padding in width",
          "Hides border",
          "Removes padding",
          "Adds shadow",
        ],
        0,
      ],
      [
        "Which property blurs background behind element?",
        ["backdrop-filter", "filter", "opacity", "blur"],
        0,
      ],
      [
        "Which function makes responsive sizes?",
        ["clamp()", "range()", "fit()", "limit()"],
        0,
      ],
    ],
  },

  js: {
    easy: [
      [
        "Who created JavaScript?",
        ["Netscape", "Google", "Microsoft", "Apple"],
        0,
      ],
      [
        "Which keyword is block scoped?",
        ["let", "var", "define", "constant"],
        0,
      ],
      [
        "How do you write a comment?",
        ["// comment", "# comment", "<!-- -->", "** comment"],
        0,
      ],
      [
        "Which method prints in console?",
        ["console.log()", "print()", "log()", "console.print()"],
        0,
      ],
      ["Which operator means strict equality?", ["===", "==", "=", "!="], 0],
    ],

    medium: [
      [
        "Which method converts JSON text to object?",
        ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "Object.parse()"],
        0,
      ],
      [
        "Which event runs on button click?",
        ["click", "change", "load", "submit"],
        0,
      ],
      [
        "Which method adds item to end of array?",
        ["push()", "pop()", "shift()", "slice()"],
        0,
      ],
      [
        "What does querySelector return?",
        ["First matching element", "All elements", "String", "Number"],
        0,
      ],
      [
        "Which keyword allows await?",
        ["async", "await", "promise", "defer"],
        0,
      ],
    ],

    hard: [
      [
        "What does preventDefault do?",
        [
          "Stops default browser action",
          "Stops JS",
          "Reloads page",
          "Deletes event",
        ],
        0,
      ],
      [
        "Which method creates new array?",
        ["map()", "forEach()", "find()", "includes()"],
        0,
      ],
      [
        "What is localStorage for?",
        [
          "Saving browser data",
          "Sending email",
          "Styling page",
          "Creating server",
        ],
        0,
      ],
      [
        "Which value means no assigned value?",
        ["undefined", "null", "false", "0"],
        0,
      ],
      ["What does spread operator look like?", ["...", ":::", "***", "&&&"], 0],
    ],
  },
};

function showSection(id) {
  sections.forEach((section) => {
    section.classList.remove("active");
  });

  $("#" + id).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;

  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function getTime(level) {
  if (level === "easy") return 90;
  if (level === "medium") return 75;
  return 60;
}

function updateUser() {
  if (!state.username) return;

  $("#username").value = state.username;
  $("#headerUsername").textContent = state.username;
  $("#userAvatar").textContent = state.username.charAt(0).toUpperCase();
  $("#userInfo").hidden = false;
}

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");

  $("#themeToggle").textContent = theme === "dark" ? "☀️" : "🌙";

  localStorage.setItem("exam_theme", theme);
}

$("#themeToggle").addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");

  setTheme(isDark ? "light" : "dark");
});

$("#startBtn").addEventListener("click", () => {
  const name = $("#username").value.trim();

  if (!name) {
    $("#nameError").textContent = "Please enter your name first.";
    return;
  }

  $("#nameError").textContent = "";

  state.username = name;

  localStorage.setItem("exam_username", name);

  updateUser();

  showSection("subjects");
});

$("#username").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    $("#startBtn").click();
  }
});

document.querySelectorAll("[data-subject]").forEach((button) => {
  button.addEventListener("click", () => {
    state.subject = button.dataset.subject;

    $("#subjectText").textContent =
      `You selected ${state.subject.toUpperCase()}. Choose difficulty.`;

    showSection("difficulty");
  });
});

document.querySelectorAll("[data-level]").forEach((button) => {
  button.addEventListener("click", () => {
    state.difficulty = button.dataset.level;

    startExam();
  });
});

function startExam() {
  state.questions = questionBank[state.subject][state.difficulty];
  state.current = 0;
  state.score = 0;
  state.answers = [];
  state.timeLeft = getTime(state.difficulty);

  $("#examInfo").textContent =
    `${state.subject.toUpperCase()} • ${state.difficulty.toUpperCase()}`;

  showSection("exam");

  renderQuestion();

  startTimer();
}

function renderQuestion() {
  const question = state.questions[state.current];

  $("#qInfo").textContent =
    `Question ${state.current + 1} of ${state.questions.length}`;

  $("#questionNumber").textContent = String(state.current + 1).padStart(2, "0");

  $("#question").textContent = question[0];

  $("#progressFill").style.width =
    `${(state.current / state.questions.length) * 100}%`;

  const answers = $("#answers");

  answers.innerHTML = "";

  const letters = ["A", "B", "C", "D"];

  question[1].forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer-btn";

    button.innerHTML = `
      <span class="answer-letter">${letters[index]}</span>
      <span>${answer}</span>
    `;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    answers.appendChild(button);
  });
}

function selectAnswer(index) {
  const question = state.questions[state.current];

  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((button, buttonIndex) => {
    button.disabled = true;

    if (buttonIndex === question[2]) {
      button.classList.add("correct");
    }

    if (buttonIndex === index && index !== question[2]) {
      button.classList.add("wrong");
    }
  });

  const correct = index === question[2];

  if (correct) {
    state.score++;
  }

  state.answers.push({
    selected: index,
    correct: correct,
  });

  setTimeout(() => {
    state.current++;

    if (state.current >= state.questions.length) {
      endExam();
    } else {
      renderQuestion();
    }
  }, 850);
}

function startTimer() {
  clearInterval(state.timer);

  $("#timer").textContent = formatTime(state.timeLeft);

  state.timer = setInterval(() => {
    state.timeLeft--;

    $("#timer").textContent = formatTime(state.timeLeft);

    if (state.timeLeft <= 10) {
      $("#timer").style.color = "#ef4444";
    }

    if (state.timeLeft <= 0) {
      endExam();
    }
  }, 1000);
}

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);

  if (state.lastDate !== today) {
    state.streak++;
    state.lastDate = today;

    localStorage.setItem("exam_streak", state.streak);
    localStorage.setItem("exam_last_date", today);
  }
}

function addXP(points) {
  state.xp += points;

  while (state.xp >= state.level * 100) {
    state.xp -= state.level * 100;
    state.level++;
  }

  localStorage.setItem("exam_xp", state.xp);
  localStorage.setItem("exam_level", state.level);
}

function endExam() {
  clearInterval(state.timer);

  const total = state.questions.length;

  const percentage = Math.round((state.score / total) * 100);

  const earnedXP = state.score * 10;

  addXP(earnedXP);
  updateStreak();

  let title = "Keep practicing!";
  let message = "Every exam makes you better.";
  let icon = "📚";

  if (percentage === 100) {
    title = "Perfect Score!";
    message = "You answered every question correctly.";
    icon = "🏆";
  } else if (percentage >= 80) {
    title = "Excellent Work!";
    message = "You are building strong skills.";
    icon = "🔥";
  } else if (percentage >= 50) {
    title = "Nice Progress!";
    message = "Review your answers and try again.";
    icon = "✨";
  }

  $("#resultIcon").textContent = icon;
  $("#resultTitle").textContent = title;
  $("#resultMessage").textContent = message;

  $("#percentage").textContent = `${percentage}%`;

  $("#correctCount").textContent = `${state.score}/${total}`;

  $("#earnedXP").textContent = `+${earnedXP} XP`;

  $("#levelValue").textContent = state.level;

  $("#streakValue").textContent =
    `${state.streak} Day${state.streak !== 1 ? "s" : ""}`;

  const requiredXP = state.level * 100;

  $("#xpText").textContent = `${state.xp} / ${requiredXP} XP`;

  $("#xpFill").style.width = `${Math.min((state.xp / requiredXP) * 100, 100)}%`;

  createReview();

  $("#reviewList").hidden = true;
  $("#reviewBtn").textContent = "Review Answers";

  if (percentage >= 80) {
    showConfetti();
  }

  showSection("result");
}

function createReview() {
  const review = $("#reviewList");

  review.innerHTML = "";

  state.questions.forEach((question, index) => {
    const answer = state.answers[index];

    const selected =
      answer && answer.selected >= 0
        ? question[1][answer.selected]
        : "No answer";

    const correctAnswer = question[1][question[2]];

    const item = document.createElement("div");

    item.className =
      answer && answer.correct ? "review-item correct-review" : "review-item";

    item.innerHTML = `
      <strong>${index + 1}. ${question[0]}</strong>
      <p>Your answer: ${selected}</p>
      ${
        answer && answer.correct
          ? ""
          : `<p>Correct answer: ${correctAnswer}</p>`
      }
    `;

    review.appendChild(item);
  });
}

$("#reviewBtn").addEventListener("click", () => {
  const review = $("#reviewList");

  review.hidden = !review.hidden;

  $("#reviewBtn").textContent = review.hidden
    ? "Review Answers"
    : "Hide Review";
});

$("#restartBtn").addEventListener("click", () => {
  clearInterval(state.timer);

  showSection("subjects");
});

$("#backHome").addEventListener("click", () => {
  showSection("home");
});

$("#backSubjects").addEventListener("click", () => {
  showSection("subjects");
});

$("#brandHome").addEventListener("click", (event) => {
  event.preventDefault();

  clearInterval(state.timer);

  showSection("home");
});

function showConfetti() {
  const icons = ["🎉", "✨", "⭐", "🔥"];

  for (let i = 0; i < 28; i++) {
    const item = document.createElement("span");

    item.textContent = icons[Math.floor(Math.random() * icons.length)];

    item.style.position = "fixed";
    item.style.top = "-30px";
    item.style.left = `${Math.random() * 100}vw`;
    item.style.zIndex = "999999";
    item.style.fontSize = `${14 + Math.random() * 14}px`;
    item.style.pointerEvents = "none";
    item.style.animation = `fall ${2 + Math.random() * 2}s linear forwards`;

    document.body.appendChild(item);

    setTimeout(() => {
      item.remove();
    }, 4200);
  }
}

window.addEventListener("load", () => {
  setTimeout(() => {
    $("#loader").classList.add("hide");
  }, 700);

  setTimeout(() => {
    $("#loader").remove();
  }, 1300);
});

const savedTheme =
  localStorage.getItem("exam_theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

setTheme(savedTheme);

updateUser();

// ===============================
// LANGUAGE SYSTEM - EN / AR
// ===============================

const translations = {
  en: {
    pageTitle: "ExamSphere Pro",
    loaderText: "Preparing your exam...",
    brand: "ExamSphere",
    pro: "Pro",

    heroBadge: "✦ Learn • Practice • Level Up",
    heroTitle1: "Learn smarter.",
    heroTitle2: "Grow faster.",
    heroDescription:
      "Test your skills, earn XP, build streaks and become better every day.",

    nameLabel: "What should we call you?",
    namePlaceholder: "Enter your name",
    startButton: "Start Now →",
    nameError: "Please enter your name first.",

    statSubjects: "Subjects",
    statQuestions: "Questions",
    statProgress: "Progress",

    step1: "STEP 1 OF 2",
    selectSubject: "Select a subject",
    subjectDescription: "Choose the skill you want to practice today.",

    htmlText: "Structure the web",
    cssText: "Style the web",
    jsText: "Make it interactive",

    backHome: "← Back to home",

    step2: "STEP 2 OF 2",
    chooseDifficulty: "Choose difficulty",
    difficultyDescription: "Choose your challenge level.",

    easy: "Easy",
    easyDescription: "Build confidence",
    medium: "Medium",
    mediumDescription: "Push your skills",
    hard: "Hard",
    hardDescription: "Master the topic",

    easyTime: "5 Questions • 90 sec",
    mediumTime: "5 Questions • 75 sec",
    hardTime: "5 Questions • 60 sec",

    popular: "POPULAR",
    changeSubject: "← Change subject",

    question: "Question",
    of: "of",
    chooseAnswer: "Choose one answer. Your progress is saved automatically.",

    examCompleted: "EXAM COMPLETED",
    resultReady: "Your result is ready.",
    score: "Score",
    correct: "Correct",
    xpEarned: "XP Earned",
    level: "Level",
    streak: "Streak",
    days: "Days",
    day: "Day",
    levelProgress: "Level Progress",
    tryAnother: "Try Another Exam ↻",
    reviewAnswers: "Review Answers",
    hideReview: "Hide Review",

    perfectTitle: "Perfect Score!",
    perfectMessage: "You answered every question correctly.",
    excellentTitle: "Excellent Work!",
    excellentMessage: "You are building strong skills.",
    progressTitle: "Nice Progress!",
    progressMessage: "Review your answers and try again.",
    practiceTitle: "Keep practicing!",
    practiceMessage: "Every exam makes you better.",

    yourAnswer: "Your answer:",
    correctAnswer: "Correct answer:",
    noAnswer: "No answer",
  },

  ar: {
    pageTitle: "ExamSphere Pro",
    loaderText: "جاري تجهيز الامتحان...",
    brand: "إكزام سفير",
    pro: "برو",

    heroBadge: "✦ تعلّم • تدرب • ارتقِ بمستواك",
    heroTitle1: "تعلّم بذكاء.",
    heroTitle2: "تطور أسرع.",
    heroDescription:
      "اختبر مهاراتك، اجمع XP، حافظ على الـ Streak وطور مستواك كل يوم.",

    nameLabel: "تحب نناديك بإيه؟",
    namePlaceholder: "اكتب اسمك",
    startButton: "ابدأ الآن ←",
    nameError: "من فضلك اكتب اسمك أولاً.",

    statSubjects: "مواد",
    statQuestions: "سؤال",
    statProgress: "تقدم محفوظ",

    step1: "الخطوة 1 من 2",
    selectSubject: "اختر المادة",
    subjectDescription: "اختر المهارة التي تريد التدرب عليها اليوم.",

    htmlText: "أساسيات بناء صفحات الويب",
    cssText: "تنسيق وتصميم المواقع",
    jsText: "إضافة التفاعل للموقع",

    backHome: "العودة للرئيسية →",

    step2: "الخطوة 2 من 2",
    chooseDifficulty: "اختر مستوى الصعوبة",
    difficultyDescription: "اختر مستوى التحدي المناسب لك.",

    easy: "سهل",
    easyDescription: "ابدأ بثقة",
    medium: "متوسط",
    mediumDescription: "طور مهاراتك",
    hard: "صعب",
    hardDescription: "اختبر احترافك",

    easyTime: "5 أسئلة • 90 ثانية",
    mediumTime: "5 أسئلة • 75 ثانية",
    hardTime: "5 أسئلة • 60 ثانية",

    popular: "الأكثر اختيارًا",
    changeSubject: "تغيير المادة →",

    question: "السؤال",
    of: "من",
    chooseAnswer: "اختر إجابة واحدة. يتم حفظ تقدمك تلقائيًا.",

    examCompleted: "تم إنهاء الامتحان",
    resultReady: "نتيجتك جاهزة الآن.",
    score: "النتيجة",
    correct: "إجابات صحيحة",
    xpEarned: "XP المكتسب",
    level: "المستوى",
    streak: "الاستمرارية",
    days: "أيام",
    day: "يوم",
    levelProgress: "تقدم المستوى",
    tryAnother: "جرّب امتحانًا آخر ↻",
    reviewAnswers: "مراجعة الإجابات",
    hideReview: "إخفاء المراجعة",

    perfectTitle: "نتيجة كاملة!",
    perfectMessage: "أجبت على كل الأسئلة بشكل صحيح.",
    excellentTitle: "شغل ممتاز!",
    excellentMessage: "أنت تطور مهاراتك بشكل قوي.",
    progressTitle: "تقدم رائع!",
    progressMessage: "راجع إجاباتك وحاول مرة أخرى.",
    practiceTitle: "استمر في التدريب!",
    practiceMessage: "كل امتحان يجعلك أفضل.",

    yourAnswer: "إجابتك:",
    correctAnswer: "الإجابة الصحيحة:",
    noAnswer: "لم تتم الإجابة",
  },
};

let currentLanguage = localStorage.getItem("exam_language") || "en";

function t(key) {
  return translations[currentLanguage][key] || key;
}

function setLanguage(language) {
  currentLanguage = language;

  localStorage.setItem("exam_language", language);

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.title = t("pageTitle");

  // Loader
  const loaderText = document.querySelector("#loader p");
  if (loaderText) loaderText.textContent = t("loaderText");

  // Brand
  document.querySelector(".brand > span:last-child").innerHTML =
    `${t("brand")} <b>${t("pro")}</b>`;

  // Home
  document.querySelector(".hero-card .badge").textContent = t("heroBadge");

  const heroTitle = document.querySelector(".hero-card h1");
  heroTitle.innerHTML = `${t("heroTitle1")}<br><span>${t("heroTitle2")}</span>`;

  document.querySelector(".hero-card > p").textContent = t("heroDescription");

  document.querySelector(".start-box label").textContent = t("nameLabel");

  $("#username").placeholder = t("namePlaceholder");

  $("#startBtn").textContent = t("startButton");

  // Stats
  const stats = document.querySelectorAll(".hero-stats span");

  if (stats.length >= 3) {
    stats[0].textContent = t("statSubjects");
    stats[1].textContent = t("statQuestions");
    stats[2].textContent = t("statProgress");
  }

  // Subjects
  const subjectTitle = document.querySelector("#subjects .section-title");

  subjectTitle.querySelector("span").textContent = t("step1");
  subjectTitle.querySelector("h2").textContent = t("selectSubject");
  subjectTitle.querySelector("p").textContent = t("subjectDescription");

  const subjectCards = document.querySelectorAll(".subject-card");

  if (subjectCards.length >= 3) {
    subjectCards[0].querySelector("p").textContent = t("htmlText");
    subjectCards[1].querySelector("p").textContent = t("cssText");
    subjectCards[2].querySelector("p").textContent = t("jsText");
  }

  $("#backHome").textContent = t("backHome");

  // Difficulty
  const difficultyTitle = document.querySelector("#difficulty .section-title");

  difficultyTitle.querySelector("span").textContent = t("step2");
  difficultyTitle.querySelector("h2").textContent = t("chooseDifficulty");

  if (!state.subject) {
    $("#subjectText").textContent = t("difficultyDescription");
  } else {
    $("#subjectText").textContent =
      language === "ar"
        ? `لقد اخترت ${state.subject.toUpperCase()}، اختر مستوى الصعوبة.`
        : `You selected ${state.subject.toUpperCase()}. Choose difficulty.`;
  }

  const difficultyCards = document.querySelectorAll(".difficulty-card");

  if (difficultyCards.length >= 3) {
    difficultyCards[0].querySelector("h3").textContent = t("easy");
    difficultyCards[0].querySelector("p").textContent = t("easyDescription");
    difficultyCards[0].querySelector("small").textContent = t("easyTime");

    difficultyCards[1].querySelector("h3").textContent = t("medium");
    difficultyCards[1].querySelector("p").textContent = t("mediumDescription");
    difficultyCards[1].querySelector("small").textContent = t("mediumTime");

    difficultyCards[2].querySelector("h3").textContent = t("hard");
    difficultyCards[2].querySelector("p").textContent = t("hardDescription");
    difficultyCards[2].querySelector("small").textContent = t("hardTime");
  }

  const popularLabel = document.querySelector(".popular-label");

  if (popularLabel) {
    popularLabel.textContent = t("popular");
  }

  $("#backSubjects").textContent = t("changeSubject");

  // Exam note
  const examNote = document.querySelector(".exam-note");

  if (examNote) {
    examNote.textContent = t("chooseAnswer");
  }

  // Result section
  const resultBadge = document.querySelector("#result .badge");

  if (resultBadge) {
    resultBadge.textContent = t("examCompleted");
  }

  const scoreLabel = document.querySelector(".score-circle span");

  if (scoreLabel) {
    scoreLabel.textContent = t("score");
  }

  const resultLabels = document.querySelectorAll(".result-stats span");

  if (resultLabels.length >= 4) {
    resultLabels[0].textContent = t("correct");
    resultLabels[1].textContent = t("xpEarned");
    resultLabels[2].textContent = t("level");
    resultLabels[3].textContent = t("streak");
  }

  const xpLabel = document.querySelector(".xp-box > div:first-child span");

  if (xpLabel) {
    xpLabel.textContent = t("levelProgress");
  }

  $("#restartBtn").textContent = t("tryAnother");

  const reviewList = $("#reviewList");

  $("#reviewBtn").textContent = reviewList.hidden
    ? t("reviewAnswers")
    : t("hideReview");

  // Language button active look
  document.querySelector(".lang-en").style.color =
    language === "en" ? "var(--primary)" : "";

  document.querySelector(".lang-ar").style.color =
    language === "ar" ? "var(--primary)" : "";

  // Re-render current question if exam is open
  if ($("#exam").classList.contains("active") && state.questions.length) {
    renderQuestion();
  }

  // Re-render result review if result is open
  if ($("#result").classList.contains("active") && state.questions.length) {
    createReview();
  }
}

$("#languageToggle").addEventListener("click", () => {
  const nextLanguage = currentLanguage === "en" ? "ar" : "en";

  setLanguage(nextLanguage);
});

const oldRenderQuestion = renderQuestion;

renderQuestion = function () {
  oldRenderQuestion();

  const question = state.questions[state.current];

  if (!question) return;

  $("#qInfo").textContent =
    `${t("question")} ${state.current + 1} ${t("of")} ${state.questions.length}`;
};

const oldCreateReview = createReview;

createReview = function () {
  oldCreateReview();

  const reviewItems = document.querySelectorAll(".review-item");

  reviewItems.forEach((item, index) => {
    const question = state.questions[index];
    const answer = state.answers[index];

    if (!question) return;

    const selected =
      answer && answer.selected >= 0
        ? question[1][answer.selected]
        : t("noAnswer");

    const correctAnswer = question[1][question[2]];

    item.innerHTML = `
      <strong>${index + 1}. ${question[0]}</strong>
      <p>${t("yourAnswer")} ${selected}</p>
      ${
        answer && answer.correct
          ? ""
          : `<p>${t("correctAnswer")} ${correctAnswer}</p>`
      }
    `;
  });
};

setLanguage(currentLanguage);
