const categories = [
  "General Knowledge",
  "Science Facts",
  "Movies & Films",
  "Technology",
  "Space & Astronomy",
  "History",
  "Geography",
  "Sports",
  "Future Technology",
  "AI & Robots",
  "Future World Predictions",
  "Environment & Climate",
  "Famous Personalities",
];

const questionBank = [
  q("General Knowledge", "Easy", "MCQ", "Which planet is known as the Red Planet?", ["Mars", "Venus", "Jupiter", "Mercury"], "Mars", "Iron-rich dust gives Mars its reddish appearance.", "Mars has the tallest known volcano in the solar system: Olympus Mons."),
  q("General Knowledge", "Medium", "MCQ", "What is the capital city of Canada?", ["Ottawa", "Toronto", "Vancouver", "Montreal"], "Ottawa", "Ottawa is Canada's federal capital, while Toronto is its largest city.", "Ottawa was chosen partly because it sat between English and French Canada."),
  q("Science Facts", "Easy", "True/False", "Water boils at 100 degrees Celsius at standard sea-level pressure.", ["True", "False", "Only in space", "Only below sea level"], "True", "At 1 atmosphere of pressure, pure water boils at 100 degrees Celsius.", "Boiling point changes with altitude because pressure changes."),
  q("Science Facts", "Hard", "MCQ", "Which particle carries a negative electric charge?", ["Electron", "Proton", "Neutron", "Photon"], "Electron", "Electrons are negatively charged particles found around atomic nuclei.", "The word electron comes from a Greek word linked with amber."),
  q("Movies & Films", "Medium", "MCQ", "Who directed the movie Interstellar?", ["Christopher Nolan", "Denis Villeneuve", "James Cameron", "Ridley Scott"], "Christopher Nolan", "Interstellar was directed by Christopher Nolan and released in 2014.", "Physicist Kip Thorne advised the film's black hole visuals."),
  q("Movies & Films", "Easy", "Guess", "Guess the film from the clue: a young lion prince returns to reclaim his kingdom.", ["The Lion King", "Finding Nemo", "Moana", "Madagascar"], "The Lion King", "The clue points to Simba's journey in The Lion King.", "The film was inspired partly by classic royal-return stories."),
  q("Technology", "Easy", "Fill Blank", "The brain of a computer is commonly called the ____.", ["CPU", "RAM", "SSD", "Router"], "CPU", "The CPU executes instructions and coordinates core computing tasks.", "Modern phones also contain powerful CPUs."),
  q("Technology", "Hard", "MCQ", "What does HTTPS primarily add to HTTP?", ["Encrypted communication", "Faster graphics", "More storage", "Offline browsing"], "Encrypted communication", "HTTPS uses TLS to encrypt data between a browser and a server.", "The lock icon in browsers usually indicates HTTPS."),
  q("Space & Astronomy", "Medium", "MCQ", "Which galaxy contains our solar system?", ["Milky Way", "Andromeda", "Sombrero", "Whirlpool"], "Milky Way", "The solar system is located in the Milky Way galaxy.", "The Milky Way is a barred spiral galaxy."),
  q("Space & Astronomy", "Hard", "MCQ", "What is the name of the boundary around a black hole beyond which light cannot escape?", ["Event horizon", "Photosphere", "Magnetopause", "Asteroid belt"], "Event horizon", "The event horizon marks the point where escape velocity exceeds the speed of light.", "Black holes can be detected by their effects on nearby matter."),
  q("History", "Easy", "MCQ", "Who was the first President of the United States?", ["George Washington", "Abraham Lincoln", "Thomas Jefferson", "John Adams"], "George Washington", "George Washington served as the first U.S. President from 1789 to 1797.", "He remains the only U.S. president unanimously elected by the Electoral College."),
  q("History", "Medium", "MCQ", "The Renaissance began in which modern-day country?", ["Italy", "France", "Germany", "Spain"], "Italy", "The Renaissance began in Italian city-states before spreading through Europe.", "Florence was one of its major cultural centers."),
  q("Geography", "Easy", "MCQ", "Which is the largest ocean on Earth?", ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], "Pacific Ocean", "The Pacific Ocean is Earth's largest and deepest ocean.", "It covers more area than all land on Earth combined."),
  q("Geography", "Medium", "MCQ", "Mount Everest lies on the border of Nepal and which region/country?", ["Tibet/China", "India", "Bhutan", "Pakistan"], "Tibet/China", "Everest sits on the border between Nepal and Tibet, an autonomous region of China.", "Its Nepali name is Sagarmatha."),
  q("Sports", "Easy", "MCQ", "What is the fastest animal on Earth?", ["Peregrine falcon", "Cheetah", "Sailfish", "Pronghorn"], "Peregrine falcon", "In a hunting dive, the peregrine falcon reaches higher speeds than any other animal.", "Cheetahs are the fastest land animals."),
  q("Sports", "Medium", "True/False", "A standard Olympic marathon is longer than 40 kilometers.", ["True", "False", "Only in winter", "Only for relay teams"], "True", "An Olympic marathon is 42.195 kilometers.", "The modern distance was standardized in the 20th century."),
  q("Future Technology", "Medium", "MCQ", "What could replace smartphones as a common everyday interface in the future?", ["AR glasses", "Fax machines", "DVD players", "Mechanical typewriters"], "AR glasses", "Augmented reality glasses could overlay apps and information directly into a user's field of view.", "Several companies are already experimenting with spatial computing."),
  q("Future Technology", "Hard", "MCQ", "Which technology could make future internet connections far more secure?", ["Quantum cryptography", "CRT displays", "Cassette storage", "Analog TV"], "Quantum cryptography", "Quantum cryptography uses quantum states to detect eavesdropping and protect keys.", "Quantum networking is still an emerging field."),
  q("AI & Robots", "Easy", "MCQ", "Which AI technology may become common by 2050 in homes and schools?", ["Personal AI assistants", "Steam engines", "Paper-only maps", "Telegraph keys"], "Personal AI assistants", "Personal AI assistants could help with tutoring, planning, accessibility, and daily tasks.", "Good AI systems still need careful human oversight."),
  q("AI & Robots", "Medium", "True/False", "Robots can only exist as humanoid machines.", ["False", "True", "Only in factories", "Only in movies"], "False", "Robots can be drones, robotic arms, rovers, surgical systems, or software-controlled machines.", "Many useful robots do not look human at all."),
  q("Future World Predictions", "Medium", "MCQ", "By 2050, which urban feature is expected to grow in importance?", ["Smart energy grids", "Coal-only lighting", "Horse-only transport", "Manual switchboards"], "Smart energy grids", "Smart grids can balance renewable energy, storage, and demand more efficiently.", "Cities are increasingly using sensors to manage resources."),
  q("Future World Predictions", "Hard", "MCQ", "Which idea is most closely linked to space colonization?", ["In-situ resource utilization", "Plate tectonics", "Film noir", "Photosynthesis in oceans"], "In-situ resource utilization", "Future missions may use local materials such as lunar ice or Martian regolith to support crews.", "Using local resources could reduce launch mass from Earth."),
  q("Environment & Climate", "Easy", "MCQ", "Which gas is most associated with human-driven climate change?", ["Carbon dioxide", "Helium", "Neon", "Argon"], "Carbon dioxide", "Carbon dioxide from burning fossil fuels is a major greenhouse gas driving warming.", "Methane is less abundant but very powerful over shorter time spans."),
  q("Environment & Climate", "Medium", "Fill Blank", "Planting trees helps absorb ____ from the atmosphere.", ["carbon dioxide", "neon", "salt", "sand"], "carbon dioxide", "Trees absorb carbon dioxide during photosynthesis and store carbon in biomass.", "Forests also support biodiversity and water cycles."),
  q("Famous Personalities", "Easy", "MCQ", "Who is known for developing the theory of relativity?", ["Albert Einstein", "Isaac Newton", "Marie Curie", "Ada Lovelace"], "Albert Einstein", "Einstein developed special and general relativity, transforming physics.", "His 1905 papers are often called the annus mirabilis papers."),
  q("Famous Personalities", "Medium", "Guess", "Guess the person: a mathematician often called the first computer programmer.", ["Ada Lovelace", "Grace Hopper", "Katherine Johnson", "Rosalind Franklin"], "Ada Lovelace", "Ada Lovelace wrote notes describing how a machine could process symbols, not just numbers.", "A programming language used by the U.S. Department of Defense was named Ada."),
];

