const puzzles = [
  {
    title: "Anchors Away",
    scenario:
      "A negotiation starts with the seller naming a price much higher than the car is worth. Even after haggling, the final agreement stays close to that first number.",
    answer: "Anchoring Bias",
    options: [
      "Availability Heuristic",
      "Anchoring Bias",
      "Survivorship Bias",
      "Negativity Bias",
    ],
    explanation:
      "The seller's opening offer acted as an anchor that pulled the final agreement toward it, even though the number wasn't objectively justified.",
  },
  {
    title: "Research Echo Chamber",
    scenario:
      "During an experiment, a scientist notices that the data supporting her hypothesis is easier to recall than the trials that contradict it. She cites the supportive data more heavily in her paper.",
    answer: "Confirmation Bias",
    options: [
      "Confirmation Bias",
      "Framing Effect",
      "Loss Aversion",
      "Bandwagon Effect",
    ],
    explanation:
      "The scientist is filtering information to favor evidence that aligns with her existing belief, classic confirmation bias.",
  },
  {
    title: "Lucky Streak",
    scenario:
      "After rolling three sixes in a row, a player at the table is certain the next roll has to be a low number.",
    answer: "Gambler's Fallacy",
    options: [
      "Gambler's Fallacy",
      "Sunk Cost Fallacy",
      "Halo Effect",
      "Availability Heuristic",
    ],
    explanation:
      "Past dice rolls don't influence future ones, but the player mistakenly believes the streak must even out.",
  },
  {
    title: "Prototype Pitch",
    scenario:
      "A startup continues pouring money into a product line that is losing market share because they have already invested so much time and cash into it.",
    answer: "Sunk Cost Fallacy",
    options: [
      "Sunk Cost Fallacy",
      "Anchoring Bias",
      "Dunning-Kruger Effect",
      "Halo Effect",
    ],
    explanation:
      "Resources already spent can't be recovered, but the team lets that sunk cost dictate future investment decisions.",
  },
  {
    title: "Celebrity Chef",
    scenario:
      "Because a renowned chef advertises a brand of knives, shoppers assume the knives must be the best option in every category.",
    answer: "Halo Effect",
    options: [
      "Halo Effect",
      "Bandwagon Effect",
      "Anchoring Bias",
      "Fundamental Attribution Error",
    ],
    explanation:
      "Positive impressions from the chef spill over onto the product, boosting evaluations in unrelated areas.",
  },
  {
    title: "Headline Panic",
    scenario:
      "After seeing repeated news stories about plane incidents, someone insists air travel is becoming extremely dangerous, even though statistics show it's very safe.",
    answer: "Availability Heuristic",
    options: [
      "Availability Heuristic",
      "Survivorship Bias",
      "Loss Aversion",
      "Negativity Bias",
    ],
    explanation:
      "Highly memorable news makes the risk feel more common than it truly is, a hallmark of the availability heuristic.",
  },
  {
    title: "Pitch Deck Glow",
    scenario:
      "An investor assumes a founder is highly competent because the slide design looks stunning and polished.",
    answer: "Halo Effect",
    options: [
      "Halo Effect",
      "Dunning-Kruger Effect",
      "Framing Effect",
      "Confirmation Bias",
    ],
    explanation:
      "A single attractive trait (beautiful slides) is influencing the investor's broader judgment about competence.",
  },
  {
    title: "Risky Headlines",
    scenario:
      "A nonprofit frames the same statistic two different ways: '90% success rate' versus '10% failure rate.' Donors flock to the first campaign.",
    answer: "Framing Effect",
    options: [
      "Framing Effect",
      "Loss Aversion",
      "Anchoring Bias",
      "Fundamental Attribution Error",
    ],
    explanation:
      "The underlying data is identical, but presenting it positively or negatively changes how people respond.",
  },
  {
    title: "Startup Success Stories",
    scenario:
      "An aspiring founder reads countless articles about wildly successful apps and concludes the odds are strongly in their favor.",
    answer: "Survivorship Bias",
    options: [
      "Survivorship Bias",
      "Bandwagon Effect",
      "Confirmation Bias",
      "Availability Heuristic",
    ],
    explanation:
      "Only the success stories survived to be told, so the founder is ignoring the many failures that never made headlines.",
  },
  {
    title: "Office Rumors",
    scenario:
      "After one team member makes a small mistake, their manager assumes they are generally careless, ignoring the tight deadlines the team member was under.",
    answer: "Fundamental Attribution Error",
    options: [
      "Fundamental Attribution Error",
      "Negativity Bias",
      "Anchoring Bias",
      "Loss Aversion",
    ],
    explanation:
      "The manager over-attributes the behavior to personal traits instead of considering situational pressures.",
  },
  {
    title: "Prototype Praise",
    scenario:
      "A student receives high marks on a prototype from classmates and assumes the entire market will love the concept, despite not having external data.",
    answer: "Bandwagon Effect",
    options: [
      "Bandwagon Effect",
      "Dunning-Kruger Effect",
      "Sunk Cost Fallacy",
      "Gambler's Fallacy",
    ],
    explanation:
      "The student's confidence is driven by the enthusiasm of their immediate group, so they jump on the emerging bandwagon.",
  },
  {
    title: "Pitch Confidence",
    scenario:
      "A novice analyst overestimates their understanding of derivatives after attending a single workshop and argues with senior colleagues about the best strategy.",
    answer: "Dunning-Kruger Effect",
    options: [
      "Dunning-Kruger Effect",
      "Anchoring Bias",
      "Framing Effect",
      "Survivorship Bias",
    ],
    explanation:
      "Limited knowledge leads the analyst to be overly confident about their skill level, a classic Dunning-Kruger signal.",
  },
  {
    title: "Losing Grip",
    scenario:
      "A gamer refuses to trade in a console that sits unused because the resale value feels like a loss compared to the original price.",
    answer: "Loss Aversion",
    options: [
      "Loss Aversion",
      "Availability Heuristic",
      "Bandwagon Effect",
      "Fundamental Attribution Error",
    ],
    explanation:
      "Potential losses loom larger than equivalent gains, so selling the console feels painful even if it frees up value.",
  },
  {
    title: "Critical Comments",
    scenario:
      "A product team fixates on two negative reviews out of hundreds of positives and redesigns the entire interface in a panic.",
    answer: "Negativity Bias",
    options: [
      "Negativity Bias",
      "Anchoring Bias",
      "Confirmation Bias",
      "Loss Aversion",
    ],
    explanation:
      "The negative feedback carries more psychological weight than the positive, driving an outsized reaction.",
  },
];

