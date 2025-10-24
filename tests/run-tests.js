const assert = require('node:assert');

class Element {
  constructor(tagName, ownerDocument) {
    this.tagName = tagName.toUpperCase();
    this.ownerDocument = ownerDocument;
    this.children = [];
    this.parentNode = null;
    this.eventListeners = {};
    this.className = '';
    this._textContent = '';
    this._innerHTML = '';
    this.disabled = false;
  }

  appendChild(child) {
    if (child.parentNode) {
      const index = child.parentNode.children.indexOf(child);
      if (index >= 0) {
        child.parentNode.children.splice(index, 1);
      }
    }
    child.parentNode = this;
    this.children.push(child);
    return child;
  }

  append(...nodes) {
    for (const node of nodes) {
      this.appendChild(node);
    }
  }

  set textContent(value) {
    this._textContent = value ?? '';
  }

  get textContent() {
    return this._textContent;
  }

  set innerHTML(value) {
    this._innerHTML = value ?? '';
    if (value === '') {
      for (const child of this.children) {
        child.parentNode = null;
      }
      this.children = [];
    }
  }

  get innerHTML() {
    return this._innerHTML;
  }

  get classList() {
    const element = this;
    return {
      add: (...classes) => {
        const existing = new Set(
          element.className.split(/\s+/).filter(Boolean)
        );
        for (const cls of classes) {
          existing.add(cls);
        }
        element.className = Array.from(existing).join(' ');
      },
    };
  }

  addEventListener(type, handler) {
    if (!this.eventListeners[type]) {
      this.eventListeners[type] = [];
    }
    this.eventListeners[type].push(handler);
  }

  dispatchEvent(type) {
    const handlers = this.eventListeners[type] || [];
    for (const handler of handlers) {
      handler({ target: this });
    }
  }

  click() {
    this.dispatchEvent('click');
  }

  querySelectorAll(selector) {
    const results = [];
    const match = createMatchFunction(selector);

    const visit = (node) => {
      if (match(node)) {
        results.push(node);
      }
      for (const child of node.children) {
        visit(child);
      }
    };

    for (const child of this.children) {
      visit(child);
    }

    return results;
  }
}

class Document {
  constructor() {
    this.body = new Element('body', this);
    this.elementsById = new Map();
  }

  createElement(tag) {
    return new Element(tag, this);
  }

  registerElement(id, element) {
    element.id = id;
    this.elementsById.set(id, element);
  }

  getElementById(id) {
    return this.elementsById.get(id) || null;
  }

  querySelectorAll(selector) {
    return this.body.querySelectorAll(selector);
  }
}

function createMatchFunction(selector) {
  if (selector.startsWith('.')) {
    const className = selector.slice(1);
    return (element) =>
      element.className.split(/\s+/).filter(Boolean).includes(className);
  }
  const tag = selector.toUpperCase();
  return (element) => element.tagName === tag;
}

function createDom() {
  const document = new Document();

  function element(tag, id) {
    const el = document.createElement(tag);
    if (id) {
      document.registerElement(id, el);
    }
    return el;
  }

  const title = element('h2', 'scenario-title');
  const scenario = element('p', 'scenario-text');
  const choices = element('ul', 'choices');
  const feedback = element('div', 'feedback');
  const start = element('button', 'start');
  const reset = element('button', 'reset');
  const score = element('span', 'score');
  const progress = element('span', 'progress');
  const glossary = element('ul', 'glossary');

  document.body.appendChild(title);
  document.body.appendChild(scenario);
  document.body.appendChild(choices);
  document.body.appendChild(feedback);
  document.body.appendChild(start);
  document.body.appendChild(reset);
  document.body.appendChild(score);
  document.body.appendChild(progress);
  document.body.appendChild(glossary);

  return {
    document,
    elements: {
      title,
      scenario,
      choices,
      feedback,
      start,
      reset,
      score,
      progress,
      glossary,
    },
  };
}