const templates = {
  "Future Technology": [
    ["Which future invention could reduce traffic by coordinating vehicles in real time?", "AI traffic networks", ["Flying carpets", "Coal signals", "Paper tickets"], "AI traffic networks use sensors and prediction models to optimize movement across roads."],
    ["Future cars are most likely to combine electric power with ____.", "autonomous driving", ["steam whistles", "manual crank engines", "wooden wheels"], "Electric autonomous systems could improve efficiency and safety when carefully regulated."],
  ],
  "AI & Robots": [
    ["A robot that learns from examples is using which broad AI approach?", "machine learning", ["stone carving", "ink printing", "magnetic tape labels"], "Machine learning systems improve patterns from data rather than relying only on fixed rules."],
    ["Which future robot role is most realistic for hospitals?", "medicine delivery and monitoring", ["weather control", "time travel", "planet pushing"], "Hospital robots can support staff by moving supplies and monitoring routine signals."],
  ],
  "Future World Predictions": [
    ["Human life in 2050 may rely more on homes that manage ____ automatically.", "energy use", ["moon phases", "ancient coins", "paper calendars only"], "Smart homes can reduce waste by adjusting heating, cooling, and appliances."],
    ["Future entertainment may become more immersive through ____.", "mixed reality films", ["silent-only cinema", "single-color screens", "hand-cranked projectors"], "Mixed reality can blend characters, sets, and interactive scenes into real spaces."],
  ],
  "Space & Astronomy": [
    ["A permanent Moon base would most need a reliable source of ____.", "water and energy", ["perfume", "paper flags", "gold trophies"], "Water and energy are critical for drinking, oxygen, fuel, and survival systems."],
  ],
  "Environment & Climate": [
    ["Rising sea levels are mainly caused by melting land ice and ____.", "warming ocean expansion", ["louder storms", "shorter days", "volcano colors"], "Water expands as it warms, adding to sea-level rise along with melting ice."],
  ],
};

