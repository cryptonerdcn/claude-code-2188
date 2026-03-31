import { buildBuddyView } from '../terminal/core.mjs';
import { createInitialState, reduceState } from './controller.mjs';

const terminal = document.querySelector('[data-terminal]');
const buttons = document.querySelectorAll('[data-action]');
const status = document.querySelector('[data-status]');

let state = createInitialState();

function render() {
  const width = Math.max(72, Math.min(window.innerWidth / 9, 120));
  terminal.textContent = buildBuddyView({
    companion: state.showTeaser ? null : state.companion,
    frame: state.frame,
    focused: state.focused,
    reaction: state.reaction,
    petTick: state.petTick,
    tick: state.tick,
    width: Math.floor(width),
    showTeaser: state.showTeaser,
    now: new Date(),
    enableColor: false,
    statusLine:
      'Keys: ← → s p f b n. Buttons below do the same.',
  });
  status.textContent = state.statusLine;
}

function dispatch(action) {
  state = reduceState(state, action);
  render();
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    dispatch({ type: button.dataset.action });
  });
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    dispatch({ type: 'framePrev' });
  } else if (event.key === 'ArrowRight') {
    dispatch({ type: 'frameNext' });
  } else if (event.key === 's') {
    dispatch({ type: 'speak' });
  } else if (event.key === 'p') {
    dispatch({ type: 'pet' });
  } else if (event.key === 'f') {
    dispatch({ type: 'toggleFocus' });
  } else if (event.key === 'b') {
    dispatch({ type: 'toggleTeaser' });
  } else if (event.key === 'n') {
    dispatch({ type: 'reroll' });
  } else {
    return;
  }
  event.preventDefault();
});

window.setInterval(() => {
  dispatch({ type: 'tick' });
}, 500);

render();
