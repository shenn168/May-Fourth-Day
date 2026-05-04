/* ============================================
   WHICH SIDE ARE YOU? — May the Fourth Quiz
   MVP v1.0.0 — popup.js
   ============================================ */

(function () {
  "use strict";

  // ─── ARCHETYPE DEFINITIONS ─────────────────────
  const ARCHETYPES = {
    jedi: {
      name: "Jedi",
      emoji: "⚔️🧘",
      color: "#4a9eff",
      badgeColor: [74, 158, 255],
      description:
        "Calm, principled, and guided by a deep moral compass. You believe in justice, self-discipline, and protecting those who cannot protect themselves.",
    },
    sith: {
      name: "Sith",
      emoji: "🔴⚡",
      color: "#ff3333",
      badgeColor: [255, 51, 51],
      description:
        "Ambitious, passionate, and unapologetically powerful. You see strength as the ultimate currency and refuse to let anything stand in your way.",
    },
    smuggler: {
      name: "Smuggler",
      emoji: "🚀🃏",
      color: "#ff8c00",
      badgeColor: [255, 140, 0],
      description:
        "Charming, resourceful, and always one step ahead. Rules are more like guidelines, and you've got a knack for getting out of impossible situations.",
    },
    droid: {
      name: "Droid",
      emoji: "🤖🔧",
      color: "#aaaaaa",
      badgeColor: [170, 170, 170],
      description:
        "Logical, reliable, and endlessly helpful. You solve problems with data and precision, and your loyalty to your crew is unmatched.",
    },
    bountyhunter: {
      name: "Bounty Hunter",
      emoji: "🎯🛡️",
      color: "#22cc66",
      badgeColor: [34, 204, 102],
      description:
        "Independent, calculating, and lethal when needed. You work alone, trust your instincts, and always finish the job — for the right price.",
    },
  };

  // ─── QUESTIONS ─────────────────────────────────
  const QUESTIONS = [
    {
      text: "You discover a hidden room in an ancient temple. What do you do?",
      answers: [
        { text: "Meditate to sense if there's danger before entering.", scores: { jedi: 3, droid: 1 } },
        { text: "Charge in — power belongs to those bold enough to claim it.", scores: { sith: 3, bountyhunter: 1 } },
        { text: "Check for traps, valuables, and a back exit.", scores: { smuggler: 3, bountyhunter: 1 } },
        { text: "Scan the architecture and cross-reference with known records.", scores: { droid: 3, jedi: 1 } },
      ],
    },
    {
      text: "Your crew is pinned down by enemy fire. What's your move?",
      answers: [
        { text: "Shield the others and negotiate a ceasefire.", scores: { jedi: 3, droid: 1 } },
        { text: "Unleash everything you've got — overwhelm them.", scores: { sith: 3, bountyhunter: 1 } },
        { text: "Create a distraction and slip everyone out the back.", scores: { smuggler: 3, jedi: 1 } },
        { text: "Calculate the optimal escape trajectory and execute.", scores: { droid: 3, smuggler: 1 } },
      ],
    },
    {
      text: "A powerful figure offers you a position of great influence. Your reaction?",
      answers: [
        { text: "Accept only if it serves the greater good.", scores: { jedi: 3, droid: 1 } },
        { text: "Accept — then plan to surpass them.", scores: { sith: 3, bountyhunter: 1 } },
        { text: "Decline. Titles are chains. Freedom is priceless.", scores: { smuggler: 3, bountyhunter: 1 } },
        { text: "Request detailed terms, compensation, and an exit clause.", scores: { droid: 2, bountyhunter: 2 } },
      ],
    },
    {
      text: "You find out a close ally has been hiding a dangerous secret. You…",
      answers: [
        { text: "Confront them with compassion and seek understanding.", scores: { jedi: 3, smuggler: 1 } },
        { text: "Use the secret as leverage when the time is right.", scores: { sith: 3, bountyhunter: 1 } },
        { text: "Keep quiet — everyone's got secrets, including you.", scores: { smuggler: 3, droid: 1 } },
        { text: "Log the information and reassess their threat level.", scores: { droid: 2, bountyhunter: 2 } },
      ],
    },
    {
      text: "The galaxy remembers you as…",
      answers: [
        { text: "A guardian who brought hope in the darkest times.", scores: { jedi: 3, droid: 1 } },
        { text: "A ruler whose name echoed across every system.", scores: { sith: 3, bountyhunter: 1 } },
        { text: "A legend no one could pin down or predict.", scores: { smuggler: 3, jedi: 1 } },
        { text: "The one who always completed the mission — no matter what.", scores: { bountyhunter: 3, droid: 1 } },
      ],
    },
  ];

  // ─── STATE ─────────────────────────────────────
  let currentQuestion = 0;
  let scores = { jedi: 0, sith: 0, smuggler: 0, droid: 0, bountyhunter: 0 };

  // ─── DOM REFS ──────────────────────────────────
  const screenIntro = document.getElementById("screen-intro");
  const screenQuiz = document.getElementById("screen-quiz");
  const screenResult = document.getElementById("screen-result");
  const btnStart = document.getElementById("btn-start");
  const btnCopy = document.getElementById("btn-copy");
  const btnRetake = document.getElementById("btn-retake");
  const questionCounter = document.getElementById("question-counter");
  const questionText = document.getElementById("question-text");
  const answersContainer = document.getElementById("answers-container");
  const progressFill = document.getElementById("progress-fill");
  const resultEmoji = document.getElementById("result-emoji");
  const resultTitle = document.getElementById("result-title");
  const resultDescription = document.getElementById("result-description");
  const resultBreakdown = document.getElementById("result-breakdown");
  const copyConfirmation = document.getElementById("copy-confirmation");

  // ─── STARFIELD ─────────────────────────────────
  function initStarfield() {
    const canvas = document.getElementById("starfield");
    const ctx = canvas.getContext("2d");
    let stars = [];
    const STAR_COUNT = 120;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function createStars() {
      stars = [];
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.5 + 0.3,
          alpha: Math.random(),
          delta: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.alpha += s.delta;
        if (s.alpha <= 0.1 || s.alpha >= 1) s.delta *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha.toFixed(2)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    createStars();
    draw();
    window.addEventListener("resize", () => {
      resize();
      createStars();
    });
  }

  // ─── SCREEN NAVIGATION ─────────────────────────
  function showScreen(screen) {
    [screenIntro, screenQuiz, screenResult].forEach((s) => s.classList.remove("active"));
    screen.classList.add("active");
  }

  // ─── RENDER QUESTION ───────────────────────────
  function renderQuestion() {
    const q = QUESTIONS[currentQuestion];
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;
    questionText.textContent = q.text;
    progressFill.style.width = `${((currentQuestion) / QUESTIONS.length) * 100}%`;

    answersContainer.innerHTML = "";
    q.answers.forEach((answer) => {
      const btn = document.createElement("button");
      btn.className = "answer-btn";
      btn.textContent = answer.text;
      btn.addEventListener("click", () => selectAnswer(answer));
      answersContainer.appendChild(btn);
    });
  }

  // ─── ANSWER SELECTION ──────────────────────────
  function selectAnswer(answer) {
    // Tally scores
    for (const [archetype, value] of Object.entries(answer.scores)) {
      scores[archetype] = (scores[archetype] || 0) + value;
    }

    currentQuestion++;

    if (currentQuestion < QUESTIONS.length) {
      renderQuestion();
    } else {
      progressFill.style.width = "100%";
      setTimeout(showResult, 300);
    }
  }

  // ─── SHOW RESULT ───────────────────────────────
  function showResult() {
    const totalPoints = Object.values(scores).reduce((a, b) => a + b, 0);
    const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    const arch = ARCHETYPES[winner];

    resultEmoji.textContent = arch.emoji;
    resultTitle.textContent = arch.name;
    resultTitle.style.color = arch.color;
    resultDescription.textContent = arch.description;

    // Breakdown bars
    resultBreakdown.innerHTML = "";
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    for (const [key, value] of sorted) {
      const pct = totalPoints > 0 ? Math.round((value / totalPoints) * 100) : 0;
      const a = ARCHETYPES[key];
      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML = `
        <span class="breakdown-label">${a.name}</span>
        <div class="breakdown-bar-bg">
          <div class="breakdown-bar color-${key}" style="width: 0%"></div>
        </div>
        <span class="breakdown-pct">${pct}%</span>
      `;
      resultBreakdown.appendChild(row);
      // Animate bar after append
      requestAnimationFrame(() => {
        row.querySelector(".breakdown-bar").style.width = `${pct}%`;
      });
    }

    // Save result & update badge
    chrome.storage.local.set({ quizResult: winner });
    updateBadgeIcon(arch);

    showScreen(screenResult);
  }

  // ─── DYNAMIC BADGE ICON ────────────────────────
  function updateBadgeIcon(arch) {
    const size = 16;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    // Draw filled circle in archetype color
    const [r, g, b] = arch.badgeColor;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fill();

    // Star in center
    ctx.fillStyle = "#fff";
    ctx.font = "bold 10px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("★", size / 2, size / 2 + 1);

    const imageData = ctx.getImageData(0, 0, size, size);
    chrome.action.setIcon({ imageData: { 16: imageData } });
  }

  // ─── COPY RESULT ───────────────────────────────
  function copyResult() {
    const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    const arch = ARCHETYPES[winner];
    const text = `${arch.emoji} I'm a ${arch.name}! ${arch.description} #MayTheFourth #WhichSideAreYou`;
    navigator.clipboard.writeText(text).then(() => {
      copyConfirmation.textContent = "✅ Copied to clipboard!";
      setTimeout(() => (copyConfirmation.textContent = ""), 2500);
    });
  }

  // ─── RESET / RETAKE ───────────────────────────
  function resetQuiz() {
    currentQuestion = 0;
    scores = { jedi: 0, sith: 0, smuggler: 0, droid: 0, bountyhunter: 0 };
    copyConfirmation.textContent = "";
    renderQuestion();
    showScreen(screenQuiz);
  }

  // ─── INIT ──────────────────────────────────────
  function init() {
    initStarfield();

    // Check for saved result
    chrome.storage.local.get("quizResult", (data) => {
      if (data.quizResult && ARCHETYPES[data.quizResult]) {
        updateBadgeIcon(ARCHETYPES[data.quizResult]);
      }
    });

    btnStart.addEventListener("click", () => {
      resetQuiz();
    });
    btnCopy.addEventListener("click", copyResult);
    btnRetake.addEventListener("click", resetQuiz);
  }

  init();
})();