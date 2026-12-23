import type { RequestInit, Response } from 'node-fetch';
import type { ISession } from '../session/types.js';

/** Total attempts for a single request, including the first */
const MAX_ATTEMPTS = 5;
/** Wait before the first retry; this doubles for each following retry */
const INITIAL_BACKOFF_MS = 1000;
/** Total time to wait on a service that responds, but only with rate limits or server errors */
const MAX_SERVICE_WAIT_MS = 30_000;
/** Total time to wait on requests that get no response; this is short so offline builds do not hang */
const MAX_NETWORK_WAIT_MS = 3000;

/**
 * Time spent waiting to retry since requests last succeeded
 *
 * Sharing this between requests to the same service bounds the wait for the whole build, not only
 * for each request. Once a limit is reached, requests are attempted once, without retries, until
 * the service recovers.
 */
export type BackoffBudget = { serviceWaitMs: number; networkWaitMs: number };

export type FetchFailure = {
  kind: 'rate-limit' | 'server' | 'network';
  /** A server-requested wait that we could not honor within the retry budget */
  retryAfterMs?: number;
  /** Description of the failure, to use in a message */
  reason: string;
};

export type FetchResult = {
  /** Undefined if there was no response */
  response?: Response;
  /** Defined if the request was still failing for a (possibly) temporary reason after any retries */
  failure?: FetchFailure;
};

export function createBackoffBudget(): BackoffBudget {
  return { serviceWaitMs: 0, networkWaitMs: 0 };
}

/**
 * Parse a Retry-After header, either seconds or an HTTP date, to milliseconds from now
 */
export function parseRetryAfter(value?: string | null): number | undefined {
  const text = value?.trim();
  if (!text) return undefined;
  if (/^\d+$/.test(text)) return Number(text) * 1000;
  const date = Date.parse(text);
  return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

function failureFromResponse(response: Response): FetchFailure | undefined {
  const { status } = response;
  if (status === 429) return { kind: 'rate-limit', reason: 'too many requests, HTTP status 429' };
  if (status >= 500) return { kind: 'server', reason: `server error, HTTP status ${status}` };
  return undefined;
}

function failureFromError(error: unknown): FetchFailure | undefined {
  const { name, type, code, message } = error as Error & { type?: string; code?: string };
  // Other node-fetch errors, such as too many redirects, will not change on a retry
  if (name === 'FetchError' && type !== 'system') return undefined;
  return { kind: 'network', reason: `network error, ${code ?? message}` };
}

/**
 * Fetch a URL, waiting and retrying if the request is rate limited (429), or has a server (5xx) or
 * network error. Any other response, such as a 404, is an answer and is returned immediately.
 *
 * Waits back off exponentially, or follow the Retry-After header. If the header asks for longer
 * than the remaining budget, this gives up rather than retrying too early.
 *
 * Unlike `fetchWithRetry`, this does not throw or log warnings; the caller must handle `failure`.
 */
export async function fetchWithBackoff(
  session: Pick<ISession, 'log' | 'fetch'>,
  url: string,
  options: RequestInit | undefined,
  budget: BackoffBudget,
): Promise<FetchResult> {
  for (let attempt = 1; ; attempt++) {
    let response: Response | undefined;
    let failure: FetchFailure | undefined;
    try {
      response = await session.fetch(url, options);
      failure = failureFromResponse(response);
      budget.networkWaitMs = 0;
      if (!failure) budget.serviceWaitMs = 0;
    } catch (error) {
      failure = failureFromError(error);
      session.log.debug(`Request to ${url} failed: ${(error as Error)?.message}`);
    }
    if (!failure) return { response };

    const retryAfterMs = parseRetryAfter(response?.headers.get('retry-after'));
    const wait = retryAfterMs || INITIAL_BACKOFF_MS * 2 ** (attempt - 1);
    const [key, limit] =
      failure.kind === 'network'
        ? (['networkWaitMs', MAX_NETWORK_WAIT_MS] as const)
        : (['serviceWaitMs', MAX_SERVICE_WAIT_MS] as const);
    if (attempt >= MAX_ATTEMPTS || budget[key] + wait > limit) {
      if (retryAfterMs) failure.retryAfterMs = retryAfterMs;
      session.log.debug(`Giving up on ${url} after attempt ${attempt} (${failure.reason})`);
      return { response, failure };
    }
    budget[key] += wait;
    session.log.debug(`Retrying ${url} in ${wait}ms after attempt ${attempt} (${failure.reason})`);
    await new Promise((resolve) => setTimeout(resolve, wait));
  }
}
