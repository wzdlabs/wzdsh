import { sampleScenes } from './scenes.js';

const sequence = document.querySelector('.sequence');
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
  return ({ width, height, x, y, scale, pitch, yaw, phase, rotation }) => {
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#fff6e6';
    const index = Math.min(2, Math.floor(phase));
    const a = scenes[index], b = scenes[index+1], t = smooth(phase-index);
    const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
    const [c, s, ct, st] = rotation;
    for (let i = 0; i < a.length; i += 4) {
      let ax = a[i], ay = a[i+1], az = a[i+2], light = a[i+3];
      if (index === 0) {
        // Match the shader: spin about local Y, light the surface, then tilt.
        const sx = c * ax + s * az;
        az = c * az - s * ax;
        if (sx*sx + ay*ay + az*az < 1.79 ** 2) {
          light *= .1 + .84 * Math.max(0, (-sx + ay + .4*az) * .38);
        }
        ax = ct * sx - st * ay;
        ay = st * sx + ct * ay;
      }
      const px = mix(ax, b[i], t), py = mix(ay, b[i+1], t), pz = mix(az, b[i+2], t);
      const rx = cy * px - sy * pz, rz = sy * px + cy * pz;
      const depth = 14 / (14 - sp * py - cp * rz);
      const ry = (cp * py - sp * rz) * depth;
      const fade = clamp(5 - Math.abs(rx)) * clamp(3 - Math.abs(ry));
      const size = Math.max(1, scale * depth * .022);
      ctx.globalAlpha = clamp(mix(light, b[i+3], t) * fade);
      ctx.fillRect(x + rx * scale * depth, y - ry * scale, size, size);
    }
  };
}

let canvas = sequence.querySelector('canvas');
let render;
let frame;
let previousTime = 0;
let previousProgress;
let spin = 0;
const radiansPerMs = 2 * Math.PI / 90000;
const rotation = new Float32Array([1, 0, Math.cos(.42), Math.sin(.42)]);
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
  // Clamp long gaps so returning to the tab never jumps the planet forward.
  const elapsed = Math.min(100, time - previousTime);
  const easing = 1 - Math.exp(-Math.min(40, elapsed) / 115);
  previousTime = time;
  pointer.x = mix(pointer.x, pointer.targetX, easing);
  pointer.y = mix(pointer.y, pointer.targetY, easing);
  const enter = still ? 0 : smooth(1 - rect.top / height);
  const progress = still ? 0 : clamp(-rect.top / (rect.height - height)) * 3;
  const plane = smooth((progress - .8) / .4);
  const ship = smooth((progress - 1.8) / .4);
  const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(2400000 / (width * height)));
  const planetSize = Math.min(width / 9, height * .137);
  const scale = mix(planetSize, Math.min(width / 10, height * .082), enter);
  const morph = smooth((enter - .15) / .85);
  // Only the planet needs continuous frames. Later scenes stay event-driven.
  const spinning = !still && morph < 1;
  if (spinning) {
    spin = (spin + elapsed * radiansPerMs) % (2 * Math.PI);
    rotation[0] = Math.cos(spin);
    rotation[1] = Math.sin(spin);
  }
  if (spinning || (!still && Math.hypot(pointer.x - pointer.targetX, pointer.y - pointer.targetY) > .001)) {
    scheduleDraw();
  }
  const view = mix(mix(-.06, .56, enter) - .37 * clamp(progress),
    mix(-.21 - .25 * clamp(progress-1), .49 - .32 * clamp(progress-2), ship), plane);
  render({
    width: Math.round(width * ratio), height: Math.round(height * ratio),
    x: width / 2 * ratio,
    y: height * mix(.525, mobile ? .395 : .36, enter) * ratio,
    scale: scale * ratio,
    phase: morph + plane + ship,
    rotation,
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
