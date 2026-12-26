import { WebGLRenderer, PerspectiveCamera, BufferGeometry, BufferAttribute,
  ShaderMaterial, Points, Scene, AdditiveBlending } from './three.js';

// The four vec4 attributes store XYZ and surface brightness. Interpolate in
// world space before perspective projection, so depth survives each morph.
const vertexShader = `
  attribute vec4 globe, bridge, flight, ship;
  uniform float phase, pixelSize;
  uniform vec4 rotation; // cos and sin of axial spin, then cos and sin of tilt
  varying float intensity;

  float hash(float n) {
    return fract(sin(n * .1731) * 43758.5453);
  }

  void main() {
    float id = float(gl_VertexID);
    float seed = hash(id);
    float stage = min(floor(phase), 2.);
    vec4 a = stage < 1. ? globe : stage < 2. ? bridge : flight;
    if (stage < 1.) {
      a.xz = mat2(rotation.x, -rotation.y, rotation.y, rotation.x) * a.xz;
      if (length(a.xyz) < 1.79) {
        float sun = max(0., (-a.x + a.y + .4*a.z) * .38);
        a.w *= .1 + .84*sun;
      }
      a.xy = mat2(rotation.z, rotation.w, -rotation.w, rotation.z) * a.xy;
    }
    vec4 b = stage < 1. ? bridge : stage < 2. ? flight : ship;
    float t = smoothstep(0., .78, phase - stage - .22 * seed);
    float burst = 4. * t * (1. - t);
    vec4 point = mix(a, b, t);
    vec3 p = point.xyz;
    // Curl the dissolving surfaces into two wisps before they reassemble.
    float r = hash(id+41.);
    float angle = 6.28*r + t*2.2 + 3.14159*step(.5, hash(id+21.));
    vec3 swirl = vec3(4.2*cos(angle), 1.95*sin(angle), 3.*sin(angle*2.)) * sqrt(r);
    p = mix(p, swirl, .78*burst);
    vec4 eye = modelViewMatrix * vec4(p, 1.);
    float depth = 14. / -eye.z;
    float shade = point.w;
    if (stage < 1.) {
      // Occlude the far side of the rings and light the planet's limb.
      vec3 center = modelViewMatrix[3].xyz;
      vec3 ray = normalize(eye.xyz);
      float separation = length(cross(ray, center));
      float rim = smoothstep(1.61, 1.79, separation);
      if (length(globe.xyz) < 1.79) shade += (1.-t) * rim * .29;
      if (dot(eye.xyz - center, ray) > 0. && separation < 1.78)
        shade *= mix(.025, 1., t);
    }
    float fade = 1. - smoothstep(3.45, 5., abs(eye.x * depth));
    fade *= 1. - smoothstep(2.18, 2.97, abs(eye.y * depth));
    fade *= 1. - smoothstep(.82, 1.04, length(eye.xy * depth / vec2(5., 3.5)));
    intensity = shade * (.22 + .70*seed) * fade * (1.-.43*burst) * clamp(depth*depth, .35, 1.3);
    gl_PointSize = max(1., pixelSize * (.55 + hash(id+7.)) * depth);
    gl_Position = projectionMatrix * eye;
  }
`;

const fragmentShader = `
  varying float intensity;
  void main() {
    float d = length(gl_PointCoord - .5);
    float edge = 1. - smoothstep(.18, .5, d);
    gl_FragColor = vec4(1., .965, .90, intensity * edge);
  }
`;

export function createCloud(canvas, gl, scenes) {
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, depth: false });
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, .1, 50);
  camera.position.z = 14;
  const geometry = new BufferGeometry();
  for (const [i, name] of ['globe', 'bridge', 'flight', 'ship'].entries()) {
    geometry.setAttribute(name, new BufferAttribute(scenes[i], 4));
  }
  geometry.setDrawRange(0, scenes[0].length / 4);
  const uniforms = { phase: { value: 0 }, pixelSize: { value: 1 }, rotation: { value: null } };
  const material = new ShaderMaterial({
    vertexShader, fragmentShader, uniforms, transparent: true,
    depthTest: false, depthWrite: false, blending: AdditiveBlending,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);
  return ({ width, height, x, y, scale, pitch, yaw, phase, rotation }) => {
    if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false);
    camera.fov = 360 / Math.PI * Math.atan(height / (28 * scale));
    camera.setViewOffset(width, height, width/2-x, height/2-y, width, height);
    points.rotation.set(pitch, -yaw, 0, 'XYZ');
    uniforms.phase.value = phase;
    uniforms.rotation.value = rotation;
    uniforms.pixelSize.value = Math.max(1.25, scale * .027);
    renderer.render(scene, camera);
  };
}
