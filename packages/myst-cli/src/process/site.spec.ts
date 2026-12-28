import { describe, expect, test } from 'vitest';
import { VFile } from 'vfile';
import { ReferenceState } from 'myst-transforms';
import { mergeTargetCounts } from './site.js';

describe('mergeTargetCounts', () => {
  test('preserves previous heading and target counts across numbering: false page', () => {
    const previous = {
      heading: [1, 2, 0, 0, 0, 0],
      figure: { main: 3, sub: 0 },
    };
    const disabledState = new ReferenceState('interlude.md', {
      frontmatter: { numbering: { all: { enabled: false } } },
      previousCounts: previous,
      vfile: new VFile(),
    });
    const merged = mergeTargetCounts(previous, disabledState.targetCounts, disabledState.numbering);
    expect(merged.heading).toEqual([1, 2, 0, 0, 0, 0]);
    expect(merged.figure).toEqual({ main: 3, sub: 0 });
  });

  test('chapter after numbering: false interlude keeps incrementing instead of resetting', () => {
    const ch1 = new ReferenceState('ch1.md', {
      frontmatter: { numbering: { title: { enabled: true } } },
      vfile: new VFile(),
    });
    expect(ch1.enumerator).toBe('1');

    const interlude = new ReferenceState('interlude.md', {
      frontmatter: { numbering: { all: { enabled: false } } },
      previousCounts: ch1.targetCounts,
      vfile: new VFile(),
    });
    expect(interlude.enumerator).toBeUndefined();
    const afterInterlude = mergeTargetCounts(
      ch1.targetCounts,
      interlude.targetCounts,
      interlude.numbering,
    );

    const ch2 = new ReferenceState('ch2.md', {
      frontmatter: { numbering: { title: { enabled: true } } },
      previousCounts: afterInterlude,
      vfile: new VFile(),
    });
    expect(ch2.enumerator).toBe('2');

    const nestedAfterInterlude = new ReferenceState('ch1/sec1.md', {
      frontmatter: { numbering: { title: { enabled: true, offset: 1 } } },
      previousCounts: afterInterlude,
      vfile: new VFile(),
    });
    expect(nestedAfterInterlude.enumerator).toBe('1.1');
  });

  test('returns currentCounts when previousCounts is undefined', () => {
    const current = { heading: [null, null, null, null, null, null] };
    expect(mergeTargetCounts(undefined, current, { all: { enabled: false } })).toBe(current);
  });

  test('preserves disabled headings while keeping enabled target counts', () => {
    const previous = {
      heading: [2, 0, 0, 0, 0, 0],
      figure: { main: 4, sub: 0 },
    };
    const current = {
      heading: [null, null, null, null, null, null],
      figure: { main: 5, sub: 0 },
    };
    const merged = mergeTargetCounts(previous, current, {
      all: { enabled: false },
      figure: { enabled: true },
    });
    expect(merged.heading).toEqual([2, 0, 0, 0, 0, 0]);
    expect(merged.figure).toEqual({ main: 5, sub: 0 });
  });
});
