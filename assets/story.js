// Keep the parallel curves evenly spaced as the viewport changes shape.
const heroLines = document.querySelector('.lines');
const lineObserver = new ResizeObserver(entries => {
  for (const { target, contentRect: { width, height } } of entries) {
    const step = Math.max(20, Math.min(width / 18, 54));
    const sweep = Math.min(width * .28, height * .44);
    const pattern = [];
    target.setAttribute('viewBox', `0 0 ${width} ${height}`);
    for (let x = -sweep * 2; x < width + sweep * 2; x += step) {
      for (let i = 0; i <= 100; i++) {
        const t = i / 100;
        const offset = sweep * (Math.atan((.44 - t) * 7.4) + .35 * (.5 - t));
        pattern.push(i ? 'L' : 'M', (x + offset).toFixed(1), (t * height).toFixed(1));
      }
    }
    const path = document.createElementNS(target.namespaceURI, 'path');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('d', pattern.join(' '));
    target.replaceChildren(path);
  }
});
lineObserver.observe(heroLines);

const story = document.querySelector('#story');
const canvas = story.querySelector('canvas');
const ctx = canvas.getContext('2d');
const ink = getComputedStyle(canvas).color;
const captions = [...story.querySelectorAll('p')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = n => Math.max(0, Math.min(1, n));
const smooth = n => clamp(n) ** 2 * (3 - 2 * clamp(n));

// Sample the same number of points in each scene so each speck has a destination.
// Coordinates are in a 1000 by 620 drawing space with depth used for parallax.
function makeScenes(count) {
  let seed = 125;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function bridge() {
    // A row of stone vaults, with recessed inner faces and a stepped parapet.
    while (true) {
      const x = random() * 1120 - 60;
      const y = random() * 510 + 58;
      const u = (x + 220) % 474 - 237;
      const top = 88 + x * .035;
      const arch = 376 + x * .035 - Math.sqrt(Math.max(0, 193 ** 2 - u ** 2));
      const rim = Math.hypot(u, y - 376 - x * .035);
      if (y < top || y > 555 + 10 * Math.sin(x / 55)) continue;
      const front = y < arch || Math.abs(u) > 193;
      const inner = u > 0 && (Math.abs(u + 52) > 193 || y < arch + 34);
      if (!front && !inner) continue;
      const edge = y < top + 14 || (y < 376 && rim < 224) || Math.abs(u) > 212;
      const shade = front ? (edge ? .65 : .33) : .96;
      if (random() > shade + .13 * Math.cos(y / 6 + x / 180)) continue;
      return [x, y, front ? .6 : .28, shade];
    }
  }
  function ground() {
    const x = random() * 1200 - 100;
    const z = random();
    const y = 371 + 260 * z + Math.sin(x / 62 + z * 4) * 21
      - (1 - z) ** 4 * (65 + 60 * Math.cos(x / 147) + 17 * Math.sin(x / 26));
    return [x, y, z, .08 + z * .7];
  }
  // The observer looks up toward the wing. Each row gives the height,
  // center and half-width of a horizontal cross section of the coat or head.
  const profile = [
    [237, 404, 3], [241, 407, 14], [254, 409, 19], [265, 413, 17],
    [273, 408, 11], [278, 406, 14], [286, 402, 31], [301, 401, 39],
    [335, 402, 43], [356, 406, 39], [368, 403, 35], [407, 395, 46],
  ];
  function figure() {
    const y = 237 + random() * 274;
    let center, radius;
    if (y < 407) {
      const end = profile.findIndex(row => row[0] > y);
      const [startY, ax, a] = profile[end - 1];
      const [endY, bx, b] = profile[end];
      const t = (y - startY) / (endY - startY);
      center = ax + (bx - ax) * t;
      radius = a + (b - a) * t;
    } else {
      const side = random() > .5 ? 1 : -1;
      const t = (y - 407) / 104;
      center = 401 + side * (18 + 12 * t) + (y > 501 ? 6 : 0);
      radius = y > 501 ? 17 : 15 - 5 * t;
    }
    const theta = random() * Math.PI * 2;
    return [center + Math.cos(theta) * radius, y, .75 + .06 * Math.sin(theta), .82];
  }
  const facets = [
    [178, 102, 377, 153, .32],
    [377, 153, 403, 204, .86],
    [390, 141, 538, 188, .53],
  ];
  function plane() {
    // Three facets sharing a folded leading edge.
    const [ax, ay, bx, by, shade] = facets[Math.floor(random() * facets.length)];
    const u = Math.sqrt(random());
    const v = random();
    return [731 + u * (ax - 731 + (bx - ax) * v), 35 + u * (ay - 35 + (by - ay) * v), .9, shade];
  }
  return Array.from({ length: count }, () => {
    const r = random();
    return {
      from: random() < .76 ? bridge() : ground(),
      to: r < .76 ? ground() : r < .85 ? figure() : plane(),
      scatterX: random() * 270 - 135,
      scatterY: random() * 230 - 115,
      size: .65 + random() * .85,
      opacity: .28 + random() * .72,
    };
  });
}

const words = captions.map(caption => {
  const spans = caption.textContent.split(' ').map(word => {
    const span = document.createElement('span');
    span.textContent = word;
    return span;
  });
  caption.replaceChildren(...spans.flatMap(span => [span, ' ']));
  return spans;
});

let particles;
let frame;
function draw() {
  frame = null;
  if (!story.classList.contains('animated')) return;
  const rect = story.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > innerHeight) return;
  const progress = -rect.top / (rect.height - canvas.parentElement.offsetHeight);
  const mix = smooth((progress - .38) / .24);
  const scatter = 4 * mix * (1 - mix);
  const ratio = Math.min(devicePixelRatio, 2);
  const width = Math.round(canvas.clientWidth * ratio);
  const height = Math.round(canvas.clientHeight * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  particles ??= makeScenes(17500);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = ink;
  const scale = Math.min(width / 1000, height / 620);
  const dot = Math.max(1, 2.6 * scale);
  for (const { from, to, scatterX, scatterY, size, opacity } of particles) {
    const depth = from[2] + (to[2] - from[2]) * mix;
    const pan = (progress - .5) * (depth - .5) * 130;
    const x = from[0] + (to[0] - from[0]) * mix + scatterX * scatter + pan;
    const y = from[1] + (to[1] - from[1]) * mix + scatterY * scatter;
    ctx.globalAlpha = opacity * (from[3] + (to[3] - from[3]) * mix) * (1 - .46 * scatter);
    ctx.fillRect(width / 2 + (x - 500) * scale, y * scale, dot * size, dot * size);
  }
  captions.forEach((caption, i) => {
    caption.style.opacity = i ? smooth((progress - .5) * 10) : 1 - smooth((progress - .4) * 10);
    const reveal = clamp((progress - i * .57 + .05) / .38);
    words[i].forEach((word, j) => {
      word.style.setProperty('--tone', .12 + .88 * clamp(reveal * words[i].length - j));
    });
  });
}
function scheduleDraw() {
  if (!frame) frame = requestAnimationFrame(draw);
}
function setMotion() {
  const enabled = Boolean(ctx) && !reducedMotion.matches;
  story.classList.toggle('animated', enabled);
  if (enabled) {
    window.addEventListener('scroll', scheduleDraw, { passive: true });
    scheduleDraw();
  } else {
    window.removeEventListener('scroll', scheduleDraw);
    captions.forEach(caption => caption.style.removeProperty('opacity'));
  }
}
new ResizeObserver(scheduleDraw).observe(canvas);
reducedMotion.addEventListener('change', setMotion);
setMotion();
