/**
 * Repo command tests
 */

import { afterAll, describe, it, expect } from 'bun:test';
import {
  ListReposCommand,
  type ListReposOptions,
} from '../../src/commands/repo/list.command.js';
import { ViewRepoCommand } from '../../src/commands/repo/view.command.js';
import { CreateRepoCommand } from '../../src/commands/repo/create.command.js';
import { DeleteRepoCommand } from '../../src/commands/repo/delete.command.js';
import { CloneCommand } from '../../src/commands/repo/clone.command.js';
import {
  createMockConfigService,
  createMockContextService,
  createMockOutputService,
  createMockGitService,
  mockRepository,
  createMockPromptService,
} from '../setup.js';
import { BBError, ErrorCode } from '../../src/types/errors.js';
import { RepositoriesApi } from '../../src/generated/api.js';
import type { BBConfig } from '../../src/types/config.js';
import { getJsonPayload, getTableRows } from '../helpers/output-logs.js';
import { fakeApi, extractPaginationParams } from '../helpers/fake-api.js';
import {
  makeRepo,
  repositoriesRoute,
  startCommandHarness,
  type MockBitbucketServer,
} from '../helpers/mock-bitbucket.js';

// Helper to create mock RepositoriesApi
function createMockRepositoriesApi(
  repos: (typeof mockRepository)[] = [mockRepository],
  options: {
    onListCall?: (request: unknown, axiosOptions?: unknown) => void;
    onCreateCall?: (request: unknown) => void;
  } = {}
): RepositoriesApi {
  return fakeApi<RepositoriesApi>({
    repositoriesWorkspaceGet: async (
      request: unknown,
      axiosOptions?: unknown
    ) => {
      options.onListCall?.(request, axiosOptions);

      const { page, pagelen } = extractPaginationParams(axiosOptions);
      const start = (page - 1) * pagelen;
      const end = start + pagelen;
      const values = repos.slice(start, end);

      return {
        data: {
          values,
          page,
          pagelen,
          size: repos.length,
          next:
            end < repos.length
              ? `https://api.bitbucket.org/2.0/repositories/workspace?page=${page + 1}`
              : undefined,
        },
      };
    },
    repositoriesWorkspaceRepoSlugGet: async ({
      repoSlug,
    }: {
      repoSlug: string;
      workspace: string;
    }) => ({
      data:
        repos.find(
          (r) => r.slug === repoSlug || r.full_name?.endsWith(`/${repoSlug}`)
        ) || mockRepository,
    }),
    repositoriesWorkspaceRepoSlugPost: async (request: unknown) => {
      options.onCreateCall?.(request);
      return {
        data: mockRepository,
      };
    },
    repositoriesWorkspaceRepoSlugDelete: async () => ({
      data: undefined,
    }),
  });
}