const state = {
  quiz: [],
  index: 0,
  score: 0,
  streak: 0,
  answered: 0,
  correct: 0,
  selected: false,
  timerId: null,
  seconds: 30,
  sound: true,
  voice: false,
  progress: Object.fromEntries(categories.map((category) => [category, 0])),
  leaderboard: [
    ["Nova", 920],
    ["Aarav", 840],
    ["Mia", 760],
  ],
};

const els = {
  categorySelect: document.querySelector("#categorySelect"),
  difficultySelect: document.querySelector("#difficultySelect"),
  typeSelect: document.querySelector("#typeSelect"),
  modeSelect: document.querySelector("#modeSelect"),
  startButton: document.querySelector("#startButton"),
  randomButton: document.querySelector("#randomButton"),
  nextButton: document.querySelector("#nextButton"),
  explainButton: document.querySelector("#explainButton"),
  questionMeta: document.querySelector("#questionMeta"),
  questionCounter: document.querySelector("#questionCounter"),
  questionType: document.querySelector("#questionType"),
  questionText: document.querySelector("#questionText"),
  optionsGrid: document.querySelector("#optionsGrid"),
  feedback: document.querySelector("#feedback"),
  timer: document.querySelector("#timer"),
  progressBar: document.querySelector("#progressBar"),
  scoreValue: document.querySelector("#scoreValue"),
  streakValue: document.querySelector("#streakValue"),
  leaderboard: document.querySelector("#leaderboard"),
  accuracyValue: document.querySelector("#accuracyValue"),
  answeredValue: document.querySelector("#answeredValue"),
  progressValue: document.querySelector("#progressValue"),
  categoryProgress: document.querySelector("#categoryProgress"),
  visualClue: document.querySelector("#visualClue"),
  soundToggle: document.querySelector("#soundToggle"),
  voiceToggle: document.querySelector("#voiceToggle"),
  themeToggle: document.querySelector("#themeToggle"),
  dailyTopic: document.querySelector("#dailyTopic"),
  challengeLine: document.querySelector("#challengeLine"),
  energyPill: document.querySelector("#energyPill"),
  powerBar: document.querySelector("#powerBar"),
};

