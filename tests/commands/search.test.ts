/**
 * Search command tests, against the mock Bitbucket server: the code search
 * endpoint is no longer in the published spec, so the command calls it on the
 * shared axios instance and these tests check the request on the wire.
 */

import { afterAll, describe, it, expect } from 'bun:test';
import { SearchCodeCommand } from '../../src/commands/search/code.command.js';
import { createMockContextService } from '../setup.js';
import { APIError, ErrorCode } from '../../src/types/errors.js';
import {
  paginatedEnvelope,
  startCommandHarness,
  type MockBitbucketServer,
  type MockResponse,
} from '../helpers/mock-bitbucket.js';
import { getTableRows, getJsonPayload } from '../helpers/output-logs.js';

const mockResult = {
  type: 'code_search_result',
  content_match_count: 1,
  content_matches: [
    {
      lines: [
        { line: 2, segments: [] },
        {
          line: 3,
          segments: [
            { text: '  def ' },
            { text: 'foo', match: true },
            { text: '():' },
          ],
        },
      ],
    },
  ],
  path_matches: [{ text: 'src/foo.py' }],
  file: {
    type: 'commit_file',
    path: 'src/foo.py',
    commit: {
      type: 'commit',
      repository: { type: 'repository', full_name: 'acme/demo' },
    },
  },
};

const servers: MockBitbucketServer[] = [];

afterAll(async () => {
  await Promise.all(servers.map((server) => server.stop()));
});

const isSearchPath = (pathname: string): boolean =>
  /\/workspaces\/[^/]+\/search\/code$/.test(pathname);

async function startSearch(
  options: {
    results?: unknown[];
    error?: MockResponse;
    context?: Parameters<typeof createMockContextService>[0];
  } = {}
) {
  const results = options.results ?? [mockResult];
  const harness = await startCommandHarness([
    {
      matchPathname: isSearchPath,
      respond: ({ path, query }) => {
        if (options.error) {
          return options.error;
        }
        return {
          body: paginatedEnvelope(results, {
            page: Number.parseInt(query.get('page') ?? '1', 10),
            pagelen: Number.parseInt(query.get('pagelen') ?? '10', 10),
            baseUrl: harness.server.url,
            path,
          }),
        };
      },
    },
  ]);
  servers.push(harness.server);
  const command = new SearchCodeCommand(
    harness.axios(),
    createMockContextService(options.context ?? { defaultWorkspace: 'acme' }),
    harness.output
  );
  return { ...harness, command };
}