describe('ListReposCommand', () => {
  it('should list repositories with explicit workspace', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute({ workspace: 'workspace' }, { globalOptions: {} });

    expect(output.logs.some((log) => log.includes('table:'))).toBe(true);
  });

  it('should use default workspace from config', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      defaultWorkspace: 'workspace',
    });
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute({}, { globalOptions: {} });

    expect(output.logs.some((log) => log.includes('table:'))).toBe(true);
  });

  it('should fail when no workspace specified and no default', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );

    await expect(command.execute({}, { globalOptions: {} })).rejects.toThrow();
  });

  it('should respect limit option', async () => {
    const repos = [
      { ...mockRepository, slug: 'repo1', full_name: 'workspace/repo1' },
      { ...mockRepository, slug: 'repo2', full_name: 'workspace/repo2' },
      { ...mockRepository, slug: 'repo3', full_name: 'workspace/repo3' },
    ];
    const repositoriesApi = createMockRepositoriesApi(repos);
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { workspace: 'workspace', limit: '2' },
      { globalOptions: {} }
    );

    const rows = getTableRows(output.logs);
    expect(rows).toHaveLength(2);
  });

  it('should paginate when limit exceeds first page size', async () => {
    const repos = Array.from({ length: 55 }, (_, index) => ({
      ...mockRepository,
      slug: `repo-${index + 1}`,
      full_name: `workspace/repo-${index + 1}`,
      name: `repo-${index + 1}`,
    }));
    const requestedPages: number[] = [];
    const repositoriesApi = createMockRepositoriesApi(repos, {
      onListCall: (_request, axiosOptions) => {
        requestedPages.push(extractPaginationParams(axiosOptions).page);
      },
    });
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { workspace: 'workspace', limit: '55' },
      { globalOptions: {} }
    );

    const rows = getTableRows(output.logs);
    expect(rows).toHaveLength(55);
    expect(requestedPages).toEqual([1, 2]);
  });

  it('prints a "see more" hint when results are capped by the limit', async () => {
    const repos = Array.from({ length: 5 }, (_, index) => ({
      ...mockRepository,
      slug: `repo-${index + 1}`,
      full_name: `workspace/repo-${index + 1}`,
    }));
    const repositoriesApi = createMockRepositoriesApi(repos);
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { workspace: 'workspace', limit: '2' },
      { globalOptions: {} }
    );

    expect(
      output.logs.some(
        (log) =>
          log.startsWith('stderr:Showing 2 repositories') &&
          log.includes('--all')
      )
    ).toBe(true);
  });

  it('does not print the hint when all repositories are shown', async () => {
    const repos = [
      { ...mockRepository, slug: 'repo1', full_name: 'workspace/repo1' },
      { ...mockRepository, slug: 'repo2', full_name: 'workspace/repo2' },
    ];
    const repositoriesApi = createMockRepositoriesApi(repos);
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { workspace: 'workspace', limit: '25' },
      { globalOptions: {} }
    );

    expect(output.logs.some((log) => log.startsWith('stderr:Showing'))).toBe(
      false
    );
  });

  it('--all fetches every page and prints no hint', async () => {
    const repos = Array.from({ length: 120 }, (_, index) => ({
      ...mockRepository,
      slug: `repo-${index + 1}`,
      full_name: `workspace/repo-${index + 1}`,
    }));
    const requestedPages: number[] = [];
    const repositoriesApi = createMockRepositoriesApi(repos, {
      onListCall: (_request, axiosOptions) => {
        requestedPages.push(extractPaginationParams(axiosOptions).page);
      },
    });
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { workspace: 'workspace', all: true },
      { globalOptions: {} }
    );

    const rows = getTableRows(output.logs);
    expect(rows).toHaveLength(120);
    // 120 repos at the 50-item max page size => 3 pages.
    expect(requestedPages).toEqual([1, 2, 3]);
    expect(output.logs.some((log) => log.startsWith('stderr:Showing'))).toBe(
      false
    );
  });

  it('does not print the hint in JSON mode even when capped', async () => {
    const repos = Array.from({ length: 5 }, (_, index) => ({
      ...mockRepository,
      slug: `repo-${index + 1}`,
      full_name: `workspace/repo-${index + 1}`,
    }));
    const repositoriesApi = createMockRepositoriesApi(repos);
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { workspace: 'workspace', limit: '2' },
      { globalOptions: { json: true } }
    );

    expect(output.logs.some((log) => log.startsWith('stderr:Showing'))).toBe(
      false
    );
  });

  it('should show message when no repositories found', async () => {
    const repositoriesApi = createMockRepositoriesApi([]);
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute({ workspace: 'empty' }, { globalOptions: {} });

    expect(output.logs).toContain('info:No repositories found');
  });

  it('should list repos when json flag is set', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { workspace: 'workspace' },
      { globalOptions: { json: true } }
    );

    expect(output.logs.some((log) => log.startsWith('json:'))).toBe(true);
  });

  it('should pass long descriptions whole so the table can fit them', async () => {
    const longDescription = 'E'.repeat(80);
    const repositoriesApi = createMockRepositoriesApi([
      { ...mockRepository, description: longDescription },
    ]);
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ListReposCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute({ workspace: 'workspace' }, { globalOptions: {} });

    const rows = getTableRows(output.logs);
    expect(rows[0]?.[2]).toBe(longDescription);
  });
});