function q(category, difficulty, type, question, options, answer, explanation, funFact = "") {
  return { category, difficulty, type, question, options, answer, explanation, funFact };
}

function init() {
  els.categorySelect.innerHTML = ["Mixed", ...categories].map((item) => `<option value="${item}">${item}</option>`).join("");
  const dailyCategory = categories[new Date().getDate() % categories.length];
  els.dailyTopic.textContent = dailyCategory;
  renderLeaderboard();
  renderProgress();
  bindEvents();
}

function bindEvents() {
  els.startButton.addEventListener("click", () => startQuiz(false));
  els.randomButton.addEventListener("click", () => startQuiz(true));
  els.nextButton.addEventListener("click", nextQuestion);
  els.explainButton.addEventListener("click", readExplanation);
  els.soundToggle.addEventListener("click", () => {
    state.sound = !state.sound;
    els.soundToggle.textContent = state.sound ? "SFX" : "OFF";
  });
  els.voiceToggle.addEventListener("click", () => {
    state.voice = !state.voice;
    els.voiceToggle.textContent = state.voice ? "READ" : "VO";
  });
  els.themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    els.themeToggle.textContent = document.body.classList.contains("dark") ? "LIT" : "DIM";
  });
}

function startQuiz(randomize) {
  const mode = els.modeSelect.value;
  const dailyCategory = categories[new Date().getDate() % categories.length];
  const filters = {
    category: mode === "Daily" ? dailyCategory : randomize ? randomItem(categories) : els.categorySelect.value,
    difficulty: randomize ? randomItem(["Easy", "Medium", "Hard"]) : els.difficultySelect.value,
    type: mode === "Rapid" ? "Rapid" : randomize ? randomItem(["MCQ", "True/False", "Fill Blank", "Guess", "Rapid"]) : els.typeSelect.value,
  };

  state.quiz = buildQuiz(filters, mode === "Rapid" ? 8 : 10);
  state.index = 0;
  state.score = 0;
  state.streak = 0;
  state.answered = 0;
  state.correct = 0;
  els.challengeLine.textContent = challengeFor(filters.category, filters.difficulty, filters.type);
  updateStats();
  showQuestion();
}

function buildQuiz(filters, count) {
  const generated = Array.from({ length: 12 }, () => generateQuestion(filters));
  const filtered = questionBank.filter((item) => {
    return matches(item.category, filters.category) && matches(item.difficulty, filters.difficulty) && matches(item.type, filters.type);
  });
  return shuffle([...filtered, ...generated]).slice(0, count);
}