const glossaryDefinitions = {
  "Anchoring Bias":
    "Relying too heavily on the first piece of information offered when making decisions.",
  "Availability Heuristic":
    "Estimating likelihood based on how easily examples come to mind, not how often they occur.",
  "Bandwagon Effect":
    "Adopting a belief because many other people already hold it.",
  "Confirmation Bias":
    "Favoring information that confirms existing beliefs while discounting conflicting evidence.",
  "Dunning-Kruger Effect":
    "When low expertise leads to overconfidence in one's abilities.",
  "Framing Effect":
    "Different presentations of identical information sway judgments and choices.",
  "Fundamental Attribution Error":
    "Overemphasizing personality traits while underestimating situations when explaining others' actions.",
  "Gambler's Fallacy":
    "Believing past random events change the odds of future independent events.",
  "Halo Effect":
    "Letting a positive trait create a glow that influences unrelated evaluations.",
  "Loss Aversion":
    "Losses feel more painful than equivalent gains feel rewarding.",
  "Negativity Bias":
    "Negative experiences have a stronger effect on perception than positive ones of equal intensity.",
  "Sunk Cost Fallacy":
    "Continuing a behavior because of previously invested resources instead of present value.",
  "Survivorship Bias":
    "Focusing on successful examples while overlooking those that failed and disappeared.",
};

const titleEl = document.getElementById("scenario-title");
const scenarioEl = document.getElementById("scenario-text");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");
const startButton = document.getElementById("start");
const resetButton = document.getElementById("reset");
const glossaryEl = document.getElementById("glossary");

let puzzleOrder = [];
let currentPuzzleIndex = -1;
let score = 0;
let awaitingAnswer = false;
let readyForNext = false;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderGlossary() {
  const terms = Object.keys(glossaryDefinitions).sort();
  glossaryEl.innerHTML = "";
  for (const term of terms) {
    const item = document.createElement("li");
    item.className = "glossary-item";

    const termEl = document.createElement("span");
    termEl.className = "term";
    termEl.textContent = term;

    const defEl = document.createElement("span");
    defEl.className = "definition";
    defEl.textContent = glossaryDefinitions[term];

    item.append(termEl, defEl);
    glossaryEl.appendChild(item);
  }
}

function updateScoreboard() {
  scoreEl.textContent = score;
  const total = puzzleOrder.length || puzzles.length;
  const current = Math.max(0, Math.min(currentPuzzleIndex + 1, total));
  progressEl.textContent = `${current} / ${total}`;
}

