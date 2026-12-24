import { describe, expect, it } from 'vitest';
import tokens from '../tokens/tokens.json';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

type Color = keyof typeof tokens.color;

/** Text, what is behind it, and the lowest contrast that WCAG 2.2 AA allows. */
const PAIRS: [Color, Color, number][] = [
  ['text', 'background', 4.5],
  ['text', 'surface', 4.5],
  ['text', 'good-surface', 4.5],
  ['text', 'error-surface', 4.5],
  ['text-quiet', 'background', 4.5],
  ['text-quiet', 'surface', 4.5],
  ['action', 'background', 4.5],
  ['action', 'surface', 4.5],
  ['on-action', 'action', 4.5],
  ['on-action', 'action-strong', 4.5],
  ['on-tag', 'tag', 4.5],
  ['error', 'background', 4.5],
  ['error', 'error-surface', 4.5],
  ['good', 'good-surface', 4.5],
  ['control', 'background', 3],
];

describe.each(['light', 'dark'] as const)('contrast in the %s theme', (theme) => {
  it.each(PAIRS)('%s on %s', (front, back, minimum) => {
    expect(contrast(tokens.color[front][theme], tokens.color[back][theme])).toBeGreaterThanOrEqual(minimum);
  });
});