describe('ListReposCommand filters (mock Bitbucket)', () => {
  const servers: MockBitbucketServer[] = [];

  afterAll(async () => {
    await Promise.all(servers.map((server) => server.stop()));
  });

  async function runList(options: ListReposOptions) {
    const harness = await startCommandHarness([
      repositoriesRoute({ repos: [makeRepo(1)], baseUrl: '' }),
    ]);
    servers.push(harness.server);
    const command = new ListReposCommand(
      harness.api(RepositoriesApi),
      createMockContextService(),
      harness.output
    );
    await command.execute(
      { workspace: 'workspace', ...options },
      { globalOptions: {} }
    );
    return harness;
  }

  it('sends no filter params by default', async () => {
    const { server } = await runList({});

    const query = server.requests[0]!.query;
    expect(query.has('q')).toBe(false);
    expect(query.has('sort')).toBe(false);
    expect(query.has('role')).toBe(false);
  });

  it('sends --role, --sort and --query on the wire', async () => {
    const { server } = await runList({
      role: 'admin',
      sort: '-updated_on',
      query: 'project.key = "CORE"',
    });

    const query = server.requests[0]!.query;
    expect(query.get('role')).toBe('admin');
    expect(query.get('sort')).toBe('-updated_on');
    expect(query.get('q')).toBe('(project.key = "CORE")');
    expect(query.get('pagelen')).toBe('25');
  });

  it('turns --name into an escaped name filter ANDed with --query', async () => {
    const { server } = await runList({
      name: 'a"b\\c',
      query: 'is_private = true',
    });

    expect(server.requests[0]!.query.get('q')).toBe(
      'name ~ "a\\"b\\\\c" AND (is_private = true)'
    );
  });

  it('rejects an unknown --role before calling the API', async () => {
    const harness = await startCommandHarness([]);
    servers.push(harness.server);
    const command = new ListReposCommand(
      harness.api(RepositoriesApi),
      createMockContextService(),
      harness.output
    );

    const error = await command
      .execute({ workspace: 'workspace', role: 'admn' }, { globalOptions: {} })
      .catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(BBError);
    expect((error as BBError).code).toBe(ErrorCode.VALIDATION_INVALID);
    expect(harness.server.requests).toHaveLength(0);
  });

  it('says the filters matched nothing on an empty filtered result', async () => {
    const harness = await startCommandHarness([
      repositoriesRoute({ repos: [], baseUrl: '' }),
    ]);
    servers.push(harness.server);
    const command = new ListReposCommand(
      harness.api(RepositoriesApi),
      createMockContextService(),
      harness.output
    );

    await command.execute(
      { workspace: 'workspace', name: 'nope' },
      { globalOptions: {} }
    );

    expect(harness.output.logs).toContain(
      'info:No repositories match the filters'
    );
  });
});

describe('ViewRepoCommand', () => {
  it('should view repository with explicit workspace/repo', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ViewRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { repository: 'workspace/repo' },
      { globalOptions: {} }
    );

    expect(output.logs.some((log) => log.includes('workspace/repo'))).toBe(
      true
    );
  });

  it('should use context when no repository specified', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      workspace: 'workspace',
      repoSlug: 'repo',
    });
    const output = createMockOutputService();

    const command = new ViewRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute({}, { globalOptions: {} });

    expect(output.logs.some((log) => log.includes('workspace/repo'))).toBe(
      true
    );
  });

  it('should fail when no context available', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new ViewRepoCommand(
      repositoriesApi,
      contextService,
      output
    );

    await expect(command.execute({}, { globalOptions: {} })).rejects.toThrow();
  });

  it('should view repo when json flag is set', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      workspace: 'workspace',
      repoSlug: 'repo',
    });
    const output = createMockOutputService();

    const command = new ViewRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute({}, { globalOptions: { json: true } });

    expect(output.logs.some((log) => log.startsWith('json:'))).toBe(true);
  });

  it('should display repository details', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      workspace: 'workspace',
      repoSlug: 'repo',
    });
    const output = createMockOutputService();

    const command = new ViewRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute({}, { globalOptions: {} });

    expect(output.logs.some((log) => log.includes('workspace/repo'))).toBe(
      true
    );
  });
});

