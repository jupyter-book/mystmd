import { describe, expect, test } from 'vitest';
import { tic } from './utils.js';

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseMs(formatted: string): number {
  const match = formatted.match(/([\d.]+)\s*(ns|μs|ms|s|min)/);
  if (!match) throw new Error(`Unrecognized duration: ${formatted}`);
  const value = Number(match[1]);
  switch (match[2]) {
    case 'ns':
      return value / 1e6;
    case 'μs':
      return value / 1e3;
    case 'ms':
      return value;
    case 's':
      return value * 1e3;
    case 'min':
      return value * 6e4;
    default:
      throw new Error(`Unexpected unit: ${match[2]}`);
  }
}

describe('tic pause/resume', () => {
  test('excludes paused wait time from reported duration', async () => {
    const toc = tic();
    await sleep(20);
    toc.pause();
    await sleep(150);
    toc.resume();
    await sleep(20);
    const ms = parseMs(toc('Built in %s.'));
    expect(ms).toBeGreaterThanOrEqual(20);
    expect(ms).toBeLessThan(120);
  });

  test('calling toc while paused reports accumulated active time', async () => {
    const toc = tic();
    await sleep(20);
    toc.pause();
    await sleep(120);
    const ms = parseMs(toc());
    expect(ms).toBeGreaterThanOrEqual(10);
    expect(ms).toBeLessThan(100);
  });

  test('pause and resume are idempotent', async () => {
    const toc = tic();
    toc.pause();
    toc.pause();
    await sleep(100);
    toc.resume();
    toc.resume();
    await sleep(20);
    const ms = parseMs(toc());
    expect(ms).toBeLessThan(80);
  });
});
