import type { CitationRenderer, CSL } from 'citation-js-utils';
import { getCitationRenderers, parseBibTeX, parseCSLJSON } from 'citation-js-utils';
import { doi } from 'doi-utils';
import { isRecognizedDoi, type DoiOptions } from 'myst-transforms';
import type { Link } from 'myst-spec';
import type { GenericNode, GenericParent } from 'myst-common';
import { toText, RuleId, plural, fileError } from 'myst-common';
import { selectAll } from 'unist-util-select';
import { computeHash, tic } from 'myst-cli-utils';
import type { Cite } from 'myst-spec-ext';
import type { SingleCitationRenderer } from './types.js';
import type { VFile } from 'vfile';
import type { ISession } from '../session/types.js';
import { loadFromCache, writeToCache } from '../session/cache.js';
import type { BackoffBudget, FetchFailure } from '../utils/fetchWithBackoff.js';
import { createBackoffBudget, fetchWithBackoff } from '../utils/fetchWithBackoff.js';

const CSL_JSON_MIMETYPE = 'application/vnd.citationstyles.csl+json';
const BIBTEX_MIMETYPE = 'application/x-bibtex';

/** Called if a request is still failing for a temporary reason, e.g. rate limiting, after retries */
type OnFetchFailure = (failure: FetchFailure) => void;

// Keyed on the limiter, as that is shared between a session and its clones
const backoffBudgets = new WeakMap<ISession['doiLimiter'], BackoffBudget>();

async function fetchFromDoiOrg(
  session: ISession,
  url: string,
  accept?: string,
  onFailure?: OnFetchFailure,
) {
  let budget = backoffBudgets.get(session.doiLimiter);
  if (!budget) {
    budget = createBackoffBudget();
    backoffBudgets.set(session.doiLimiter, budget);
  }
  const options = accept ? { headers: { Accept: accept } } : undefined;
  const { response, failure } = await fetchWithBackoff(session, url, options, budget);
  if (failure) onFailure?.(failure);
  return response;
}

/**
 * Build a filename for the cache-file for the given DOI
 *
 * @param session: CLI session
 * @param normalizedDoi: normalized DOI of the form `prefix/suffix`
 */
function doiCSLJSONCacheFilename(normalizedDoi: string) {
  return `doi-${computeHash(normalizedDoi)}.csl.json`;
}

function doiResolvesCacheFilename(normalizedDoi: string) {
  return `doi-${computeHash(normalizedDoi)}.txt`;
}

/**
 * Resolve the given doi.org DOI URL into its BibTeX metadata
 *
 * @param session - CLI session
 * @param url - doi.org DOI URL
 * @param onFailure - called if the request is still failing for a temporary reason after retries
 */
export async function resolveDOIAsBibTeX(
  session: ISession,
  url: string,
  onFailure?: OnFetchFailure,
): Promise<CSL[] | undefined> {
  session.log.debug('Fetching DOI BibTeX from doi.org');
  const response = await fetchFromDoiOrg(session, url, BIBTEX_MIMETYPE, onFailure);
  if (!response || !response.ok) {
    session.log.debug(`doi.org fetch failed for ${url}`);
    return undefined;
  }
  const data = await response.text();
  return parseBibTeX(data);
}

/**
 * Resolve the given doi.org DOI URL into its CSL-JSON metadata
 *
 * @param session - CLI session
 * @param url - doi.org DOI URL
 * @param onFailure - called if the request is still failing for a temporary reason after retries
 */

export async function resolveDOIAsCSLJSON(
  session: ISession,
  url: string,
  onFailure?: OnFetchFailure,
): Promise<CSL[] | undefined> {
  session.log.debug('Fetching DOI CSL JSON from doi.org');
  const response = await fetchFromDoiOrg(session, url, CSL_JSON_MIMETYPE, onFailure);
  if (!response || !response.ok) {
    session.log.debug(`doi.org fetch failed for ${url}`);
    return undefined;
  }
  const data = await response.json();
  // Return parse result of _array_ of CSL items
  return parseCSLJSON([data as object]);
}

/**
 * Fetch CSL-JSON formatted metadata for the given doi.org DOI
 *
 * @param session - CLI session
 * @param doiString - DOI
 * @param onFailure - called if there is no data because of a temporary failure
 */
