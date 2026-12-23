import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FetchError, Response } from 'node-fetch';
import pLimit from 'p-limit';
import { VFile } from 'vfile';
import type { ISession } from '../session/types';
import { getCitation, transformLinkedDOIs } from './dois';

const DOI = '10.1093/nar/22.22.4673';
const BIBTEX = `@article{Thompson_1994, title={CLUSTAL W}, volume={22}, DOI={${DOI}}, journal={Nucleic Acids Research}, author={Thompson, Julie D.}, year={1994}, pages={4673-4680} }`;

const ok = () => new Response(BIBTEX, { status: 200 });
const status = (code: number, headers?: Record<string, string>) => () =>
  new Response('', { status: code, headers });
const offline = () => {
  const cause = Object.assign(new Error('getaddrinfo ENOTFOUND doi.org'), { code: 'ENOTFOUND' });
  throw new FetchError('request to https://doi.org failed', 'system', cause as any);
};

let buildPath: string;

/** Session that answers with each response in order, repeating the last */
function mockSession(...responses: (() => Response)[]) {
  const start = Date.now();
  const times: number[] = [];
  const fetch = vi.fn(async () => {
    times.push(Date.now() - start);
    return responses[Math.min(times.length, responses.length) - 1]();
  });
  const log = { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() };
  const session = { fetch, log, doiLimiter: pLimit(1), buildPath: () => buildPath };
  return { session: session as unknown as ISession, fetch, log, times };
}

/** Run all timers until the promise resolves; returns the result and the time it took */
async function run<T>(promise: Promise<T>) {
  const start = Date.now();
  const done = promise.then((result) => ({ result, elapsed: Date.now() - start }));
  await vi.runAllTimersAsync();
  return done;
}

beforeEach(() => {
  buildPath = fs.mkdtempSync(path.join(os.tmpdir(), 'myst-dois-'));
  vi.useFakeTimers({ now: new Date('2026-01-01T00:00:00Z') });
});

afterEach(() => {
  vi.useRealTimers();
  fs.rmSync(buildPath, { recursive: true, force: true });
});

describe('DOI lookup retries', () => {
  it.each([
    ['rate limit', status(429)],
    ['server error', status(503)],
    ['network error', offline],
  ])('recovers from a %s', async (_, failed) => {
    const { session, times, log } = mockSession(failed, ok);
    const vfile = new VFile();
    const { result } = await run(getCitation(session, vfile, DOI));
    expect(result?.render.getLabel()).toBe('Thompson_1994');
    expect(vfile.messages).toEqual([]);
    expect(log.warn).not.toHaveBeenCalled();
    expect(times).toEqual([0, 1000]);
  });

  it.each([
    ['seconds', '7'],
    ['an HTTP date', 'Thu, 01 Jan 2026 00:00:07 GMT'],
  ])('waits for a Retry-After header in %s', async (_, value) => {
    const { session, times } = mockSession(status(429, { 'Retry-After': value }), ok);
    const { result } = await run(getCitation(session, new VFile(), DOI));
    expect(result).not.toBeNull();
    expect(times).toEqual([0, 7000]);
  });

  it('gives up immediately if Retry-After is too long', async () => {
    const { session, times } = mockSession(status(429, { 'Retry-After': '3600' }), ok);
    const vfile = new VFile();
    await run(getCitation(session, vfile, DOI));
    expect(times).toEqual([0]);
    expect(vfile.messages[0].message).toContain('Rate limited');
  });

  it('does not immediately try CSL-JSON during a server-requested wait', async () => {
    const { session, times } = mockSession(status(503, { 'Retry-After': '3600' }), ok);
    const vfile = new VFile();
    await run(getCitation(session, vfile, DOI));
    expect(times).toEqual([0]);
    expect(vfile.messages[0].message).toContain('HTTP status 503');
  });

  it('backs off when Retry-After is zero', async () => {
    const { session, times } = mockSession(status(429, { 'Retry-After': '0' }), ok);
    await run(getCitation(session, new VFile(), DOI));
    expect(times).toEqual([0, 1000]);
  });

  it('does not retry a 404', async () => {
    const { session, times } = mockSession(status(404));
    const vfile = new VFile();
    const { result } = await run(getCitation(session, vfile, DOI));
    expect(result).toBeNull();
    // BibTeX, CSL-JSON, then whether the DOI exists
    expect(times).toEqual([0, 0, 0]);
    expect(vfile.messages.map((m) => m.message)).toEqual([
      `Could not find DOI "${DOI}" from doi.org as doi:${DOI}`,
    ]);
  });

  it('gives up after the attempt limit and reports the rate limit as an error', async () => {
    const { session, times } = mockSession(status(429));
    const vfile = new VFile();
    const { result } = await run(getCitation(session, vfile, DOI));
    expect(result).toBeNull();
    // No CSL-JSON or existence requests follow
    expect(times).toEqual([0, 1000, 3000, 7000, 15000]);
    expect(vfile.messages).toHaveLength(1);
    expect(vfile.messages[0].fatal).toBe(true);
    expect(vfile.messages[0].message).toBe(
      `Rate limited while looking up doi:${DOI} from doi.org (too many requests, HTTP status 429)`,
    );
  });

  it('tries CSL-JSON if only the BibTeX has a server error', async () => {
    const csl = () => new Response(JSON.stringify({ id: 'a', type: 'book', title: 'A' }));
    const failed = status(500);
    const { session, fetch } = mockSession(failed, failed, failed, failed, failed, csl);
    const vfile = new VFile();
    const { result } = await run(getCitation(session, vfile, DOI));
    expect(result).not.toBeNull();
    expect(vfile.messages).toEqual([]);
    expect(fetch).toHaveBeenCalledTimes(6);
  });

  describe('for many DOIs', () => {
    const mdast = () => ({
      type: 'root',
      children: Array.from({ length: 50 }, (_, i) => ({ type: 'cite', label: `10.1234/${i}` })),
    });

    it.each([
      // 3 s in total, and one request for each DOI after the first
      ['offline', offline, 3000, 52, 'network error, ENOTFOUND'],
      // 30 s in total: 15 s for each of the first two DOIs
      ['always rate limited', status(429), 30000, 58, 'Rate limited'],
    ])('bounds the total wait if %s', async (_, failed, wait, requests, message) => {
      const { session, fetch } = mockSession(failed);
      const vfile = new VFile();
      let elapsed: number | undefined;
      const start = Date.now();
      await run(
        transformLinkedDOIs(session, vfile, mdast(), {}, 'test.md').then(() => {
          elapsed = Date.now() - start;
        }),
      );
      expect(elapsed).toBe(wait);
      expect(fetch).toHaveBeenCalledTimes(requests);
      expect(vfile.messages).toHaveLength(50);
      vfile.messages.forEach((m) => expect(m.message).toContain(message));
    });

    it('retries again once the service recovers', async () => {
      const limited = Array.from({ length: 11 }, () => status(429));
      const { session } = mockSession(...limited, ok, status(429), ok);
      const vfile = new VFile();
      await run(transformLinkedDOIs(session, vfile, mdast(), {}, 'test.md'));
      // The first two use the budget and the third has one attempt; the rest succeed
      expect(vfile.messages).toHaveLength(3);
    });
  });
});