function resetState() {
  puzzleOrder = [];
  currentPuzzleIndex = -1;
  score = 0;
  awaitingAnswer = false;
  readyForNext = false;
  choicesEl.innerHTML = "";
  titleEl.textContent = "Ready to begin?";
  scenarioEl.innerHTML =
    'Hit the <strong>Start Puzzle</strong> button to receive your first bias challenge.';
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  startButton.textContent = "Start Puzzle";
  startButton.disabled = false;
  updateScoreboard();
}

function initializeGame() {
  puzzleOrder = shuffle(puzzles.map((_, index) => index));
  currentPuzzleIndex = -1;
  score = 0;
  awaitingAnswer = false;
  readyForNext = false;
  startButton.disabled = true;
  loadNextPuzzle();
}

function loadNextPuzzle() {
  currentPuzzleIndex += 1;

  if (currentPuzzleIndex >= puzzleOrder.length) {
    endGame();
    return;
  }

  const puzzle = puzzles[puzzleOrder[currentPuzzleIndex]];
  titleEl.textContent = puzzle.title;
  scenarioEl.textContent = puzzle.scenario;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  choicesEl.innerHTML = "";

  const shuffledOptions = shuffle(puzzle.options);
  for (const option of shuffledOptions) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => handleChoice(button, option));
    li.appendChild(button);
    choicesEl.appendChild(li);
  }

  awaitingAnswer = true;
  readyForNext = false;
  startButton.textContent = "Select an answer";
  startButton.disabled = true;
  updateScoreboard();
}

function handleChoice(button, option) {
  if (!awaitingAnswer) {
    return;
  }

  const puzzle = puzzles[puzzleOrder[currentPuzzleIndex]];
  awaitingAnswer = false;

  const buttons = Array.from(document.querySelectorAll(".choice-button"));
  for (const btn of buttons) {
    btn.disabled = true;
    if (btn.textContent === puzzle.answer) {
      btn.classList.add("correct");
    }
  }

  if (option === puzzle.answer) {
    score += 1;
    feedbackEl.textContent = `Correct! ${puzzle.explanation}`;
    feedbackEl.classList.add("correct");
    button.classList.add("correct");
  } else {
    feedbackEl.textContent = `Not quite. ${puzzle.explanation}`;
    feedbackEl.classList.add("incorrect");
    button.classList.add("incorrect");
  }

  readyForNext = true;
  startButton.disabled = false;
  startButton.textContent =
    currentPuzzleIndex < puzzleOrder.length - 1 ? "Next Challenge" : "See Results";
  updateScoreboard();
}

function endGame() {
  awaitingAnswer = false;
  readyForNext = false;
  titleEl.textContent = "Cognitive Bias Mastery";
  scenarioEl.innerHTML = `You solved all ${puzzleOrder.length} puzzles. Your final score is <strong>${score}</strong>.`;
  choicesEl.innerHTML = "";
  feedbackEl.textContent =
    score === puzzleOrder.length
      ? "Flawless victory! Your bias radar is exceptionally sharp."
      : "Keep training! Review the glossary and try another round to sharpen your skills.";
  feedbackEl.className =
    "feedback " + (score === puzzleOrder.length ? "correct" : "incorrect");
  startButton.textContent = "Play Again";
  startButton.disabled = false;
  puzzleOrder = [];
  updateScoreboard();
}

function getState() {
  return {
    puzzleOrder: [...puzzleOrder],
    currentPuzzleIndex,
    score,
    awaitingAnswer,
    readyForNext,
  };
}

function getElements() {
  return {
    titleEl,
    scenarioEl,
    choicesEl,
    feedbackEl,
    scoreEl,
    progressEl,
    startButton,
    resetButton,
    glossaryEl,
  };
}

const gameAPI = {
  puzzles,
  glossaryDefinitions,
  shuffle,
  renderGlossary,
  updateScoreboard,
  resetState,
  initializeGame,
  loadNextPuzzle,
  handleChoice,
  endGame,
  getState,
  getElements,
};

if (typeof window !== "undefined") {
  window.cognitiveBiasGame = gameAPI;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = gameAPI;
}

startButton.addEventListener("click", () => {
  if (puzzleOrder.length === 0) {
    initializeGame();
  } else if (readyForNext) {
    loadNextPuzzle();
  }
});

resetButton.addEventListener("click", () => {
  resetState();
});

renderGlossary();
resetState();