export async function resolveDoiOrg(
  session: ISession,
  doiString: string,
  onFailure?: OnFetchFailure,
): Promise<CSL[] | undefined> {
  const normalizedDoi = doi.normalize(doiString);
  const url = doi.buildUrl(doiString); // This must be based on the incoming string, not the normalizedDoi. (e.g. short DOIs)
  if (!doi.validate(doiString) || !normalizedDoi || !url) return undefined;
  const filename = doiCSLJSONCacheFilename(normalizedDoi);

  // Cache DOI resolution as CSL JSON (parsed)
  const cached = loadFromCache(session, filename);
  if (cached) {
    session.log.debug(`Loaded cached reference CSL-JSON for doi:${normalizedDoi}`);
    return JSON.parse(cached);
  }
  const toc = tic();

  let data: CSL[] | undefined;
  let failure: FetchFailure | undefined;
  const setFailure = (value: FetchFailure) => {
    failure = value;
  };
  try {
    data = await resolveDOIAsBibTeX(session, url, setFailure);
    if (data) {
      session.log.debug(toc(`Fetched reference BibTeX for doi:${normalizedDoi} in %s`));
    } else {
      session.log.debug(
        `BibTeX not available from doi.org for doi:${normalizedDoi}, trying CSL-JSON`,
      );
    }
  } catch (error) {
    session.log.debug(
      `BibTeX from doi.org was malformed for doi:${normalizedDoi}, trying CSL-JSON`,
    );
  }
  // A server error can be format-specific. Do not bypass Retry-After by switching formats.
  if (!data && (!failure || (failure.kind === 'server' && !failure.retryAfterMs))) {
    failure = undefined;
    try {
      data = await resolveDOIAsCSLJSON(session, url, setFailure);
      if (data) {
        session.log.debug(toc(`Fetched reference CSL-JSON for doi:${normalizedDoi} in %s`));
      } else {
        session.log.debug(`CSL-JSON not available from doi.org for doi:${normalizedDoi}`);
      }
    } catch (error) {
      session.log.debug(`CSL-JSON from doi.org was malformed for doi:${normalizedDoi}`);
    }
  }
  if (!data) {
    if (failure) onFailure?.(failure);
    return undefined;
  }
  session.log.debug(`Saving DOI CSL-JSON to cache ${filename}`);
  writeToCache(session, filename, JSON.stringify(data));
  return data as unknown as CSL[];
}

/**
 * Fetch DOI from doi.org to see if it resolves
 *
 * @param session - CLI session
 * @param doiString - DOI
 * @param onFailure - called if this is unknown because of a temporary failure
 */
export async function doiOrgResolves(
  session: ISession,
  doiString: string,
  onFailure?: OnFetchFailure,
): Promise<boolean> {
  const normalizedDoi = doi.normalize(doiString);
  const url = doi.buildUrl(doiString); // This must be based on the incoming string, not the normalizedDoi. (e.g. short DOIs)
  if (!doi.validate(doiString) || !normalizedDoi || !url) return false;
  const filename = doiResolvesCacheFilename(normalizedDoi);
  const cached = loadFromCache(session, filename);
  if (cached) {
    session.log.debug(`Loaded cached resolution result for doi:${normalizedDoi}`);
    return true;
  }
  const toc = tic();
  session.log.debug('Resolving doi existence from doi.org');
  const response = await fetchFromDoiOrg(session, url, undefined, onFailure);
  if (!response || !response.ok) {
    session.log.debug(`doi.org fetch failed for ${doiString}`);
    return false;
  }
  session.log.debug(toc(`Resolved doi existence for doi:${normalizedDoi} in %s`));
  session.log.debug(`Saving resolution result to cache ${filename}`);
  writeToCache(session, filename, 'ok');
  return true;
}

