'use strict';
const fs = require('node:fs');
const { randomInt } = require('node:crypto');
const assert = require('node:assert/strict');

function labels(n) {
  if (n !== 3 && n !== 4) throw new Error('Choose 3 or 4 boxes.');
  return 'ABCD'.slice(0, n).split('');
}

function validate(p) {
  if (!p || !Array.isArray(p.boxes)) throw new Error('Expected boxes and clues.');
  const boxes = labels(p.boxes.length);
  if (JSON.stringify(boxes) !== JSON.stringify(p.boxes)) throw new Error('Use ordered labels A–C or A–D.');
  if (!p.clues || Object.keys(p.clues).sort().join('') !== boxes.join('')) throw new Error('Exactly one clue per box is required.');
  for (const b of boxes) {
    const c = p.clues[b];
    if (!c || !['is', 'not', 'neither'].includes(c.op) || !Array.isArray(c.targets)) throw new Error('Unsupported clue.');
    const size = c.op === 'neither' ? 2 : 1;
    if (c.targets.length !== size || new Set(c.targets).size !== size || c.targets.some(t => !boxes.includes(t))) throw new Error('Invalid target labels.');
    if (size === 2 && boxes.length !== 4) throw new Error('Neither clues require four boxes.');
  }
}

function solve(p) {
  validate(p);
  const rows = p.boxes.map(location => {
    const truth = Object.fromEntries(p.boxes.map(b => {
      const c = p.clues[b];
      return [b, c.op === 'is' ? c.targets.includes(location) : !c.targets.includes(location)];
    }));
    const trueBoxes = p.boxes.filter(b => truth[b]);
    return { location, truth, trueCount: trueBoxes.length, trueBoxes };
  });
  const candidates = rows.filter(r => r.trueCount === 1);
  return { valid: candidates.length === 1, answer: candidates.length === 1 ? candidates[0].location : null, candidates: candidates.map(r => r.location), rows };
}

function render(p) {
  return Object.fromEntries(p.boxes.map(b => {
    const c = p.clues[b];
    let s;
    if (c.op === 'neither') s = `The clover is under neither Box ${c.targets[0]} nor Box ${c.targets[1]}.`;
    else if (c.targets[0] === b) s = c.op === 'is' ? 'I have the clover.' : "I don't have the clover.";
    else s = `The clover is ${c.op === 'not' ? 'not ' : ''}under Box ${c.targets[0]}.`;
    return [b, s];
  }));
}

function* allPuzzles(n) {
  const boxes = labels(n);
  const options = boxes.flatMap(b => ['is', 'not'].map(op => ({ op, targets: [b] })));
  if (n === 4) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) options.push({ op: 'neither', targets: [boxes[i], boxes[j]] });
  for (let code = 0; code < options.length ** n; code++) {
    let k = code;
    const clues = {};
    for (const b of boxes) { clues[b] = options[k % options.length]; k = Math.floor(k / options.length); }
    yield { boxes, clues };
  }
}

function matchesDifficulty(p, mode) {
  const clues = Object.values(p.clues);
  if (p.boxes.length === 4) return mode === 'hard' && clues.some(c => c.op === 'neither');
  const self = p.boxes.filter(b => p.clues[b].targets.includes(b)).length;
  const mixed = clues.some(c => c.op === 'is') && clues.some(c => c.op === 'not');
  const distinct = new Set(clues.map(c => c.op + ':' + c.targets.join(','))).size === 3;
  return mixed && (mode === 'easy' ? self >= 2 : mode === 'medium' && self === 0 && distinct);
}

function generate(n, mode = n === 3 ? 'easy' : 'hard') {
  labels(n);
  if (!(n === 3 ? ['easy', 'medium'] : ['hard']).includes(mode)) throw new Error('Use 3 easy, 3 medium, or 4 hard.');
  let chosen = null, count = 0;
  for (const p of allPuzzles(n)) {
    if (!matchesDifficulty(p, mode)) continue;
    if (solve(p).valid && randomInt(++count) === 0) chosen = p;
  }
  if (!chosen) throw new Error('No valid puzzle satisfies the constraints.');
  return chosen;
}