describe('CreateRepoCommand', () => {
  it('should create repository', async () => {
    let captured: Record<string, unknown> | undefined;
    const repositoriesApi = createMockRepositoriesApi([], {
      onCreateCall: (request) => {
        captured = request as Record<string, unknown>;
      },
    });
    const contextService = createMockContextService({
      defaultWorkspace: 'workspace',
    });
    const output = createMockOutputService();

    const command = new CreateRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute({ name: 'new-repo' }, { globalOptions: {} });

    expect(captured).toEqual({
      workspace: 'workspace',
      repoSlug: 'new-repo',
      body: {
        type: 'repository',
        scm: 'git',
        name: 'new-repo',
        is_private: true,
      },
    });
    expect(output.logs.some((log) => log.includes('success:'))).toBe(true);
  });

  it('should throw when name is missing', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      defaultWorkspace: 'workspace',
    });
    const output = createMockOutputService();

    const command = new CreateRepoCommand(
      repositoriesApi,
      contextService,
      output
    );

    try {
      await command.execute(
        { name: undefined as unknown as string },
        { globalOptions: {} }
      );
      expect(true).toBe(false);
    } catch (error) {
      expect(error).toBeInstanceOf(BBError);
      expect((error as BBError).code).toBe(ErrorCode.VALIDATION_REQUIRED);
    }
  });

  it('should throw when name is empty string', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      defaultWorkspace: 'workspace',
    });
    const output = createMockOutputService();

    const command = new CreateRepoCommand(
      repositoriesApi,
      contextService,
      output
    );

    try {
      await command.execute({ name: '' }, { globalOptions: {} });
      expect(true).toBe(false);
    } catch (error) {
      expect(error).toBeInstanceOf(BBError);
      expect((error as BBError).code).toBe(ErrorCode.VALIDATION_REQUIRED);
    }
  });

  it('should fail when no workspace available', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new CreateRepoCommand(
      repositoriesApi,
      contextService,
      output
    );

    await expect(
      command.execute({ name: 'new-repo' }, { globalOptions: {} })
    ).rejects.toThrow();
  });

  it('should use explicit workspace option', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService();
    const output = createMockOutputService();

    const command = new CreateRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { name: 'new-repo', workspace: 'explicit-workspace' },
      { globalOptions: {} }
    );

    expect(output.logs.some((log) => log.includes('success:'))).toBe(true);
  });

  it('should respect isPrivate option', async () => {
    let captured: Record<string, unknown> | undefined;
    const repositoriesApi = createMockRepositoriesApi([], {
      onCreateCall: (request) => {
        captured = request as Record<string, unknown>;
      },
    });
    const contextService = createMockContextService({
      defaultWorkspace: 'workspace',
    });
    const output = createMockOutputService();

    const command = new CreateRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { name: 'public-repo', public: true, description: 'A public repo' },
      { globalOptions: {} }
    );

    expect(captured).toEqual({
      workspace: 'workspace',
      repoSlug: 'public-repo',
      body: {
        type: 'repository',
        scm: 'git',
        name: 'public-repo',
        is_private: false,
        description: 'A public repo',
      },
    });
    expect(output.logs.some((log) => log.includes('success:'))).toBe(true);
  });

  it('should create repo when json flag is set', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      defaultWorkspace: 'workspace',
    });
    const output = createMockOutputService();

    const command = new CreateRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { name: 'new-repo' },
      { globalOptions: { json: true } }
    );

    expect(output.logs.some((log) => log.startsWith('json:'))).toBe(true);
  });
});