describe('SearchCodeCommand', () => {
  it('renders repository, path, line and matched text', async () => {
    const { command, output } = await startSearch();

    await command.execute({ query: ['foo'] }, { globalOptions: {} });

    expect(
      output.logs.some((log) => log.startsWith('table:REPOSITORY,PATH,LINE'))
    ).toBe(true);
    expect(getTableRows(output.logs)).toEqual([
      ['acme/demo', 'src/foo.py', '3', 'def foo():'],
    ]);
  });

  it('puts the query, pagination and fields on the wire', async () => {
    const { command, server } = await startSearch();

    await command.execute(
      { query: ['foo', 'lang:python'], limit: '5' },
      { globalOptions: {} }
    );

    const request = server.requests[0];
    expect(request?.method).toBe('GET');
    expect(request?.path).toEndWith('/workspaces/acme/search/code');
    expect(request?.query.get('search_query')).toBe('foo lang:python');
    expect(request?.query.get('page')).toBe('1');
    expect(request?.query.get('pagelen')).toBe('5');
    expect(request?.query.get('fields')).toBe('+values.file.commit.repository');
  });

  it('fetches later pages with --all', async () => {
    // More results than one maximum-size page holds.
    const results = Array.from({ length: 150 }, (_, index) => ({
      ...mockResult,
      file: { ...mockResult.file, path: `src/file-${index}.py` },
    }));
    const { command, output, server } = await startSearch({ results });

    await command.execute({ query: ['foo'], all: true }, { globalOptions: {} });

    const paths = getTableRows(output.logs).map((row) => row[1]);
    expect(paths).toHaveLength(150);
    expect(paths.at(-1)).toBe('src/file-149.py');
    const pages = server.requests.map((request) => request.query.get('page'));
    expect(pages[0]).toBe('1');
    expect(pages.length).toBeGreaterThan(1);
  });

  it('scopes the query to --repo', async () => {
    const { command, server } = await startSearch();

    await command.execute(
      { query: ['foo'] },
      { globalOptions: { repo: 'demo' } }
    );

    expect(server.requests[0]?.query.get('search_query')).toBe('foo repo:demo');
  });

  it('prefers --workspace, then the git remote workspace', async () => {
    const { command, server } = await startSearch({
      context: { workspace: 'git-ws', repoSlug: 'repo' },
    });

    await command.execute({ query: ['foo'] }, { globalOptions: {} });
    await command.execute(
      { query: ['foo'], workspace: 'explicit' },
      { globalOptions: {} }
    );

    expect(server.requests.map((request) => request.path)).toEqual([
      expect.stringMatching(/\/workspaces\/git-ws\/search\/code$/),
      expect.stringMatching(/\/workspaces\/explicit\/search\/code$/),
    ]);
  });

  it('emits the { workspace, query, count, results } envelope', async () => {
    const { command, output } = await startSearch();

    await command.execute(
      { query: ['foo'] },
      { globalOptions: { json: true } }
    );

    const payload = getJsonPayload(output.logs);
    expect(Object.keys(payload)).toEqual([
      'workspace',
      'query',
      'count',
      'hasMore',
      'limit',
      'results',
    ]);
    expect(payload.query).toBe('foo');
    expect(payload.count).toBe(1);
  });

  it('shows the empty state', async () => {
    const { command, output } = await startSearch({ results: [] });

    await command.execute({ query: ['nothing'] }, { globalOptions: {} });

    expect(output.logs).toContain(
      'info:No code matches for "nothing" in workspace acme'
    );
  });

  it('leaves LINE and MATCH empty for a path-only match', async () => {
    const { command, output } = await startSearch({
      results: [{ ...mockResult, content_matches: [] }],
    });

    await command.execute({ query: ['foo'] }, { globalOptions: {} });

    expect(getTableRows(output.logs)).toEqual([
      ['acme/demo', 'src/foo.py', '', ''],
    ]);
  });

  it('explains a 404 as code search being unavailable', async () => {
    const { command } = await startSearch({
      error: {
        status: 404,
        body: { type: 'error', error: { message: 'Not found' } },
      },
    });

    const error = await command
      .execute({ query: ['foo'] }, { globalOptions: {} })
      .catch((e: unknown) => e);

    expect(error).toBeInstanceOf(APIError);
    expect((error as APIError).code).toBe(ErrorCode.API_NOT_FOUND);
    expect((error as APIError).message).toContain(
      'Code search is not available for workspace acme.'
    );
    expect((error as APIError).message).toContain(
      'https://bitbucket.org/search'
    );
  });

  it('passes other API errors through', async () => {
    const { command } = await startSearch({
      error: {
        status: 400,
        body: { type: 'error', error: { message: 'Invalid search query' } },
      },
    });

    const error = await command
      .execute({ query: ['foo'] }, { globalOptions: {} })
      .catch((e: unknown) => e);

    expect(error).toBeInstanceOf(APIError);
    expect((error as APIError).statusCode).toBe(400);
    expect((error as APIError).message).toContain('Invalid search query');
    expect((error as APIError).message).not.toContain('Code search');
  });

  it('rejects a blank query', async () => {
    const { command, server } = await startSearch();

    await expect(
      command.execute({ query: ['  '] }, { globalOptions: {} })
    ).rejects.toThrow('A search query is required.');
    expect(server.requests).toHaveLength(0);
  });

  it('fails without a resolvable workspace', async () => {
    const { command } = await startSearch({ context: {} });

    await expect(
      command.execute({ query: ['foo'] }, { globalOptions: {} })
    ).rejects.toThrow('No workspace specified');
  });
});
