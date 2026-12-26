import { sampleScenes } from './scenes.js';

const sequence = document.querySelector('.sequence');
const hero = document.querySelector('.hero');
const copy = hero.querySelector('.wrap');
const story = document.querySelector('#story');
const captions = [...story.querySelectorAll('p')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const portrait = matchMedia('(max-width: 800px) and (orientation: portrait)');
const clamp = n => Math.max(0, Math.min(1, n));
const smooth = n => clamp(n) ** 2 * (3 - 2 * clamp(n));
const mix = (a, b, t) => a + (b - a) * t;

const words = captions.map(caption => {
  const spans = caption.textContent.split(' ').map(word => {
    const span = document.createElement('span');
    span.textContent = word;
    return span;
  });
  caption.replaceChildren(...spans.flatMap(span => [span, ' ']));
  return spans;
});

// Use the same sampled models on browsers without WebGL2. Project fewer
// points on the CPU and skip the shader's turbulence.
function softwareCloud(canvas, scenes) {
  const ctx = canvas.getContext('2d');
  return ({ width, height, x, y, scale, pitch, yaw, phase }) => {
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#fff6e6';
    const index = Math.min(2, Math.floor(phase));
    const a = scenes[index], b = scenes[index+1], t = smooth(phase-index);
    const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
    for (let i = 0; i < a.length; i += 4) {
      const px = mix(a[i], b[i], t), py = mix(a[i+1], b[i+1], t), pz = mix(a[i+2], b[i+2], t);
      const rx = cy * px - sy * pz, rz = sy * px + cy * pz;
      const depth = 14 / (14 - sp * py - cp * rz);
      const ry = (cp * py - sp * rz) * depth;
      const fade = clamp(5 - Math.abs(rx)) * clamp(3 - Math.abs(ry));
      const size = Math.max(1, scale * depth * .022);
      ctx.globalAlpha = clamp(mix(a[i+3], b[i+3], t) * fade);
      ctx.fillRect(x + rx * scale * depth, y - ry * scale, size, size);
    }
  };
}

let canvas = sequence.querySelector('canvas');
let render;
let frame;
let previousTime = 0;
let previousProgress;
const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

function aim(event) {
  if (event.type === 'pointermove' && event.pointerType === 'mouse') {
    pointer.targetX = 2 * event.clientX / innerWidth - 1;
    pointer.targetY = 2 * event.clientY / innerHeight - 1;
  } else {
    pointer.targetX = pointer.targetY = 0;
  }
  scheduleDraw();
}

function draw(time) {
  frame = null;
  if (!render || (!reducedMotion.matches && sequence.getBoundingClientRect().bottom <= 0)) return;
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  const rect = story.getBoundingClientRect();
  const mobile = portrait.matches;
  const still = reducedMotion.matches;
  // Dampen mouse movement independently of frame rate. Stop rendering
  // once the camera settles, even if the pointer remains over the scene.
  const easing = 1 - Math.exp(-Math.min(40, time - previousTime) / 115);
  previousTime = time;
  pointer.x = mix(pointer.x, pointer.targetX, easing);
  pointer.y = mix(pointer.y, pointer.targetY, easing);
  if (!still && Math.hypot(pointer.x - pointer.targetX, pointer.y - pointer.targetY) > .001) {
    scheduleDraw();
  }
  const scroll = still ? 0 : clamp(1 - rect.top / hero.offsetHeight);
  // Fade the stacked copy in place before moving the planet into its space.
  const fade = mobile ? smooth((scroll - .035) / .28) : 0;
  copy.style.transform = mobile ? `translateY(${Math.min(scroll, .32) * hero.offsetHeight}px)` : '';
  copy.style.opacity = 1 - fade;
  copy.style.visibility = fade === 1 ? 'hidden' : '';
  const enter = smooth(scroll);
  const progress = still ? 0 : clamp(-rect.top / (rect.height - height)) * 3;
  const plane = smooth((progress - .8) / .4);
  const ship = smooth((progress - 1.8) / .4);
  const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(2400000 / (width * height)));
  const heroSize = mobile ? Math.min(width / 9, height * .058) :
    Math.min(width * .055, height * .108, 115);
  const heroX = mobile ? width / 2 : width / 2 + Math.min(width * .238, 395);
  const center = mobile ? copy.offsetTop * .56 : height * .52;
  const scale = mix(heroSize, Math.min(width / 10, height * .082), enter);
  const morph = smooth((enter - .15) / .85);
  const view = mix(mix(-.06, .56, enter) - .37 * clamp(progress),
    mix(-.21 - .25 * clamp(progress-1), .49 - .32 * clamp(progress-2), ship), plane);
  render({
    width: Math.round(width * ratio), height: Math.round(height * ratio),
    x: mix(heroX, width / 2, enter) * ratio,
    y: mobile ? mix(center, height * .395, smooth((scroll - .3) / .7)) * ratio :
      mix(center, height * .36, enter) * ratio,
    scale: scale * ratio,
    phase: morph + plane + ship,
    yaw: view + pointer.x * .29,
    pitch: .34 - .24*enter + .19*plane - .15*ship - pointer.y * .14,
  });
  if (still || progress === previousProgress) return;
  previousProgress = progress;
  captions.forEach((caption, i) => {
    const local = progress - i;
    caption.style.opacity = (i ? smooth((local + .03) / .14) : 1) *
      (i === captions.length - 1 ? 1 : 1 - smooth((local - .86) / .14));
    const reveal = clamp((local + .08) / .82);
    words[i].forEach((word, j) => {
      word.style.setProperty('--tone', .15 + .85 * clamp(reveal * words[i].length - j));
    });
  });
}

function scheduleDraw() {
  if (!frame) frame = requestAnimationFrame(draw);
}
function setMotion() {
  previousProgress = undefined;
  sequence.classList.toggle('animated', !reducedMotion.matches);
  if (reducedMotion.matches) {
    window.removeEventListener('scroll', scheduleDraw);
    window.removeEventListener('pointermove', aim);
    document.documentElement.removeEventListener('pointerleave', aim);
    window.removeEventListener('blur', aim);
    pointer.x = pointer.y = pointer.targetX = pointer.targetY = 0;
    captions.forEach(caption => caption.style.removeProperty('opacity'));
  } else {
    window.addEventListener('scroll', scheduleDraw, { passive: true });
    window.addEventListener('pointermove', aim, { passive: true });
    document.documentElement.addEventListener('pointerleave', aim);
    window.addEventListener('blur', aim);
  }
  scheduleDraw();
}

const resize = new ResizeObserver(scheduleDraw);
function useFallback() {
  // A canvas that acquired WebGL cannot subsequently provide a 2D context.
  resize.unobserve(canvas);
  const replacement = canvas.cloneNode(false);
  canvas.replaceWith(replacement);
  canvas = replacement;
  resize.observe(canvas);
  render = softwareCloud(canvas, sampleScenes(24000));
  scheduleDraw();
}

async function start() {
  setMotion();
  reducedMotion.addEventListener('change', setMotion);
  resize.observe(canvas);
  resize.observe(hero);
  const gl = canvas.getContext('webgl2', { alpha: true, depth: false, antialias: false });
  if (!gl) return useFallback();
  try {
    const { createCloud } = await import('./cloud.js');
    const count = canvas.clientWidth < 700 ? 64000 : 96000;
    render = createCloud(canvas, gl, sampleScenes(count));
    canvas.addEventListener('webglcontextlost', useFallback, { once: true });
    scheduleDraw();
  } catch (error) {
    console.warn('Using software particles', error);
    useFallback();
  }
}
start();