describe('DeleteRepoCommand', () => {
  it('should delete repository with yes flag', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      workspace: 'workspace',
      repoSlug: 'repo',
    });
    const output = createMockOutputService();

    const command = new DeleteRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { repository: 'workspace/repo', yes: true },
      { globalOptions: {} }
    );

    expect(output.logs.some((log) => log.includes('success:'))).toBe(true);
  });

  it('should fail without yes flag', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      workspace: 'workspace',
      repoSlug: 'repo',
    });
    const output = createMockOutputService();

    const command = new DeleteRepoCommand(
      repositoriesApi,
      contextService,
      output
    );

    await expect(
      command.run({ repository: 'workspace/repo' }, { globalOptions: {} })
    ).rejects.toThrow();

    expect(output.logs.some((log) => log.includes('--yes'))).toBe(true);
  });

  it('should parse workspace/repo format', async () => {
    const repositoriesApi = createMockRepositoriesApi();
    const contextService = createMockContextService({
      workspace: 'myworkspace',
      repoSlug: 'myrepo',
    });
    const output = createMockOutputService();

    const command = new DeleteRepoCommand(
      repositoriesApi,
      contextService,
      output
    );
    await command.execute(
      { repository: 'myworkspace/myrepo', yes: true },
      { globalOptions: {} }
    );

    expect(output.logs.some((log) => log.includes('success:'))).toBe(true);
  });
});

describe('DeleteRepoCommand confirmation prompt', () => {
  function buildDelete() {
    const deleted: unknown[] = [];
    const repositoriesApi = fakeApi<RepositoriesApi>({
      repositoriesWorkspaceRepoSlugDelete: async (request: unknown) => {
        deleted.push(request);
        return { data: undefined };
      },
    });
    const command = new DeleteRepoCommand(
      repositoriesApi,
      createMockContextService({ workspace: 'workspace', repoSlug: 'repo' }),
      createMockOutputService()
    );
    return { command, deleted };
  }

  it('asks with the target in the question and deletes when confirmed', async () => {
    const prompt = createMockPromptService([true]);
    const { command, deleted } = buildDelete();

    await command.run(
      { repository: 'workspace/repo' },
      { globalOptions: {}, prompt }
    );

    expect(prompt.calls).toEqual([
      'confirm:This will permanently delete workspace/repo. Continue?',
    ]);
    expect(deleted).toEqual([{ workspace: 'workspace', repoSlug: 'repo' }]);
  });

  it('deletes nothing when the user declines', async () => {
    const prompt = createMockPromptService([false]);
    const { command, deleted } = buildDelete();

    const error = await command
      .run({ repository: 'workspace/repo' }, { globalOptions: {}, prompt })
      .catch((e: unknown) => e);

    expect((error as BBError).code).toBe(ErrorCode.PROMPT_CANCELLED);
    expect(deleted).toEqual([]);
  });

  it('skips the prompt when --yes is passed', async () => {
    const prompt = createMockPromptService();
    const { command, deleted } = buildDelete();

    await command.run(
      { repository: 'workspace/repo', yes: true },
      { globalOptions: {}, prompt }
    );

    expect(prompt.calls).toEqual([]);
    expect(deleted).toHaveLength(1);
  });

  it('keeps the --yes error without a prompt', async () => {
    const { command, deleted } = buildDelete();

    await expect(
      command.run({ repository: 'workspace/repo' }, { globalOptions: {} })
    ).rejects.toThrow(
      'This will permanently delete workspace/repo.\nUse --yes to confirm.'
    );
    expect(deleted).toEqual([]);
  });
});