const scriptPath = require.resolve('../script.js');

function setupGame() {
  const { document, elements } = createDom();
  global.document = document;
  global.window = { document };
  delete require.cache[scriptPath];
  const game = require('../script.js');
  return { game, elements };
}

function teardownGame() {
  delete global.document;
  delete global.window;
}

function withGame(run) {
  const context = setupGame();
  try {
    run(context);
  } finally {
    teardownGame();
  }
}

const tests = [];

function test(name, fn) {
  tests.push({ name, fn });
}

test('renders glossary entries for each defined bias', () => {
  withGame(({ game, elements }) => {
    const expected = Object.keys(game.glossaryDefinitions).length;
    assert.strictEqual(elements.glossary.children.length, expected);
  });
});

test('initializeGame prepares the first puzzle and scoreboard', () => {
  withGame(({ game, elements }) => {
    game.initializeGame();
    const state = game.getState();

    assert.strictEqual(state.currentPuzzleIndex, 0);
    assert.strictEqual(state.awaitingAnswer, true);
    assert.strictEqual(elements.start.disabled, true);
    assert.strictEqual(elements.start.textContent, 'Select an answer');
    assert.ok(elements.choices.children.length > 0, 'should render answer options');
    assert.strictEqual(
      elements.progress.textContent,
      `1 / ${game.puzzles.length}`
    );
  });
});

test('selecting the correct answer awards a point and enables next puzzle', () => {
  withGame(({ game, elements }) => {
    game.initializeGame();
    const state = game.getState();
    const puzzleIndex = state.puzzleOrder[state.currentPuzzleIndex];
    const activePuzzle = game.puzzles[puzzleIndex];

    const buttons = elements.choices.querySelectorAll('.choice-button');
    const correctButton = buttons.find(
      (button) => button.textContent === activePuzzle.answer
    );
    assert.ok(correctButton, 'correct button should exist');

    correctButton.click();

    const updated = game.getState();
    assert.strictEqual(updated.score, 1);
    assert.ok(
      elements.feedback.textContent.startsWith('Correct!'),
      'feedback should acknowledge correct answer'
    );
    assert.strictEqual(elements.start.disabled, false);
    assert.strictEqual(elements.start.textContent, 'Next Challenge');
    assert.ok(
      buttons.every((button) => button.disabled),
      'all options should be disabled after answering'
    );
  });
});

test('resetState clears progress and prepares start screen', () => {
  withGame(({ game, elements }) => {
    game.initializeGame();
    game.resetState();

    const state = game.getState();
    assert.strictEqual(state.currentPuzzleIndex, -1);
    assert.strictEqual(state.score, 0);
    assert.strictEqual(state.awaitingAnswer, false);
    assert.strictEqual(elements.progress.textContent, `0 / ${game.puzzles.length}`);
    assert.strictEqual(elements.feedback.textContent, '');
    assert.strictEqual(elements.start.textContent, 'Start Puzzle');
    assert.strictEqual(elements.start.disabled, false);
  });
});

test('shuffle returns a new array with the same members', () => {
  withGame(({ game }) => {
    const source = [1, 2, 3, 4, 5];
    const copy = game.shuffle(source);

    assert.deepStrictEqual(source, [1, 2, 3, 4, 5], 'source array should remain unchanged');
    assert.strictEqual(copy.length, source.length);
    assert.deepStrictEqual(copy.slice().sort(), source.slice().sort());
    assert.notStrictEqual(copy, source, 'shuffle should return a new array instance');
  });
});

let passed = 0;
let failed = 0;

for (const { name, fn } of tests) {
  try {
    fn();
    console.log(`✔ ${name}`);
    passed += 1;
  } catch (error) {
    console.error(`✖ ${name}`);
    console.error(error.stack);
    failed += 1;
  }
}

console.log('\nSummary');
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);

if (failed > 0) {
  process.exitCode = 1;
}
