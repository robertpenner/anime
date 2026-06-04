// @ts-nocheck
import { waapi } from '../../../../dist/modules/index.js';

const duration = 2000;

waapi.animate('.bare-array-card .bare-array-dot', {
  x: [0, 200, 0],
  duration,
  ease: 'linear',
  loop: true,
  autoplay: true,
});

waapi.animate('.explicit-offsets-card .explicit-offsets-dot', {
  x: [
    { to: 0, offset: 0 },
    { to: 200, offset: 0.2 },
    { to: 0, offset: 1 },
  ],
  duration,
  ease: 'linear',
  loop: true,
  autoplay: true,
});

waapi.animate('.keyframe-easing-card .keyframe-easing-dot', {
  x: [{ to: 0, ease: 'outBounce' }, { to: 200, ease: 'inOutExpo' }, { to: 0 }],
  duration,
  ease: 'linear',
  loop: true,
  autoplay: true,
});

/** @type {NodeListOf<HTMLElement>} */
const dots = document.querySelectorAll('.dot');

for (const dot of dots) {
  dot.style.background = dot.getAttribute('data-color') ?? '';
}