function generateQuestion(filters) {
  const category = filters.category === "Mixed" ? randomItem(categories) : filters.category;
  const difficulty = filters.difficulty === "Mixed" ? randomItem(["Easy", "Medium", "Hard"]) : filters.difficulty;
  const type = filters.type === "Mixed" ? randomItem(["MCQ", "True/False", "Fill Blank", "Guess", "Rapid"]) : filters.type;
  const templateList = templates[category] || [
    [`Which fact best fits the category ${category}?`, `${category} builds useful knowledge`, ["It only covers one topic", "It is never used in exams", "It has no real examples"], `This question checks broad understanding in ${category}.`],
    [`A strong learner in ${category} should focus on ____ and real examples.`, "core concepts", ["random guesses", "memorizing only dates", "ignoring evidence"], `Core concepts make ${category} easier to apply.`],
  ];
  const [question, answer, distractors, explanation] = randomItem(templateList);
  const options = shuffle([answer, ...distractors]).slice(0, 4);
  return q(category, difficulty, type, type === "True/False" ? makeTrueFalse(question, answer) : question, type === "True/False" ? ["True", "False", "Cannot say", "Only in 2050"] : options, type === "True/False" ? "True" : answer, explanation, `Generated for ${category} practice.`);
}

function makeTrueFalse(question, answer) {
  return `${question.replace("____", answer)} True or false?`;
}

function showQuestion() {
  clearInterval(state.timerId);
  const item = state.quiz[state.index];
  state.selected = false;
  els.nextButton.disabled = true;
  els.explainButton.disabled = true;
  els.feedback.hidden = true;
  els.feedback.innerHTML = "";
  els.questionMeta.textContent = `${item.category} / ${item.difficulty}`;
  els.questionCounter.textContent = `${state.index + 1} / ${state.quiz.length}`;
  els.questionType.textContent = item.type;
  els.energyPill.textContent = energyFor(item);
  els.questionText.textContent = item.question;
  els.visualClue.hidden = item.type !== "Guess";
  els.visualClue.textContent = item.type === "Guess" ? clueText(item.answer) : "";
  els.optionsGrid.innerHTML = "";
  item.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => answerQuestion(button, option));
    els.optionsGrid.appendChild(button);
  });
  updateProgressBar();
  startTimer(item.type === "Rapid" || els.modeSelect.value === "Rapid" ? 12 : 30);
  if (state.voice) speak(item.question);
}

function answerQuestion(button, option) {
  if (state.selected) return;
  state.selected = true;
  clearInterval(state.timerId);
  const item = state.quiz[state.index];
  const isCorrect = option === item.answer;
  state.answered += 1;
  state.progress[item.category] += 1;
  if (isCorrect) {
    state.correct += 1;
    state.streak += 1;
    state.score += scoreFor(item.difficulty) + Math.max(0, state.seconds);
  } else {
    state.streak = 0;
  }
  [...els.optionsGrid.children].forEach((child) => {
    child.disabled = true;
    if (child.textContent === item.answer) child.classList.add("correct");
  });
  if (!isCorrect) button.classList.add("wrong");
  showFeedback(isCorrect, item);
  celebrate(isCorrect);
  playTone(isCorrect);
  els.nextButton.disabled = false;
  els.explainButton.disabled = false;
  updateStats();
}

function showFeedback(isCorrect, item) {
  els.feedback.hidden = false;
  els.feedback.innerHTML = `
    <strong>${isCorrect ? randomItem(["Correct!", "Sharp answer!", "Nice hit!", "You got it!"]) : randomItem(["Almost!", "Not quite.", "Good try!", "Close call."])}</strong>
    <div>${item.explanation}</div>
    ${item.funFact ? `<small>Fun fact: ${item.funFact}</small>` : ""}
  `;
}

function nextQuestion() {
  if (state.index < state.quiz.length - 1) {
    state.index += 1;
    showQuestion();
    return;
  }
  finishQuiz();
}

function finishQuiz() {
  clearInterval(state.timerId);
  const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
  state.leaderboard.push(["You", state.score]);
  state.leaderboard.sort((a, b) => b[1] - a[1]);
  state.leaderboard = state.leaderboard.slice(0, 5);
  renderLeaderboard();
  els.questionMeta.textContent = "Quiz complete";
  els.questionCounter.textContent = `${state.correct} correct`;
  els.questionType.textContent = "Results";
  els.energyPill.textContent = accuracy >= 80 ? "Master round" : accuracy >= 50 ? "Good climb" : "Keep building";
  els.questionText.textContent = `You scored ${state.score} with ${accuracy}% accuracy.`;
  els.optionsGrid.innerHTML = "";
  els.feedback.hidden = false;
  els.feedback.innerHTML = `<strong>Great round.</strong><div>Try a new category, switch to rapid-fire, or use the random generator for another fresh set.</div>`;
  els.nextButton.disabled = true;
  els.explainButton.disabled = true;
  els.timer.textContent = "OK";
  els.timer.classList.remove("warning");
  els.progressBar.style.width = "100%";
}

