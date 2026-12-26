// Each sampler returns a point on a surface: x, y, z, and reflected light.
// Units are shared across scenes. The camera looks down -Z, with +Y up.
const { PI, sin, cos, sqrt, abs, pow, hypot } = Math;
const mix = (a, b, t) => a + (b - a) * t;

function line(a, b, t, light) {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t), light];
}

function triangle(a, b, c, u, v, light) {
  if (u + v > 1) { u = 1 - u; v = 1 - v; }
  const w = 1 - u - v;
  return [a[0]*w + b[0]*u + c[0]*v, a[1]*w + b[1]*u + c[1]*v,
    a[2]*w + b[2]*u + c[2]*v, light];
}

function water(u, v, w) {
  const z = v * 9 - 5;
  const x = u * 14 - 7;
  const ripple = sin(26*z + 2*sin(x*3)) + .4*sin(45*z + x*5);
  const glint = pow(abs(sin(84*z + sin(x*3))), 12);
  return [x, -1.98 + .025*ripple + .04*w, z, (.09 + .84*glint) * (.45 + v)];
}

function planet(u, v, w, part) {
  const a = u * PI * 2;
  const globe = part < .54;
  let x, y, z, light;
  if (globe) {
    const h = 2*v - 1;
    const radius = 1.78 * sqrt(1 - h*h);
    x = radius * cos(a);
    y = h * 1.78;
    z = radius * sin(a);
    const bands = .68 + .18*sin(y*24 + 1.6*sin(a*3)) + .14*sin(y*69);
    const sun = Math.max(0, (-x + y + .4*z) * .38);
    light = (.1 + .84*sun) * bands;
  } else if (part < .96) {
    const radius = 2.18 + v * 1.72;
    if (v > .58 && v < .67 || v > .86 && v < .9) return null;
    x = radius * cos(a);
    y = (w - .5) * .028;
    z = radius * sin(a);
    light = (.42 + .2*cos(v*89) + .15*sin(v*37)) * (v > .67 ? .6 : 1);
  } else {
    // Sparse particles surround the rings.
    return [(u-.5)*10, (v-.5)*7, w*5-2.5, .16*w];
  }
  // Tilt the equator and its rings together.
  const tilt = .42;
  return [x*cos(tilt) - y*sin(tilt), x*sin(tilt) + y*cos(tilt), z, light];
}

function bridge(u, v, w, part) {
  if (part < .23) return water(u, v, w);

  // Two courses of arches. Sample the curved soffit separately from the
  // wedge-shaped face stones so the shadow moves with the eye.
  const upper = part > .75;
  const pitch = upper ? 1.25 : 3.75;
  const radius = upper ? .46 : 1.48;
  const base = upper ? 1.34 : -.84;
  const top = upper ? 1.99 : .98;
  const depth = upper ? .45 : .68;
  const x = (u - .5) * 12;
  const dx = x - Math.round(x / pitch) * pitch;
  const center = x - dx;
  const band = upper ? (part - .75) / .25 : (part - .23) / .52;

  if (band < .17) {
    // Capstones, overhanging lip and street surface.
    if (w < .4) return [x, top + .085, depth * (2*v - 1), .65];
    return [x, top + .09*v, depth + .05, v < .2 ? .25 : .92];
  }
  if (band < .51) {
    const angle = PI * v;
    if (w < .32) {
      return [center + radius*cos(angle), base + radius*sin(angle),
        depth * (w / .16 - 1), .18 + .25 * sin(angle)];
    }
    const r = radius * (1 + .135 * (w - .32) / .68);
    const joint = (v * (upper ? 11 : 29)) % 1;
    return [center + r*cos(angle), base + r*sin(angle), depth + .025,
      joint < .09 ? .04 : .55 + .36*sin(angle) ** 2];
  }
  if (band < .77) {
    const y = mix(base, top, v);
    if (hypot(dx, y - base) < 1.135 * radius) return null;
    const row = (y - base) * 8;
    const seam = row % 1 < .09 || abs((x * 3 + Math.floor(row) * .5) % 1) < .045;
    return [x, y, depth, seam ? .06 : .24 + .24 * w];
  }
  // Buttresses taper toward the spring of the arch, with a wider foot.
  const y = mix(upper ? 1.06 : -1.98, base, v);
  const foot = v < .16 || v > .88;
  const width = (pitch/2 - radius) * (foot ? 1.15 : 1 - .13*v);
  const axis = center + pitch/2;
  if (w < .4) return [axis + width, y, (5*w - 1) * depth, .3];
  return [axis + (w - .7) * width / .3, y, depth + (foot ? .08 : .01),
    foot ? .86 : v*7 % 1 < .1 ? .1 : .49];
}

const nose = [3.28, 1.58, 0];
const farTip = [-2.78, 1.22, -2.35];
const nearTip = [-1.52, 1.14, 2.52];
const fold = [-1.73, .94, 0];
const keel = [-1.58, .19, 0];
const wing = [-1.78, .96, .23];
const creases = [[nose, farTip], [nose, nearTip], [nose, keel], [nose, wing],
  [farTip, fold], [nearTip, wing], [keel, wing]];