export async function getCitation(
  session: ISession,
  vfile: VFile,
  doiString: string,
  node?: GenericNode,
): Promise<SingleCitationRenderer | null> {
  if (!doi.validate(doiString)) return null;
  let failure: FetchFailure | undefined;
  const setFailure = (value: FetchFailure) => {
    failure = value;
  };
  const data = await resolveDoiOrg(session, doiString, setFailure);
  if (!data) {
    // After a temporary failure, another request would not tell us whether the DOI exists
    const resolves = !failure && (await doiOrgResolves(session, doiString, setFailure));
    const normalizedDoi = doi.normalize(doiString);
    let message: string;
    let note: string | undefined;
    if (failure) {
      const problem =
        failure.kind === 'rate-limit' ? 'Rate limited while looking up' : 'Could not look up';
      message = `${problem} doi:${normalizedDoi} from doi.org (${failure.reason})`;
      note =
        'The DOI may be valid; please build again later or add citation info to local BibTeX file';
    } else if (resolves) {
      message = `Citation data from doi.org was not available or malformed for doi:${normalizedDoi}`;
      note = `To resolve this error, visit ${doi.buildUrl(doiString)} and add citation info to local BibTeX file`;
    } else {
      message = `Could not find DOI "${doiString}" from doi.org as doi:${normalizedDoi}`;
      note = 'Please check the DOI and, if correct, add citation info to local BibTeX file';
    }
    fileError(vfile, message, {
      node,
      ruleId: RuleId.doiLinkValid,
      note,
      key: doiString,
    });
    return null;
  }
  try {
    const renderer = getCitationRenderers(data);
    const id = Object.keys(renderer)[0];
    const render = renderer[id];
    return { id, render, remote: true };
  } catch (error) {
    fileError(
      vfile,
      `Citation data from doi.org was malformed, please edit and add to your local references`,
      {
        node,
        ruleId: RuleId.doiLinkValid,
        note: `Citation data from ${doiString}:\n\n${JSON.stringify(data)}\n`,
        key: doiString,
      },
    );
    return null;
  }
}

/**
 * Find in-line DOIs and add them to the citation renderer
 */
export async function transformLinkedDOIs(
  session: ISession,
  vfile: VFile,
  mdast: GenericParent,
  doiRenderer: Record<string, SingleCitationRenderer>,
  path: string,
  doiOpts?: DoiOptions,
): Promise<CitationRenderer> {
  const toc = tic();
  const renderer: CitationRenderer = {};
  const linkedDois: Link[] = [];
  const citeDois: Cite[] = [];
  selectAll('link', mdast).forEach((node: GenericNode) => {
    const { url } = node as Link;
    if (!isRecognizedDoi(url, doiOpts)) return;
    linkedDois.push(node as Link);
  });
  selectAll('cite', mdast).forEach((node: GenericNode) => {
    const { label } = node as Cite;
    if (!isRecognizedDoi(label, doiOpts)) return;
    citeDois.push(node as Cite);
  });
  if (linkedDois.length === 0 && citeDois.length === 0) return renderer;
  const total = linkedDois.length + citeDois.length;
  session.log.debug(`Found ${plural('%s DOI(s)', total)} to auto link.`);
  const logData = { total, done: false };
  setTimeout(() => {
    if (!logData.done) {
      session.log.info(
        `⏳ Waiting to resolve up to ${plural('%s DOI(s)', logData.total)} from doi.org...`,
      );
    }
  }, 5000);
  let number = 0;
  // Currently doi.org is strictly rate limiting their requests, see `doiLimiter` in the session
  await Promise.all([
    ...linkedDois.map((node) =>
      session.doiLimiter(async () => {
        const normalized = doi.normalize(node.url)?.toLowerCase();
        if (!normalized) return false;
        let cite: SingleCitationRenderer | null = doiRenderer[normalized];
        if (!cite) {
          cite = await getCitation(session, vfile, node.url, node);
          if (cite) number += 1;
          else return false;
        }
        const label = cite.render.getLabel();
        if (cite.remote) {
          renderer[label] = cite.render;
        }
        doiRenderer[normalized] = cite;
        const citeNode = node as unknown as Cite;
        citeNode.type = 'cite';
        citeNode.kind = 'narrative';
        citeNode.label = label;
        citeNode.identifier = node.url;
        if (isRecognizedDoi(toText(citeNode.children), doiOpts)) {
          // If the link text is the DOI, update with a citation in a following pass
          citeNode.children = [];
        }
        return true;
      }),
    ),
    ...citeDois.map((node) =>
      session.doiLimiter(async () => {
        const normalized = doi.normalize(node.label)?.toLowerCase();
        if (!normalized) return false;
        let cite: SingleCitationRenderer | null = doiRenderer[normalized];
        if (!cite) {
          cite = await getCitation(session, vfile, node.label, node);
          if (cite) number += 1;
          else return false;
        }
        const label = cite.render.getLabel();
        if (cite.remote) {
          renderer[label] = cite.render;
        }
        doiRenderer[normalized] = cite;
        node.label = label;
        return true;
      }),
    ),
  ]);
  logData.done = true;
  if (number > 0) {
    session.log.info(
      toc(`🪄  Linked ${plural('%s DOI(s)', number)} from doi.org in %s for ${path}`),
    );
  }
  return renderer;
}