function startTimer(seconds) {
  state.seconds = seconds;
  els.timer.textContent = seconds;
  els.timer.classList.remove("warning");
  state.timerId = setInterval(() => {
    state.seconds -= 1;
    els.timer.textContent = state.seconds;
    els.timer.classList.toggle("warning", state.seconds <= 5);
    if (state.seconds <= 0) {
      clearInterval(state.timerId);
      answerQuestion(document.createElement("button"), "");
    }
  }, 1000);
}

function updateStats() {
  els.scoreValue.textContent = state.score;
  els.streakValue.textContent = `Streak: ${state.streak}`;
  els.answeredValue.textContent = state.answered;
  els.accuracyValue.textContent = `${state.answered ? Math.round((state.correct / state.answered) * 100) : 0}%`;
  els.progressValue.textContent = `${state.quiz.length ? Math.round((state.index / state.quiz.length) * 100) : 0}%`;
  els.powerBar.style.width = `${Math.min(100, state.streak * 20)}%`;
  renderProgress();
}

function updateProgressBar() {
  const progress = state.quiz.length ? (state.index / state.quiz.length) * 100 : 0;
  els.progressBar.style.width = `${progress}%`;
}

function renderLeaderboard() {
  els.leaderboard.innerHTML = state.leaderboard.map(([name, score]) => `<li><span>${name}</span><strong>${score}</strong></li>`).join("");
}

function renderProgress() {
  els.categoryProgress.innerHTML = categories.slice(0, 6).map((category) => {
    const value = Math.min(100, state.progress[category] * 20);
    return `<div class="mini-bar"><span><b>${category}</b><em>${value}%</em></span><div><i style="--value:${value}%"></i></div></div>`;
  }).join("");
}

function readExplanation() {
  const item = state.quiz[state.index];
  speak(`${item.explanation} ${item.funFact ? `Fun fact: ${item.funFact}` : ""}`);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.96;
  window.speechSynthesis.speak(utterance);
}

function playTone(success) {
  if (!state.sound || !("AudioContext" in window || "webkitAudioContext" in window)) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const audio = new AudioCtx();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.frequency.value = success ? 720 : 180;
  oscillator.type = "sine";
  gain.gain.setValueAtTime(0.08, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.18);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.18);
}

function scoreFor(difficulty) {
  return { Easy: 50, Medium: 80, Hard: 120 }[difficulty] || 70;
}

function matches(value, filter) {
  return filter === "Mixed" || value === filter;
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function clueText(answer) {
  return answer
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function challengeFor(category, difficulty, type) {
  const topic = category === "Mixed" ? "mixed knowledge" : category;
  const level = difficulty === "Mixed" ? "adaptive" : difficulty.toLowerCase();
  const style = type === "Mixed" ? "surprise" : type.toLowerCase();
  return `${level} ${style} round in ${topic}`;
}

function energyFor(item) {
  if (item.type === "Rapid") return "Speed round";
  if (item.difficulty === "Hard") return "Boss question";
  if (item.category.includes("Future") || item.category.includes("AI")) return "Future spark";
  if (item.type === "Guess") return "Mystery clue";
  return "Focus boost";
}

function celebrate(isCorrect) {
  if (!isCorrect) return;
  document.body.classList.remove("celebrate");
  window.requestAnimationFrame(() => {
    document.body.classList.add("celebrate");
    setTimeout(() => document.body.classList.remove("celebrate"), 520);
  });
}

init();
