import {
  createDemoCompanion,
  getRandomQuirk,
  spriteFrameCount,
} from '../terminal/core.mjs';

function createCompanionFromSeed(seed) {
  const companion = createDemoCompanion(`buddy-web:${seed}`);
  return {
    ...companion,
    name: `${companion.name}-${seed}`,
  };
}

export function createInitialState() {
  return {
    seed: 0,
    tick: 0,
    frame: 0,
    focused: false,
    showTeaser: false,
    reaction: '',
    petTick: null,
    companion: createCompanionFromSeed(0),
    statusLine: 'Arrow keys or buttons control the buddy.',
  };
}

export function reduceState(state, action) {
  switch (action.type) {
    case 'toggleFocus':
      return {
        ...state,
        focused: !state.focused,
        statusLine: !state.focused ? 'Focus on.' : 'Focus off.',
      };
    case 'toggleTeaser':
      return {
        ...state,
        showTeaser: !state.showTeaser,
        statusLine: !state.showTeaser ? 'Teaser view.' : 'Sprite view.',
      };
    case 'pet':
      return {
        ...state,
        petTick: state.tick,
        reaction: `${state.companion.name} accepts the pet.`,
        statusLine: 'Pet burst active.',
      };
    case 'speak':
      return {
        ...state,
        reaction: getRandomQuirk(`${state.companion.name}:${state.tick}`),
        statusLine: 'Reaction triggered.',
      };
    case 'frameNext':
      return {
        ...state,
        frame: (state.frame + 1) % spriteFrameCount(state.companion.species),
        statusLine: 'Frame +1.',
      };
    case 'framePrev':
      return {
        ...state,
        frame:
          (state.frame - 1 + spriteFrameCount(state.companion.species)) %
          spriteFrameCount(state.companion.species),
        statusLine: 'Frame -1.',
      };
    case 'reroll': {
      const seed = state.seed + 1;
      return {
        ...state,
        seed,
        frame: 0,
        tick: state.tick,
        showTeaser: false,
        reaction: '',
        petTick: null,
        companion: createCompanionFromSeed(seed),
        statusLine: 'Rerolled buddy.',
      };
    }
    case 'tick': {
      const nextTick = state.tick + 1;
      const nextFrame =
        (state.frame + 1) % spriteFrameCount(state.companion.species);
      return {
        ...state,
        tick: nextTick,
        frame: nextFrame,
        petTick:
          state.petTick !== null && nextTick - state.petTick >= 5
            ? null
            : state.petTick,
      };
    }
    default:
      return state;
  }
}