function test() {
  const original = { boxes: labels(3), clues: { A: { op: 'is', targets: ['B'] }, B: { op: 'not', targets: ['A'] }, C: { op: 'not', targets: ['B'] } } };
  assert.equal(solve(original).answer, 'A');
  assert.deepEqual(solve(original).rows.map(r => r.trueCount), [1, 2, 2]);
  const own = op => ({ boxes: labels(3), clues: Object.fromEntries(labels(3).map(b => [b, { op, targets: [b] }])) });
  assert.equal(solve(own('is')).candidates.length, 3);
  assert.equal(solve(own('not')).candidates.length, 0);
  assert.throws(() => solve({ boxes: labels(3), clues: {} }));
  assert.throws(() => solve({ ...original, clues: { ...original.clues, A: { op: 'neither', targets: ['A', 'B'] } } }));
  let checked = 0;
  for (const n of [3, 4]) {
    const answers = new Set();
    for (const p of allPuzzles(n)) {
      // Independent set-based oracle: each clue explicitly lists its true locations.
      const sets = Object.values(p.clues).map(c => new Set(c.op === 'is' ? c.targets : p.boxes.filter(b => !c.targets.includes(b))));
      const expected = p.boxes.filter(b => sets.filter(s => s.has(b)).length === 1);
      const result = solve(p);
      assert.deepEqual(result.candidates, expected);
      assert.equal(result.valid, expected.length === 1);
      if (result.valid) answers.add(result.answer);
      checked++;
    }
    assert.equal(answers.size, n);
    const generated = generate(n);
    assert.equal(solve(generated).valid, true);
    assert.equal(Object.keys(render(generated)).length, n);
  }
  for (const [n, mode] of [[3, 'easy'], [3, 'medium'], [4, 'hard']]) {
    const reachable = new Set();
    for (const p of allPuzzles(n)) {
      if (!matchesDifficulty(p, mode)) continue;
      const result = solve(p);
      if (result.valid) reachable.add(result.answer);
    }
    assert.equal(reachable.size, n);
    const p = generate(n, mode);
    assert.equal(solve(p).valid, true);
    assert.equal(matchesDifficulty(p, mode), true);
    const selfCount = p.boxes.filter(b => p.clues[b].targets.includes(b)).length;
    if (mode === 'easy') assert.ok(selfCount >= 2);
    if (mode === 'medium') {
      assert.equal(selfCount, 0);
      assert.equal(new Set(Object.values(p.clues).map(c => c.op + c.targets.join())).size, 3);
    }
    if (mode === 'hard') assert.ok(Object.values(p.clues).some(c => c.op === 'neither'));
  }
  assert.throws(() => generate(3, 'hard'));
  assert.throws(() => generate(4, 'easy'));
  return { passed: true, exhaustivePuzzlesChecked: checked, difficultyModes: ['easy', 'medium', 'hard'] };
}

if (require.main === module) {
  try {
    const [command, arg, mode] = process.argv.slice(2);
    if (command === 'test') console.log(JSON.stringify(test()));
    else {
      let p;
      if (command === 'generate') p = generate(Number(arg), mode);
      else if (command === 'verify' && arg) p = JSON.parse(fs.readFileSync(arg, 'utf8').replace(/^\uFEFF/, ''));
      else throw new Error('Usage: clover.cjs generate 3 easy|medium | generate 4 hard | verify puzzle.json | test');
      const result = solve(p);
      console.log(JSON.stringify({ puzzle: p, statements: render(p), ...result }, null, 2));
      if (!result.valid) process.exitCode = 1;
    }
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { solve, generate, render, test, matchesDifficulty, allPuzzles };
