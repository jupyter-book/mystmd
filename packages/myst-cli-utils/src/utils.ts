import type { Command } from 'commander';
import prettyHrtime from 'pretty-hrtime';
import { chalkLogger, LogLevel } from './logger.js';
import type { ISession, Logger } from './types.js';

type SessionOpts = {
  debug?: boolean;
};

function getLogLevel(level: LogLevel | boolean | string = LogLevel.info): LogLevel {
  if (typeof level === 'number') return level;
  const useLevel: LogLevel = level ? LogLevel.debug : LogLevel.info;
  return useLevel;
}

export function clirun<S extends ISession>(
  func: ((session: S, ...args: any[]) => Promise<void>) | ((session: S, ...args: any[]) => void),
  cli: {
    program: Command;
    getSession: (logger: Logger, opts?: SessionOpts) => S;
  },
  runOptions?: {
    /**
     * Wait for all promises to finish, even if the main command is complete.
     *
     * For example, when starting a watch process.
     * For build commands, this should be `false`, the default, to ensure a speedy exit from the CLI.
     */
    keepAlive?: boolean | ((...args: any[]) => boolean);
  },
) {
  return async (...args: any[]) => {
    const opts = cli.program.opts() as SessionOpts;
    const logger = chalkLogger(getLogLevel(opts?.debug));
    const session = cli.getSession(logger, opts);
    try {
      await func(session, ...args);
    } catch (error) {
      if (opts.debug) {
        logger.debug(`\n\n${(error as Error)?.stack}\n\n`);
      }
      logger.error((error as Error).message);
      process.exit(1);
    }
    if (typeof runOptions?.keepAlive === 'function') {
      if (!runOptions.keepAlive(...args)) process.exit(0);
    } else if (!runOptions?.keepAlive) {
      process.exit(0);
    }
  };
}

export function tic() {
  let start = process.hrtime();
  let elapsed: [number, number] = [0, 0];
  let paused = false;
  const add = (a: [number, number], b: [number, number]): [number, number] => {
    const sec = a[0] + b[0];
    const ns = a[1] + b[1];
    return [sec + Math.floor(ns / 1e9), ns % 1e9];
  };
  function toc(f = '') {
    const total = paused ? elapsed : add(elapsed, process.hrtime(start));
    const time = prettyHrtime(total);
    elapsed = [0, 0];
    start = process.hrtime();
    paused = false;
    return f ? f.replace('%s', time) : time;
  }
  toc.pause = () => {
    if (!paused) {
      elapsed = add(elapsed, process.hrtime(start));
      paused = true;
    }
  };
  toc.resume = () => {
    if (paused) {
      start = process.hrtime();
      paused = false;
    }
  };
  return toc;
}
