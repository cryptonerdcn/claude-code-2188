import test from 'node:test';
import assert from 'node:assert/strict';

import {
  createDemoCompanion,
  buildBuddyView,
  findBuddyTriggerPositions,
  isBuddyTeaserWindow,
  renderFace,
  renderSprite,
} from './core.mjs';

test('renderSprite injects hat into blank hat slot', () => {
  const companion = createDemoCompanion('hat-seed');
  const withHat = {
    ...companion,
    hat: 'crown',
    species: 'duck',
    eye: '·',
  };

  const lines = renderSprite(withHat, 0);

  assert.equal(lines[0], '   \\^^^/    ');
  assert.equal(lines.length, 5);
});

test('renderSprite drops empty hat row when no hat is present', () => {
  const companion = createDemoCompanion('plain-seed');
  const noHat = {
    ...companion,
    hat: 'none',
    species: 'duck',
    eye: '·',
  };

  const lines = renderSprite(noHat, 0);

  assert.equal(lines.length, 4);
  assert.equal(lines[0], '    __      ');
});

test('renderFace returns species-specific compact face', () => {
  const companion = createDemoCompanion('face-seed');
  const face = renderFace({
    ...companion,
    species: 'cat',
    eye: '@',
  });

  assert.equal(face, '=@ω@=');
});

test('findBuddyTriggerPositions locates slash command occurrences', () => {
  const matches = findBuddyTriggerPositions('hello /buddy and /buddy again');

  assert.deepEqual(matches, [
    { start: 6, end: 12 },
    { start: 17, end: 23 },
  ]);
});

test('isBuddyTeaserWindow matches local April 1-7 2026 window', () => {
  assert.equal(isBuddyTeaserWindow(new Date('2026-04-01T12:00:00')), true);
  assert.equal(isBuddyTeaserWindow(new Date('2026-04-07T23:59:59')), true);
  assert.equal(isBuddyTeaserWindow(new Date('2026-04-08T00:00:00')), false);
});

test('buildBuddyView renders sprite, speech bubble, and pet hearts', () => {
  const companion = {
    ...createDemoCompanion('view-seed'),
    name: 'Mochi',
    species: 'blob',
    eye: '◉',
    hat: 'halo',
    rarity: 'epic',
  };

  const view = buildBuddyView({
    companion,
    frame: 0,
    focused: true,
    reaction: 'watching your terminal',
    petTick: 0,
    tick: 0,
    width: 80,
  });

  assert.match(view, /Mochi/);
  assert.match(view, /watching your terminal/);
  assert.match(view, /♥/);
  assert.match(view, /◉/);
});
