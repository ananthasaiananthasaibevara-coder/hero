/* ============================================================
   QuizMaster — Interactive Quiz Engine
   ============================================================ */

(() => {
  "use strict";

  const QUESTION_TIME_SEC = 20;
  const TIMER_RING_CIRCUMFERENCE = 2 * Math.PI * 15.5; // ~97.39
  const RESULT_RING_CIRCUMFERENCE = 2 * Math.PI * 58; // ~364.42
  const STORAGE_KEY = "quizmaster_best_scores_v1";

  const CATEGORY_META = {
    python: {
      label: "Python",
      badgeClass: "cat-python",
    },
    science: {
      label: "Science",
      badgeClass: "cat-science",
    },
    gk: {
      label: "General Knowledge",
      badgeClass: "cat-gk",
    },
  };

  /* -------------------- QUESTION BANK -------------------- */
  const QUESTION_BANK = {
    python: [
      {
        question: "What is the output of `len({1, 2, 2, 3, 3, 3})` in Python?",
        options: ["3", "6", "1", "Raises TypeError"],
        answer: 0,
        explanation: "Curly braces with values create a `set`, which automatically removes duplicate elements, leaving `{1, 2, 3}`."
      },
      {
        question: "Which keyword is used to define an anonymous inline function in Python?",
        options: ["lambda", "def", "inline", "func"],
        answer: 0,
        explanation: "The `lambda` keyword creates small anonymous functions, such as `lambda x: x * 2`."
      },
      {
        question: "What does `'python'[::-1]` evaluate to?",
        options: ["'nohtyp'", "'python'", "'p'", "'on'"],
        answer: 0,
        explanation: "A slice step of `-1` reverses the sequence, turning `'python'` into `'nohtyp'`."
      },
      {
        question: "Which built-in data type in Python is immutable?",
        options: ["tuple", "list", "dict", "set"],
        answer: 0,
        explanation: "A `tuple` cannot be modified after creation, whereas `list`, `dict`, and `set` are mutable."
      },
      {
        question: "What is the result of `7 // 2` in Python 3?",
        options: ["3", "3.5", "4", "1"],
        answer: 0,
        explanation: "The `//` operator performs floor division, returning the integer quotient `3`."
      },
      {
        question: "Which statement is used to handle exceptions in Python?",
        options: ["try / except", "try / catch", "handle / error", "catch / finally"],
        answer: 0,
        explanation: "Python uses `try` and `except` blocks (optionally with `else` and `finally`) to catch and handle exceptions."
      },
      {
        question: "What does `list.append([4, 5])` do to `nums = [1, 2, 3]`?",
        options: [
          "Results in `[1, 2, 3, [4, 5]]`",
          "Results in `[1, 2, 3, 4, 5]`",
          "Replaces index 0 with `[4, 5]`",
          "Raises a ValueError"
        ],
        answer: 0,
        explanation: "`append()` adds its argument as a single element at the end of the list; `extend()` unpacks iterables."
      },
      {
        question: "In Python, what is the default return value of a function that has no `return` statement?",
        options: ["None", "0", "False", "Empty string ''"],
        answer: 0,
        explanation: "Any Python function without an explicit `return` value implicitly returns `None`."
      },
      {
        question: "Which method returns a list of `(key, value)` pairs from a dictionary?",
        options: ["items()", "keys()", "values()", "pairs()"],
        answer: 0,
        explanation: "`dict.items()` returns a view object of `(key, value)` tuples for iterating over a dictionary."
      },
      {
        question: "What will `bool([])` evaluate to in Python?",
        options: ["False", "True", "None", "Raises ValueError"],
        answer: 0,
        explanation: "Empty collections such as `[]`, `{}`, `()`, and `''` are falsy in Python, so `bool([])` is `False`."
      }
    ],

    science: [
      {
        question: "What is the chemical symbol for the element Gold?",
        options: ["Au", "Ag", "Gd", "Go"],
        answer: 0,
        explanation: "Gold's symbol `Au` comes from its Latin name, *aurum*."
      },
      {
        question: "Which organelle is commonly called the powerhouse of the cell?",
        options: ["Mitochondrion", "Ribosome", "Golgi apparatus", "Nucleolus"],
        answer: 0,
        explanation: "Mitochondria generate most of a cell's supply of ATP, used as a source of chemical energy."
      },
      {
        question: "Which planet in our solar system has the most moons (confirmed as of recent discoveries)?",
        options: ["Saturn", "Jupiter", "Uranus", "Neptune"],
        answer: 0,
        explanation: "Saturn leads the solar system with over 140 confirmed moons orbiting it."
      },
      {
        question: "What is the approximate speed of light in a vacuum?",
        options: ["300,000 km/s", "150,000 km/s", "30,000 km/s", "1,080,000 km/s"],
        answer: 0,
        explanation: "Light travels through a vacuum at roughly 299,792 kilometers per second (about 300,000 km/s)."
      },
      {
        question: "What gas makes up roughly 78% of Earth's atmosphere?",
        options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
        answer: 0,
        explanation: "Earth's dry atmosphere is about 78% nitrogen, 21% oxygen, and 1% argon and other trace gases."
      },
      {
        question: "What is the SI unit of electrical resistance?",
        options: ["Ohm", "Volt", "Ampere", "Watt"],
        answer: 0,
        explanation: "Electrical resistance is measured in Ohms (Ω), named after German physicist Georg Simon Ohm."
      },
      {
        question: "Which blood type is known as the universal red blood cell donor?",
        options: ["O negative", "AB positive", "A negative", "B positive"],
        answer: 0,
        explanation: "O-negative red blood cells lack A, B, and Rh antigens, making them safest in emergencies."
      },
      {
        question: "At standard atmospheric pressure, at what temperature does pure water boil?",
        options: ["100 °C", "90 °C", "112 °C", "80 °C"],
        answer: 0,
        explanation: "At 1 atmosphere of pressure (sea level), pure water boils at 100 °C (212 °F)."
      },
      {
        question: "Which subatomic particle carries a negative electrical charge?",
        options: ["Electron", "Proton", "Neutron", "Photon"],
        answer: 0,
        explanation: "Electrons carry a negative charge (-1), protons carry a positive charge (+1), and neutrons are neutral."
      },
      {
        question: "Which vitamin is primarily produced by human skin when exposed to sunlight?",
        options: ["Vitamin D", "Vitamin C", "Vitamin B12", "Vitamin K"],
        answer: 0,
        explanation: "UVB rays in sunlight trigger Vitamin D synthesis in the skin."
      }
    ],

    gk: [
      {
        question: "Which is the largest ocean on Earth?",
        options: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"],
        answer: 0,
        explanation: "The Pacific Ocean covers more than 30% of Earth's surface, larger than all landmasses combined."
      },
      {
        question: "Who painted the famous artwork *The Starry Night*?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet", "Leonardo da Vinci"],
        answer: 0,
        explanation: "Dutch post-impressionist painter Vincent van Gogh painted *The Starry Night* in 1889."
      },
      {
        question: "What is the capital city of Australia?",
        options: ["Canberra", "Sydney", "Melbourne", "Brisbane"],
        answer: 0,
        explanation: "Canberra was selected as Australia's capital in 1908 as a compromise between Sydney and Melbourne."
      },
      {
        question: "In which year did humans first land on the Moon during the Apollo 11 mission?",
        options: ["1969", "1965", "1972", "1959"],
        answer: 0,
        explanation: "Neil Armstrong and Buzz Aldrin landed on the Moon on July 20, 1969."
      },
      {
        question: "Which river is traditionally recognized as the longest river in South America?",
        options: ["Amazon River", "Orinoco River", "Parana River", "Sao Francisco River"],
        answer: 0,
        explanation: "The Amazon River is both the longest river in South America and the largest river by water discharge."
      },
      {
        question: "Which country is known as the 'Land of the Rising Sun'?",
        options: ["Japan", "South Korea", "Thailand", "New Zealand"],
        answer: 0,
        explanation: "Japan's name, *Nihon* or *Nippon*, literally translates to 'origin of the sun'."
      },
      {
        question: "How many players are on the field for one soccer (football) team during a standard match?",
        options: ["11", "9", "10", "12"],
        answer: 0,
        explanation: "A standard soccer team fields 11 players at a time, including the goalkeeper."
      },
      {
        question: "Which monument in India was built by Emperor Shah Jahan in memory of Mumtaz Mahal?",
        options: ["Taj Mahal", "Qutub Minar", "Hawa Mahal", "Red Fort"],
        answer: 0,
        explanation: "The ivory-white marble Taj Mahal in Agra was commissioned in 1632 by Mughal Emperor Shah Jahan."
      },
      {
        question: "Which currency is used in Switzerland?",
        options: ["Swiss Franc", "Euro", "Swiss Krone", "Pound Sterling"],
        answer: 0,
        explanation: "Switzerland uses the Swiss Franc (CHF), even though it is surrounded by Eurozone countries."
      },
      {
        question: "Who wrote the play *Romeo and Juliet*?",
        options: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Christopher Marlowe"],
        answer: 0,
        explanation: "William Shakespeare wrote the tragedy *Romeo and Juliet* early in his career around 1595."
      }
    ]
  };

  /* -------------------- STATE -------------------- */
  const state = {
    selectedCategory: "python",
    questions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    totalElapsedSec: 0,
    questionTimeLeft: QUESTION_TIME_SEC,
    timerId: null,
    questionStartTime: 0,
    answered: false,
    history: []
  };

  /* -------------------- DOM ELEMENTS -------------------- */
  const screens = {
    home: document.getElementById("home-screen"),
    quiz: document.getElementById("quiz-screen"),
    result: document.getElementById("result-screen")
  };

  const brandHomeBtn = document.getElementById("brand-home-btn");
  const overallBestText = document.getElementById("overall-best-text");
  const categoryCards = Array.from(document.querySelectorAll(".category-card"));
  const startQuizBtn = document.getElementById("start-quiz-btn");
  const selectedCategoryLabel = document.getElementById("selected-category-label");

  // Quiz elements
  const quitQuizBtn = document.getElementById("quit-quiz-btn");
  const quizCategoryBadge = document.getElementById("quiz-category-badge");
  const scorePill = document.getElementById("score-pill");
  const currentScoreEl = document.getElementById("current-score");
  const timerPill = document.getElementById("timer-pill");
  const timerDisplay = document.getElementById("timer-display");
  const timerRingFill = document.getElementById("timer-ring-fill");
  const questionCounter = document.getElementById("question-counter");
  const progressPercent = document.getElementById("progress-percent");
  const progressFill = document.getElementById("progress-fill");
  const progressBarRole = document.getElementById("progress-bar-role");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const optionsList = document.getElementById("options-list");
  const feedbackBanner = document.getElementById("feedback-banner");
  const feedbackStatus = document.getElementById("feedback-status");
  const feedbackExplanation = document.getElementById("feedback-explanation");
  const nextQuestionBtn = document.getElementById("next-question-btn");
  const nextBtnLabel = document.getElementById("next-btn-label");

  // Result elements
  const resultCategoryPill = document.getElementById("result-category-pill");
  const resultRingCircle = document.getElementById("result-ring-circle");
  const resultPercent = document.getElementById("result-percent");
  const resultFraction = document.getElementById("result-fraction");
  const resultRankBadge = document.getElementById("result-rank-badge");
  const resultTitle = document.getElementById("result-title");
  const resultSubtitle = document.getElementById("result-subtitle");
  const statCorrect = document.getElementById("stat-correct");
  const statWrong = document.getElementById("stat-wrong");
  const statStreak = document.getElementById("stat-streak");
  const statTime = document.getElementById("stat-time");
  const playAgainBtn = document.getElementById("play-again-btn");
  const changeCategoryBtn = document.getElementById("change-category-btn");
  const toggleReviewBtn = document.getElementById("toggle-review-btn");
  const reviewList = document.getElementById("review-list");
  const confettiCanvas = document.getElementById("confetti-canvas");

  /* -------------------- HELPERS -------------------- */
  function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function prepareQuestions(category) {
    const rawList = QUESTION_BANK[category] || [];
    return shuffleArray(rawList).map((q) => {
      const indexedOptions = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.answer
      }));
      const shuffledOptions = shuffleArray(indexedOptions);
      return {
        question: q.question,
        options: shuffledOptions.map((o) => o.text),
        answer: shuffledOptions.findIndex((o) => o.isCorrect),
        explanation: q.explanation
      };
    });
  }

  function formatInlineCode(text) {
    const fragment = document.createDocumentFragment();
    const parts = text.split(/(`[^`]+`|\*[^*]+\*)/g);
    parts.forEach((part) => {
      if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
        const codeEl = document.createElement("code");
        codeEl.textContent = part.slice(1, -1);
        fragment.appendChild(codeEl);
      } else if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
        const emEl = document.createElement("em");
        emEl.textContent = part.slice(1, -1);
        fragment.appendChild(emEl);
      } else {
        fragment.appendChild(document.createTextNode(part));
      }
    });
    return fragment;
  }

  function loadBestScores() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveBestScore(category, score, total) {
    const scores = loadBestScores();
    const prev = scores[category] || 0;
    if (score > prev) {
      scores[category] = score;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
      } catch {
        // Ignore storage errors (e.g., private browsing)
      }
    }
    updateBestBadges(total);
  }

  function updateBestBadges(defaultTotal = 10) {
    const scores = loadBestScores();
    let topScore = 0;

    Object.keys(CATEGORY_META).forEach((cat) => {
      const badge = document.querySelector(`[data-best-badge="${cat}"]`);
      const val = typeof scores[cat] === "number" ? scores[cat] : null;
      if (badge) {
        badge.textContent = val !== null ? `Best: ${val}/${defaultTotal}` : "Best: --";
      }
      if (val !== null && val > topScore) {
        topScore = val;
      }
    });

    const hasAny = Object.values(scores).some((v) => typeof v === "number");
    overallBestText.textContent = hasAny ? `Best: ${topScore}/${defaultTotal}` : "Best: --";
  }

  function switchScreen(targetName) {
    Object.entries(screens).forEach(([name, el]) => {
      const active = name === targetName;
      el.hidden = !active;
      el.classList.toggle("active", active);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* -------------------- HOME LOGIC -------------------- */
  function selectCategory(category) {
    state.selectedCategory = category;
    categoryCards.forEach((card) => {
      const isSelected = card.dataset.category === category;
      card.classList.toggle("selected", isSelected);
      card.setAttribute("aria-checked", String(isSelected));
    });
    const meta = CATEGORY_META[category];
    selectedCategoryLabel.innerHTML = `Ready to play: <strong>${meta.label}</strong>`;
  }

  /* -------------------- TIMER LOGIC -------------------- */
  function clearActiveTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerUI(secondsLeft) {
    timerDisplay.textContent = `${secondsLeft}s`;
    const fraction = Math.max(0, secondsLeft) / QUESTION_TIME_SEC;
    const offset = TIMER_RING_CIRCUMFERENCE * (1 - fraction);
    timerRingFill.style.strokeDasharray = String(TIMER_RING_CIRCUMFERENCE);
    timerRingFill.style.strokeDashoffset = String(offset);

    timerPill.classList.remove("warning", "danger");
    if (secondsLeft <= 5) {
      timerPill.classList.add("danger");
    } else if (secondsLeft <= 10) {
      timerPill.classList.add("warning");
    }
  }

  function startQuestionTimer() {
    clearActiveTimer();
    state.questionTimeLeft = QUESTION_TIME_SEC;
    state.questionStartTime = Date.now();
    updateTimerUI(state.questionTimeLeft);

    state.timerId = setInterval(() => {
      state.questionTimeLeft -= 1;
      updateTimerUI(Math.max(0, state.questionTimeLeft));

      if (state.questionTimeLeft <= 0) {
        clearActiveTimer();
        handleTimeExpired();
      }
    }, 1000);
  }

  /* -------------------- QUIZ FLOW -------------------- */
  function startQuiz(category = state.selectedCategory) {
    clearActiveTimer();
    stopConfetti();

    state.selectedCategory = category;
    state.questions = prepareQuestions(category);
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.totalElapsedSec = 0;
    state.answered = false;
    state.history = [];

    const meta = CATEGORY_META[category];
    quizCategoryBadge.textContent = meta.label;
    quizCategoryBadge.className = `quiz-cat-badge ${meta.badgeClass}`;
    currentScoreEl.textContent = "0";

    switchScreen("quiz");
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const total = state.questions.length;
    const currentQ = state.questions[state.currentIndex];
    state.answered = false;

    // Trigger slide animation cleanly
    questionContainer.classList.remove("slide-in");
    void questionContainer.offsetWidth;
    questionContainer.classList.add("slide-in");

    // Progress bar & counter
    const qNum = state.currentIndex + 1;
    const pct = Math.round((qNum / total) * 100);
    questionCounter.textContent = `Question ${qNum} of ${total}`;
    progressPercent.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;
    progressBarRole.setAttribute("aria-valuenow", String(pct));

    // Question text
    questionText.textContent = "";
    questionText.appendChild(formatInlineCode(currentQ.question));

    // Reset feedback & next button
    feedbackBanner.hidden = true;
    feedbackBanner.className = "feedback-banner";
    nextQuestionBtn.hidden = true;
    nextBtnLabel.textContent = qNum === total ? "See Results" : "Next Question";

    // Build 4 option buttons
    const keyLabels = ["A", "B", "C", "D"];
    optionsList.innerHTML = "";

    currentQ.options.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(idx);

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = keyLabels[idx];

      const labelSpan = document.createElement("span");
      labelSpan.className = "option-label";
      labelSpan.appendChild(formatInlineCode(optionText));

      const iconSpan = document.createElement("span");
      iconSpan.className = "option-status-icon";
      iconSpan.setAttribute("aria-hidden", "true");

      btn.appendChild(keySpan);
      btn.appendChild(labelSpan);
      btn.appendChild(iconSpan);

      btn.addEventListener("click", () => handleOptionSelect(idx));
      optionsList.appendChild(btn);
    });

    startQuestionTimer();
  }

  function getStatusSVG(isCorrect) {
    if (isCorrect) {
      return `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>`;
    }
    return `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>`;
  }

  function lockOptionsAndReveal(selectedIdx, timedOut = false) {
    const currentQ = state.questions[state.currentIndex];
    const buttons = Array.from(optionsList.querySelectorAll(".option-btn"));

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const iconContainer = btn.querySelector(".option-status-icon");

      if (idx === currentQ.answer) {
        btn.classList.add("correct");
        iconContainer.innerHTML = getStatusSVG(true);
      } else if (idx === selectedIdx) {
        btn.classList.add("wrong");
        iconContainer.innerHTML = getStatusSVG(false);
      } else {
        btn.classList.add("dimmed");
      }
    });

    feedbackBanner.hidden = false;
    feedbackExplanation.textContent = "";
    feedbackExplanation.appendChild(formatInlineCode(currentQ.explanation));

    if (timedOut) {
      feedbackBanner.classList.add("is-timeout");
      feedbackStatus.textContent = "Time's Up! The correct answer is highlighted above.";
    } else if (selectedIdx === currentQ.answer) {
      feedbackBanner.classList.add("is-correct");
      feedbackStatus.textContent = "Correct! +1 point";
    } else {
      feedbackBanner.classList.add("is-wrong");
      feedbackStatus.textContent = "Not quite — check the correct answer above.";
    }

    nextQuestionBtn.hidden = false;
  }

  function recordQuestionElapsed() {
    const elapsed = Math.min(
      QUESTION_TIME_SEC,
      Math.max(1, Math.round((Date.now() - state.questionStartTime) / 1000))
    );
    state.totalElapsedSec += elapsed;
  }

  function handleOptionSelect(selectedIdx) {
    if (state.answered) return;
    state.answered = true;
    clearActiveTimer();
    recordQuestionElapsed();

    const currentQ = state.questions[state.currentIndex];
    const isCorrect = selectedIdx === currentQ.answer;

    if (isCorrect) {
      state.score += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      currentScoreEl.textContent = String(state.score);
      scorePill.classList.remove("bump");
      void scorePill.offsetWidth;
      scorePill.classList.add("bump");
    } else {
      state.streak = 0;
    }

    state.history.push({
      question: currentQ.question,
      options: currentQ.options,
      correctIndex: currentQ.answer,
      chosenIndex: selectedIdx,
      isCorrect,
      timedOut: false
    });

    lockOptionsAndReveal(selectedIdx, false);
  }

  function handleTimeExpired() {
    if (state.answered) return;
    state.answered = true;
    state.totalElapsedSec += QUESTION_TIME_SEC;
    state.streak = 0;

    const currentQ = state.questions[state.currentIndex];
    state.history.push({
      question: currentQ.question,
      options: currentQ.options,
      correctIndex: currentQ.answer,
      chosenIndex: null,
      isCorrect: false,
      timedOut: true
    });

    lockOptionsAndReveal(null, true);
  }

  function advanceQuiz() {
    if (state.currentIndex + 1 < state.questions.length) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      showResults();
    }
  }

  /* -------------------- RESULTS & REVIEW -------------------- */
  function getResultTier(percent) {
    if (percent >= 90) {
      return {
        badge: "Quiz Legend",
        title: "Outstanding Mastery!",
        subtitle: "You crushed almost every single question with speed and precision."
      };
    }
    if (percent >= 70) {
      return {
        badge: "Sharp Mind",
        title: "Impressive Score!",
        subtitle: "Great command of the topic — just a tiny step away from perfection."
      };
    }
    if (percent >= 50) {
      return {
        badge: "Rising Challenger",
        title: "Solid Effort!",
        subtitle: "You've got a strong foundation. Play again to beat your best streak!"
      };
    }
    return {
      badge: "Keep Exploring",
      title: "Good Practice Run!",
      subtitle: "Review the answers below and give it another shot — you'll level up fast."
    };
  }

  function showResults() {
    clearActiveTimer();
    const total = state.questions.length;
    const correct = state.score;
    const wrong = total - correct;
    const percent = Math.round((correct / total) * 100);
    const meta = CATEGORY_META[state.selectedCategory];

    saveBestScore(state.selectedCategory, correct, total);

    resultCategoryPill.textContent = meta.label;
    resultCategoryPill.className = `quiz-cat-badge ${meta.badgeClass}`;

    resultPercent.textContent = `${percent}%`;
    resultFraction.textContent = `${correct} / ${total}`;

    const tier = getResultTier(percent);
    resultRankBadge.textContent = tier.badge;
    resultTitle.textContent = tier.title;
    resultSubtitle.textContent = tier.subtitle;

    statCorrect.textContent = String(correct);
    statWrong.textContent = String(wrong);
    statStreak.textContent = String(state.bestStreak);
    statTime.textContent = `${state.totalElapsedSec}s`;

    // Collapse review drawer initially
    toggleReviewBtn.setAttribute("aria-expanded", "false");
    reviewList.hidden = true;
    buildReviewList();

    switchScreen("result");

    // Animate circular result ring from empty to target
    resultRingCircle.style.strokeDasharray = String(RESULT_RING_CIRCUMFERENCE);
    resultRingCircle.style.strokeDashoffset = String(RESULT_RING_CIRCUMFERENCE);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const targetOffset = RESULT_RING_CIRCUMFERENCE * (1 - percent / 100);
        resultRingCircle.style.strokeDashoffset = String(targetOffset);
      });
    });

    if (percent >= 60) {
      launchConfetti();
    }
  }

  function buildReviewList() {
    reviewList.innerHTML = "";
    state.history.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = `review-item ${item.isCorrect ? "" : "is-missed"}`;

      const qEl = document.createElement("div");
      qEl.className = "review-q";
      qEl.appendChild(document.createTextNode(`${index + 1}. `));
      qEl.appendChild(formatInlineCode(item.question));

      const ansRow = document.createElement("div");
      ansRow.className = "review-answers";

      const correctSpan = document.createElement("span");
      correctSpan.className = "review-correct-ans";
      correctSpan.appendChild(document.createTextNode("Correct: "));
      correctSpan.appendChild(formatInlineCode(item.options[item.correctIndex]));
      ansRow.appendChild(correctSpan);

      if (!item.isCorrect) {
        const userSpan = document.createElement("span");
        userSpan.className = "review-user-ans";
        if (item.timedOut) {
          userSpan.textContent = "Your answer: Timed out";
        } else {
          userSpan.appendChild(document.createTextNode("Your answer: "));
          userSpan.appendChild(formatInlineCode(item.options[item.chosenIndex]));
        }
        ansRow.appendChild(userSpan);
      }

      card.appendChild(qEl);
      card.appendChild(ansRow);
      reviewList.appendChild(card);
    });
  }

  /* -------------------- LIGHTWEIGHT CONFETTI -------------------- */
  let confettiAnimId = null;

  function stopConfetti() {
    if (confettiAnimId !== null) {
      cancelAnimationFrame(confettiAnimId);
      confettiAnimId = null;
    }
    const ctx = confettiCanvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  function launchConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopConfetti();

    const ctx = confettiCanvas.getContext("2d");
    if (!ctx) return;

    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ["#38bdf8", "#a78bfa", "#fb7185", "#34d399", "#fbbf24"];
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * -confettiCanvas.height * 0.4,
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 3.5,
      vy: 2.8 + Math.random() * 4.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    let frame = 0;
    const maxFrames = 170;

    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (frame > maxFrames - 45) {
          p.alpha = Math.max(0, p.alpha - 0.025);
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (frame < maxFrames) {
        confettiAnimId = requestAnimationFrame(tick);
      } else {
        stopConfetti();
      }
    }

    confettiAnimId = requestAnimationFrame(tick);
  }

  /* -------------------- EVENT LISTENERS -------------------- */
  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      selectCategory(card.dataset.category);
    });
  });

  startQuizBtn.addEventListener("click", () => {
    startQuiz(state.selectedCategory);
  });

  nextQuestionBtn.addEventListener("click", advanceQuiz);

  function goHome() {
    clearActiveTimer();
    stopConfetti();
    switchScreen("home");
  }

  quitQuizBtn.addEventListener("click", goHome);
  brandHomeBtn.addEventListener("click", goHome);
  changeCategoryBtn.addEventListener("click", goHome);

  playAgainBtn.addEventListener("click", () => {
    startQuiz(state.selectedCategory);
  });

  toggleReviewBtn.addEventListener("click", () => {
    const expanded = toggleReviewBtn.getAttribute("aria-expanded") === "true";
    toggleReviewBtn.setAttribute("aria-expanded", String(!expanded));
    reviewList.hidden = expanded;
  });

  // Keyboard shortcuts during quiz
  document.addEventListener("keydown", (event) => {
    if (screens.quiz.hidden) return;

    const key = event.key.toLowerCase();
    const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };

    if (!state.answered && key in keyMap) {
      const targetIndex = keyMap[key];
      if (targetIndex < state.questions[state.currentIndex].options.length) {
        handleOptionSelect(targetIndex);
      }
    } else if (state.answered && event.key === "Enter") {
      event.preventDefault();
      advanceQuiz();
    }
  });

  /* -------------------- INITIALIZE -------------------- */
  selectCategory("python");
  updateBestBadges(10);
})();
