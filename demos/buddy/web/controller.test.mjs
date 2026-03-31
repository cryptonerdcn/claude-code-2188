import test from 'node:test';
import assert from 'node:assert/strict';

import { createInitialState, reduceState } from './controller.mjs';

test('focus toggles on f action', () => {
  const initial = createInitialState();

  const next = reduceState(initial, { type: 'toggleFocus' });

  assert.equal(next.focused, true);
});

test('teaser toggles independently of teaser date window', () => {
  const initial = createInitialState();

  const next = reduceState(initial, { type: 'toggleTeaser' });

  assert.equal(next.showTeaser, true);
});

test('pet action sets reaction and pet tick', () => {
  const initial = createInitialState();

  const next = reduceState(initial, { type: 'pet' });

  assert.equal(next.petTick, initial.tick);
  assert.match(next.reaction, /accepts the pet/i);
});

test('tick advances frame and clears expired hearts', () => {
  const initial = {
    ...createInitialState(),
    tick: 4,
    petTick: 0,
    frame: 0,
  };

  const next = reduceState(initial, { type: 'tick' });

  assert.equal(next.tick, 5);
  assert.equal(next.petTick, null);
  assert.notEqual(next.frame, initial.frame);
});