describe('CloneCommand', () => {
  function makeClone(
    options: {
      config?: BBConfig;
      defaultWorkspace?: string;
    } = {}
  ) {
    const clonedUrls: string[] = [];
    const gitService = createMockGitService();
    gitService.clone = async (url: string) => {
      clonedUrls.push(url);
    };
    const contextService = createMockContextService({
      defaultWorkspace: options.defaultWorkspace,
    });
    const output = createMockOutputService();
    const command = new CloneCommand(
      gitService,
      contextService,
      createMockConfigService(options.config),
      output
    );
    return { command, output, gitService, clonedUrls };
  }

  it('reports the clone as JSON with --json', async () => {
    const { command, output } = makeClone();
    await command.execute(
      { repository: 'workspace/repo' },
      { globalOptions: { json: true } }
    );

    expect(getJsonPayload(output.logs)).toEqual({
      success: true,
      repository: 'workspace/repo',
      path: 'repo',
      cloneUrl: 'git@bitbucket.org:workspace/repo.git',
    });
  });

  it('rejects a repository with more than two path segments', async () => {
    const { command, clonedUrls } = makeClone();

    await expect(
      command.execute({ repository: 'a/b/c' }, { globalOptions: {} })
    ).rejects.toThrow('Invalid repository format. Use workspace/repo');
    expect(clonedUrls).toHaveLength(0);
  });

  it('rejects a repository with an empty name', async () => {
    const { command } = makeClone();

    await expect(
      command.execute({ repository: 'workspace/' }, { globalOptions: {} })
    ).rejects.toThrow('Invalid repository format.');
  });

  it('should clone over SSH by default', async () => {
    const { command, output, clonedUrls } = makeClone();
    await command.execute(
      { repository: 'workspace/repo' },
      { globalOptions: {} }
    );

    expect(clonedUrls).toEqual(['git@bitbucket.org:workspace/repo.git']);
    expect(output.logs).toContain('success:Cloned workspace/repo into repo');
  });

  it('should clone over HTTPS with --protocol https', async () => {
    const { command, clonedUrls } = makeClone();
    await command.execute(
      { repository: 'workspace/repo', protocol: 'https' },
      { globalOptions: {} }
    );

    expect(clonedUrls).toEqual(['https://bitbucket.org/workspace/repo.git']);
  });

  it('should use the gitProtocol config key when --protocol is omitted', async () => {
    const { command, clonedUrls } = makeClone({
      config: { gitProtocol: 'https' },
    });
    await command.execute(
      { repository: 'workspace/repo' },
      { globalOptions: {} }
    );

    expect(clonedUrls).toEqual(['https://bitbucket.org/workspace/repo.git']);
  });

  it('should let --protocol override the gitProtocol config key', async () => {
    const { command, clonedUrls } = makeClone({
      config: { gitProtocol: 'https' },
    });
    await command.execute(
      { repository: 'workspace/repo', protocol: 'ssh' },
      { globalOptions: {} }
    );

    expect(clonedUrls).toEqual(['git@bitbucket.org:workspace/repo.git']);
  });

  it('should reject an unknown --protocol before cloning', async () => {
    const { command, clonedUrls } = makeClone();
    await expect(
      command.execute(
        { repository: 'workspace/repo', protocol: 'git' },
        { globalOptions: {} }
      )
    ).rejects.toThrow('--protocol must be one of: ssh, https');
    expect(clonedUrls).toEqual([]);
  });

  it('should clone a full URL as given', async () => {
    const { command, clonedUrls } = makeClone();
    await command.execute(
      {
        repository: 'https://bitbucket.org/workspace/repo.git',
        protocol: 'ssh',
      },
      { globalOptions: {} }
    );

    expect(clonedUrls).toEqual(['https://bitbucket.org/workspace/repo.git']);
  });

  it('should support custom destination', async () => {
    const { command, output } = makeClone();
    await command.execute(
      { repository: 'workspace/repo', directory: '/tmp/my-clone' },
      { globalOptions: {} }
    );

    expect(output.logs.some((log) => log.includes('/tmp/my-clone'))).toBe(true);
  });

  it('should use default workspace when only repo name provided', async () => {
    const { command, clonedUrls } = makeClone({
      defaultWorkspace: 'myworkspace',
    });
    await command.execute({ repository: 'myrepo' }, { globalOptions: {} });

    expect(clonedUrls).toEqual(['git@bitbucket.org:myworkspace/myrepo.git']);
  });

  it('should fail when no workspace available for single repo name', async () => {
    const { command } = makeClone();

    await expect(
      command.execute({ repository: 'myrepo' }, { globalOptions: {} })
    ).rejects.toThrow();
  });

  it('should not run a spinner over git progress output', async () => {
    const { command, output } = makeClone();
    await command.execute(
      { repository: 'workspace/repo' },
      { globalOptions: {} }
    );

    expect(output.logs.some((log) => log.startsWith('spinner-start:'))).toBe(
      false
    );
  });

  it('should propagate git clone failures', async () => {
    const { command, gitService } = makeClone();
    gitService.clone = async () => {
      throw new Error('clone failed');
    };

    await expect(
      command.execute({ repository: 'workspace/repo' }, { globalOptions: {} })
    ).rejects.toThrow('clone failed');
  });
});