// Cross sections from the boots to the crown of the hilltop observer.
const profile = [
  [0, .23], [.08, .19], [.56, .24], [.63, .32], [.97, .23],
  [1.26, .26], [1.34, .11], [1.42, .13], [1.51, .11], [1.56, 0],
];
function observer(u, v) {
  const y = u * 1.56;
  const index = profile.findIndex(([height]) => height > y);
  const [h, r] = profile[index - 1];
  const [top, radius] = profile[index];
  const a = 2 * PI * v;
  const width = mix(r, radius, (y - h) / (top - h));
  const legs = y < .62;
  const side = v < .5 ? -1 : 1;
  const x = legs ? width * (.58 * side + .39 * cos(2*a)) : width * cos(a);
  const z = legs ? width * .46 * sin(2*a) : .66 * width * sin(a);
  return [-1.9 + x + .09*y, y - 1.89, z + .52, .055 + .29 * abs(cos(a)) ** 3];
}

function flight(u, v, w, part) {
  if (part < .068) {
    const [a, b] = creases[Math.floor(w * creases.length)];
    return line(a, b, u, .95);
  }
  if (part < .209) return triangle(nose, farTip, fold, u, v, .22 + u * .25);
  if (part < .239) return triangle(nose, fold, keel, u, v, .095);
  if (part < .253) return triangle(nose, keel, wing, u, v, .085);
  if (part < .369) return triangle(nose, wing, nearTip, u, v, .15 + v * .16);
  if (part < .419) return observer(u, v);
  // Layered ridges at different depths, with a rocky spur under the figure.
  const x = u * 14 - 7;
  const layer = Math.floor(w * 4);
  const z = 1 - layer * 2.3 + v;
  const hill = layer === 0 ? .8 * Math.exp(-((x + 1.8) ** 2) / 2) :
    .4*sin(x*1.8 + layer) + .2*cos(4*x - layer);
  const height = -2.53 + layer * .14 + hill + .05*sin(x*18 + z) + .05*sin(40*x);
  return [x, height - v*.76, z, (.72 - layer*.145) * (1 - .83*v)];
}

const masts = [
  // longitudinal position, masthead height, half yard length, sail count
  [-1.82, 1.28, .76, 3], [-.29, 2.22, 1.12, 4], [1.28, 1.85, .93, 3],
];
const bow = [3.91, -.34, 0];
const stern = [-2.93, -.72, 0];

function ship(u, v, w, part) {
  if (part < .24) return water(u, v, w);
  if (part < .43) {
    // Rounded hull, curved sheer line, gunwales and seams between planks.
    const x = u * 6 - 3;
    const sheer = .28 * (x/3) ** 4;
    const beam = .7 * (1 - (x/3) ** 2) * sqrt(.16 + v);
    const trim = v > .95 || abs(v - .68) < .018 || v < .05;
    const port = v > .71 && v < .86 && (u*19) % 1 < .45;
    return [x*(.84 + .16*v), -1.98 + v*(.98 + sheer), beam * (w < .07 ? -1 : 1),
      port ? .01 : trim ? .99 : v*12 % 1 < .11 ? .08 : .24 + .15*v];
  }
  if (part < .445) return line([2.5, -.97, 0], bow, u, .87);
  if (part < .49) {
    if (w < .5) return triangle([1.34, 1.57, 0], [2.12, -.69, .23], bow, u, v, .58);
    return triangle(stern, [-1.84, .97, 0], [-2.12, -.84, .22], u, v, .42);
  }

  const index = Math.floor(w * 3);
  const [x, height, width, count] = masts[index];
  const peak = [x, height, 0];
  if (part < .53) return [x + (v-.5)*.045, mix(-1, height, u), 0, .86];
  if (part < .55) return [x - .57*u, height - .16*v + .055*sin(u*7), .13*sin(u*5), .77];
  if (part < .59) {
    const anchor = index === 2 ? bow : index === 0 ? stern : [1.28, .64, 0];
    return line(peak, anchor, u, .47);
  }
  if (part < .64) {
    const shroud = Math.floor(v*5) - 2;
    return line([x, height * .66, 0], [x + shroud*.23, -.97, .64], u, .34);
  }

  // Tapered yards carry square sails. Each panel bows out in the wind.
  const row = Math.floor(u*count);
  const t = u*count - row;
  const span = width * (1 - .16*row);
  const step = (height + .48) / count;
  const yard = part < .68;
  const across = (2*v - 1) * (yard ? 1.13 : .93 + .07*t);
  const wind = yard ? 0 : sin(t*PI) * (1 - .48*across**2);
  const y = -.73 + step * (row + 1 - (yard ? 0 : .88*t));
  const edge = yard || abs(across) > .91 || t > .96;
  const light = edge ? .72 : .11 + .36 * wind + .08 * cos(across*18) - .09*across;
  return [x + span * (.54*across + .44*wind), y + .08*t*across**2,
    span * (-.84*across + .19*wind), light];
}

export function sampleScenes(count) {
  let seed = 125;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  return [planet, bridge, flight, ship].map(sample => {
    const points = new Float32Array(count * 4);
    for (let i = 0; i < points.length;) {
      const point = sample(random(), random(), random(), random());
      if (!point) continue;
      points.set(point, i);
      i += 4;
    }
    return points;
  });
}
