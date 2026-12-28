import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { ISession } from '../session/types.js';
import { init } from './init.js';
import * as ghActions from './gh-actions/index.js';
import * as readthedocs from './readthedocs/index.js';
import * as config from '../config.js';
import * as project from '../project/load.js';

vi.mock('./gh-actions/index.js', () => ({
  githubPagesAction: vi.fn().mockResolvedValue(undefined),
  githubCurvenoteAction: vi.fn().mockResolvedValue(undefined),
}));
vi.mock('./readthedocs/index.js', () => ({
  readTheDocsAction: vi.fn().mockResolvedValue(undefined),
}));
vi.mock('../config.js', () => ({
  loadConfig: vi.fn().mockResolvedValue(undefined),
  writeConfigs: vi.fn().mockResolvedValue(undefined),
  defaultConfigFile: vi.fn().mockReturnValue('myst.yml'),
}));
vi.mock('../project/load.js', () => ({
  loadProjectFromDisk: vi.fn().mockResolvedValue(undefined),
}));
vi.mock('../utils/git.js', () => ({
  checkFolderIsGit: vi.fn().mockResolvedValue(false),
  checkIgnore: vi.fn().mockResolvedValue(false),
}));
vi.mock('../utils/github.js', () => ({
  getGithubUrl: vi.fn().mockResolvedValue(undefined),
}));
vi.mock('../store/selectors.js', () => ({
  selectLocalRawConfig: vi.fn().mockReturnValue(undefined),
  selectLocalProjectConfig: vi.fn().mockReturnValue(undefined),
  selectLocalSiteConfig: vi.fn().mockReturnValue(undefined),
  selectLocalConfigFile: vi.fn().mockReturnValue(undefined),
}));

function makeSession(): ISession {
  return {
    log: {
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
      debug: vi.fn(),
    },
    store: {
      getState: vi.fn().mockReturnValue({}),
    },
  } as unknown as ISession;
}

describe('init flag combinations', () => {
  let tmpDir: string;
  let origCwd: string;

  beforeEach(() => {
    vi.clearAllMocks();
    origCwd = process.cwd();
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'myst-init-'));
    process.chdir(tmpDir);
  });

  afterEach(() => {
    process.chdir(origCwd);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  test('standalone --gh-pages runs action without creating myst.yml', async () => {
    const session = makeSession();
    await init(session, { ghPages: true });
    expect(ghActions.githubPagesAction).toHaveBeenCalledTimes(1);
    expect(fs.existsSync(path.join(tmpDir, 'myst.yml'))).toBe(false);
    expect(config.loadConfig).not.toHaveBeenCalled();
  });

  test('--gh-pages --site --project creates myst.yml and runs gh-pages action', async () => {
    const session = makeSession();
    await init(session, { ghPages: true, site: true, project: true });
    const configPath = path.join(tmpDir, 'myst.yml');
    expect(fs.existsSync(configPath)).toBe(true);
    const content = fs.readFileSync(configPath, 'utf-8');
    expect(content).toContain('project:');
    expect(content).toContain('site:');
    expect(ghActions.githubPagesAction).toHaveBeenCalledTimes(1);
  });

  test('--gh-pages --readthedocs runs both actions', async () => {
    const session = makeSession();
    await init(session, { ghPages: true, readthedocs: true });
    expect(ghActions.githubPagesAction).toHaveBeenCalledTimes(1);
    expect(readthedocs.readTheDocsAction).toHaveBeenCalledTimes(1);
    expect(fs.existsSync(path.join(tmpDir, 'myst.yml'))).toBe(false);
  });

  test('--gh-pages --project --write-toc initializes config, writes TOC, and runs action', async () => {
    const session = makeSession();
    await init(session, { ghPages: true, project: true, writeTOC: true });
    expect(fs.existsSync(path.join(tmpDir, 'myst.yml'))).toBe(true);
    expect(project.loadProjectFromDisk).toHaveBeenCalledWith(session, '.', { writeTOC: true });
    expect(ghActions.githubPagesAction).toHaveBeenCalledTimes(1);
  });
});
