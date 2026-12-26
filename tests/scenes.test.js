import { expect, test } from 'bun:test';
import { sampleScenes } from '../assets/scenes.js';

test('each scroll scene supplies a finite 3D destination and light level per particle', () => {
  const count = 4096;
  const scenes = sampleScenes(count);
  expect(scenes).toHaveLength(4);
  for (const points of scenes) {
    expect(points).toHaveLength(count * 4);
    expect(points.every(Number.isFinite)).toBe(true);
    const depths = points.filter((_, i) => i % 4 === 2);
    expect(Math.max(...depths) - Math.min(...depths)).toBeGreaterThan(1);
  }
});

test('rebuilding the same point clouds preserves particle positions', () => {
  expect(sampleScenes(512)).toEqual(sampleScenes(512));
});
