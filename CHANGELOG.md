# Changelog

## 2.6.3

### Patch Changes

- [#470](https://github.com/0pilatos0/bitbucket-cli/pull/470) [`3a4db86`](https://github.com/0pilatos0/bitbucket-cli/commit/3a4db86bddad724ba3f65730d0d61e1ea4add879) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the bundled Bitbucket Cloud API spec, which adds the endpoint for resuming a pipeline step and the `closed_on` field on pull requests.

## 2.6.2

### Patch Changes

- [#465](https://github.com/0pilatos0/bitbucket-cli/pull/465) [`b22ba82`](https://github.com/0pilatos0/bitbucket-cli/commit/b22ba82b8b205b285b39b9e3cbb177f04923636c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the bundled Bitbucket Cloud API spec, which drops the deprecated code search endpoints. `bb search code` now calls the workspace code search endpoint directly, so it keeps working for as long as Bitbucket still serves it.

- [#464](https://github.com/0pilatos0/bitbucket-cli/pull/464) [`36595b5`](https://github.com/0pilatos0/bitbucket-cli/commit/36595b5ed4a53118af4217c744f095bf6e13d13a) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Update Axios to 1.22 and Commander to 15.1.

## 2.6.1

### Patch Changes

- [#461](https://github.com/0pilatos0/bitbucket-cli/pull/461) [`d795770`](https://github.com/0pilatos0/bitbucket-cli/commit/d7957709f99e7a6954ffdaacb47306da7e52fa74) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the bundled Bitbucket Cloud API spec, which adds the repository `enforced_signed_commits` field to the generated client.

- [#459](https://github.com/0pilatos0/bitbucket-cli/pull/459) [`56f4c37`](https://github.com/0pilatos0/bitbucket-cli/commit/56f4c3717b2d0c9b98596b783ecc935d06530102) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Update Axios and its redirect dependency to fix credential handling vulnerabilities.

## 2.6.0

### Minor Changes

- [#454](https://github.com/0pilatos0/bitbucket-cli/pull/454) [`526539b`](https://github.com/0pilatos0/bitbucket-cli/commit/526539be3d9ba62ddc7397de708a719db2daf98d) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb merge-queue view`, `bb merge-queue prs` and `bb merge-queue remove` to inspect a merge queue, list the pull requests waiting in it, and take a pull request out of it.

- [#447](https://github.com/0pilatos0/bitbucket-cli/pull/447) [`aeb125b`](https://github.com/0pilatos0/bitbucket-cli/commit/aeb125b3a4168e851a6b15dc66129fc70c1b8e6b) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb merge-queue list` to list a repository's merge queues with their state.

- [#453](https://github.com/0pilatos0/bitbucket-cli/pull/453) [`8f0f90b`](https://github.com/0pilatos0/bitbucket-cli/commit/8f0f90bb875156bc3b5af495c504e4b17538869c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb repo list` can now filter and sort repositories with `--name`, `--query` (BBQL), `--sort` and `--role`.

### Patch Changes

- [#446](https://github.com/0pilatos0/bitbucket-cli/pull/446) [`d5fb035`](https://github.com/0pilatos0/bitbucket-cli/commit/d5fb035992056b925ad6f602dc1f5dd83cfc6438) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Standalone release binaries now embed Bun 1.4.3.

- [#456](https://github.com/0pilatos0/bitbucket-cli/pull/456) [`09390c0`](https://github.com/0pilatos0/bitbucket-cli/commit/09390c07ebfee874d690b3db83ba6b3c86781e89) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb pr list --state` now applies when combined with `--mine`, `--reviewer`, `--author`, `--source`, `--destination` or `--query`; `bb pr status` and commands that find the PR for the current branch no longer pick up merged or declined pull requests.

- [#452](https://github.com/0pilatos0/bitbucket-cli/pull/452) [`8dfd4bf`](https://github.com/0pilatos0/bitbucket-cli/commit/8dfd4bf4b1cf57a4126dd5934297d64cb7dfbbf3) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the bundled Bitbucket Cloud API spec, which adds the workspace code search endpoint and the workspace `enforced_signed_commits` field to the generated client.

- [#444](https://github.com/0pilatos0/bitbucket-cli/pull/444) [`4d5ec14`](https://github.com/0pilatos0/bitbucket-cli/commit/4d5ec143464aad25bddc48be976511d6e39a71d0) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the bundled Bitbucket Cloud API spec, which adds the merge queue endpoints to the generated client.

## 2.5.0

### Minor Changes

- [#440](https://github.com/0pilatos0/bitbucket-cli/pull/440) [`7c2b63c`](https://github.com/0pilatos0/bitbucket-cli/commit/7c2b63c6246b3f28b442e3dd9c06319129b2f20c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add repeatable `bb api --form` fields for multipart file uploads to downloads, source and snippet endpoints.

## 2.4.1

### Patch Changes

- [#437](https://github.com/0pilatos0/bitbucket-cli/pull/437) [`a448dfe`](https://github.com/0pilatos0/bitbucket-cli/commit/a448dfec3f70235822feb7e1815437bd9ec767f6) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Bump `chalk` to 6.0.1.

## 2.4.0

### Minor Changes

- [#424](https://github.com/0pilatos0/bitbucket-cli/pull/424) [`361b0c9`](https://github.com/0pilatos0/bitbucket-cli/commit/361b0c94bd3ca3510caeb09e723729225e7b4814) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Make `bb` easier for scripts and AI agents to discover. `bb help --json` (and `bb help <command> --json`) prints the command tree with arguments, flags, choices, defaults and examples. `bb context` shows the workspace, repository, remote and branch `bb` would use, and where each came from, without a network call. `bb agent-instructions` prints the agent instructions that ship with the installed version, the same text the AI agents guide shows. A user alias named `context` or `agent-instructions` is now shadowed by the new command.

- [#410](https://github.com/0pilatos0/bitbucket-cli/pull/410) [`4f95e62`](https://github.com/0pilatos0/bitbucket-cli/commit/4f95e623cb853c83df457334c55b94fd65a17384) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb doctor`, which checks the Bun runtime, config file, network access, authentication, token scopes and git remote detection, prints a pass/warn/fail row for each (`--json` supported), and exits 1 when a check fails.

  `bb auth status` now exits 1 when you are not logged in, matching `gh auth status` and its existing exit 1 for invalid credentials. Its output is unchanged. Scripts that ran it only to print status should append `|| true`.

- [#419](https://github.com/0pilatos0/bitbucket-cli/pull/419) [`7dc7c8c`](https://github.com/0pilatos0/bitbucket-cli/commit/7dc7c8ce15f85b62e1e683f6935c8d260181dcd4) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Make failures machine-readable for scripts and agents.

  - Argument-parsing errors (unknown option or subcommand, missing or extra arguments, a command group run without a subcommand) now come back as a JSON envelope on stderr whenever `--json` or `--jq` is on the command line, with `context.parseError`, `context.commandPath` and a `hint`. `--jq` without `--json` also reports its error as JSON.
  - A destructive command run without `--yes` where it can't ask now fails with the new code `5005 CONFIRMATION_REQUIRED` (previously `5001`), and `context.retry` holds the exact command to rerun with `--yes`.
  - Paginated list envelopes now include `hasMore` and `limit` (`null` under `--all`), so you can tell when `--limit` cut the results short.
  - Opt-in `BB_DETAILED_EXIT_CODES=1` exits `2` for usage errors, `3` for not found, `4` for authentication and `5` for confirmation required. Without it every failure still exits `1`.

- [#422](https://github.com/0pilatos0/bitbucket-cli/pull/422) [`2093588`](https://github.com/0pilatos0/bitbucket-cli/commit/209358848e3b4e9eee1a7d0030eeec860fce4360) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Safer non-interactive runs. `bb auth login` without a terminal and without an API token now fails fast with error 1001 instead of opening a browser and waiting five minutes. `bb browse` and `bb pr diff --web` print the URL instead of opening a browser when stdout is not a terminal. Every write command and `bb api` accept `--dry-run`, which prints the write request (method, URL, body) and exits 0 without sending it. Under `--json`, info lines go to stderr so stdout stays valid JSON.

- [#405](https://github.com/0pilatos0/bitbucket-cli/pull/405) [`577c166`](https://github.com/0pilatos0/bitbucket-cli/commit/577c166ccb1cf37537025b19aa365b8b79b70f2e) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `-F/--body-file <file>` to `bb pr create`, `bb pr comments add` and `bb pr comments reply`, and let `bb pr edit --body-file` read stdin. Pass a file path, or `-` to read stdin, so multi-line markdown with backticks, quotes or `$` reaches Bitbucket as written without shell escaping. On the comment commands the `<message>` argument becomes optional when `--body-file` is given. Passing both inline text and `--body-file` is rejected on the new flags; `bb pr edit` keeps letting the file override `--body`. `bb pr create -F -` needs `--title`, since stdin can't also answer the title prompt. `bb pr comments add/reply` now reject blank comment text locally instead of sending it to Bitbucket.

- [#412](https://github.com/0pilatos0/bitbucket-cli/pull/412) [`5c5ca8d`](https://github.com/0pilatos0/bitbucket-cli/commit/5c5ca8d25b6852c97a5ef872ef70ca08b954ec7f) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb pr view`, `activity`, `checks`, `merge`, `approve`, `decline`, `ready` and `comments list` no longer need a PR ID: leave it out to act on the open pull request for your current git branch, as `bb pr diff` and `bb pr edit` already did. The lookup now filters on the server in one request instead of paging through every open PR, ignores pull requests opened from other repositories (forks) with the same branch name, and stops with an error when several pull requests still match instead of picking one.

- [#408](https://github.com/0pilatos0/bitbucket-cli/pull/408) [`90d001b`](https://github.com/0pilatos0/bitbucket-cli/commit/90d001b1791d24e0e8a715a753d7739e972424b2) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add gh-style pull request workflow commands. `bb pr list` gains `--author`, `--reviewer` (both take the same user forms as `bb pr create --reviewer`, including `@me`), `--source`, `--destination` and a raw `--query`, all filtered server-side; `--mine` stays as shorthand for `--reviewer @me`. New `bb pr status` shows the PR for the current branch, your open PRs and PRs awaiting your review. New `bb pr unapprove [id]` and `bb pr request-changes [id] [--undo]` complete the review actions (without an ID they use the open PR for the current branch).

  `bb pr list --mine` now fails with an error if your account UUID can't be read from `GET /user`, instead of warning and listing every PR unfiltered.

- [#425](https://github.com/0pilatos0/bitbucket-cli/pull/425) [`6bd2a81`](https://github.com/0pilatos0/bitbucket-cli/commit/6bd2a81f52ea09d362c3998f613fae317e2cabc9) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Follow CI from the terminal. `bb pipeline watch [id]` waits for a run to finish and exits non-zero unless it passes, `bb pipeline logs --follow` streams step logs as they are written, and `bb pr checks --watch` waits until no check is running and exits non-zero if one failed or stopped. `bb pipeline view` and `bb pipeline logs` now default to the newest run on the current branch when no id is given. `bb pr checks` reads every page of statuses instead of only the first. A failed watch reports the new error code `10001` (`CI_FAILED`).

### Patch Changes

- [#406](https://github.com/0pilatos0/bitbucket-cli/pull/406) [`2c6a7a9`](https://github.com/0pilatos0/bitbucket-cli/commit/2c6a7a907313ec3467ed3319f59caa7304bc90d6) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Stop cutting piped output off at 64 KB. Large `--json` and table output now reaches `| jq`, `| wc` and other pipes in full instead of ending mid-document with exit code 0. Shell completion code now loads only when completion runs, which also makes every other command start faster.

- [#414](https://github.com/0pilatos0/bitbucket-cli/pull/414) [`44bd487`](https://github.com/0pilatos0/bitbucket-cli/commit/44bd48792533f7cb42469d930afbc0dffe1fa622) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Polish help and argument parsing. Subcommand help now lists the global flags (`-w`, `-r`, `--json`, `--jq`, `--no-input`, ...) under "Global Options". Enum option values ignore case, so `bb pr list -s open` works. Text-mode parse errors from the argument parser use the same `✗` prefix as every other error, alias errors no longer print a doubled `Error:`, and a bad positional ID names the argument (`<id> must be a positive integer`) instead of a `--id` flag that doesn't exist. Running a command group without a subcommand (`bb status`) prints its help and exits 0 (with `--json` it still reports a `missingSubcommand` error).

- [#416](https://github.com/0pilatos0/bitbucket-cli/pull/416) [`70e452c`](https://github.com/0pilatos0/bitbucket-cli/commit/70e452cdf05fc3803277bd327bd0a3afb70aa8a4) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Enforce code conventions with oxlint, check changesets on pull requests, and
  install the pre-commit hook on `bun install`. No change to CLI behavior.

- [#426](https://github.com/0pilatos0/bitbucket-cli/pull/426) [`18488bd`](https://github.com/0pilatos0/bitbucket-cli/commit/18488bda1d8424def786151ce3be0c06028afd85) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Contributor tooling: `bun run new:command <group> <verb>` scaffolds a new command (code, test, DI wiring, Commander registration and docs stubs), with the full checklist in `src/commands/AGENTS.md`. No change to the published CLI.

- [#403](https://github.com/0pilatos0/bitbucket-cli/pull/403) [`8e58f46`](https://github.com/0pilatos0/bitbucket-cli/commit/8e58f46baa32a9c8e884b4c075b5b4e3a04a9856) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb pr create` without `--destination` now targets the repository's main branch (for example `master` or `develop`) instead of always `main`. The text output shows the destination branch.

- [#409](https://github.com/0pilatos0/bitbucket-cli/pull/409) [`abd8e7e`](https://github.com/0pilatos0/bitbucket-cli/commit/abd8e7e1cb41049e6fc1a48449601d26a2e565b9) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Detect the repository from more git remote shapes: dotted repository names, `ssh://` URLs, trailing slashes, SSH host aliases from `~/.ssh/config`, and Bitbucket remotes not named `origin`. When several remotes point to different Bitbucket repositories, the CLI now prefers `upstream` and otherwise asks for `--workspace`/`--repo`. Passwords embedded in a reported remote URL are masked.

- [#407](https://github.com/0pilatos0/bitbucket-cli/pull/407) [`b9168cd`](https://github.com/0pilatos0/bitbucket-cli/commit/b9168cdb225e6b2912c421e4657ac2ae3666b3dd) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Type-check tests and build scripts in `bun run lint`, and fix the drift it surfaced.

- [#423](https://github.com/0pilatos0/bitbucket-cli/pull/423) [`2e0c818`](https://github.com/0pilatos0/bitbucket-cli/commit/2e0c8184f19acbb1e47f8ec40a80486dd562f0f0) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Type-check dependency injection wiring: service tokens now carry the type they resolve to, so a swapped or missing constructor dependency or a mistyped command option fails the build instead of surfacing at runtime. No change to CLI behavior.

## 2.3.0

### Minor Changes

- [#413](https://github.com/0pilatos0/bitbucket-cli/pull/413) [`9e8b65a`](https://github.com/0pilatos0/bitbucket-cli/commit/9e8b65a4002224261d2f1d675a0972588c22d827) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb repo clone` takes `--protocol ssh|https` and a `gitProtocol` config key, so you can clone without SSH keys. Clone and fetch now show git's progress (on stderr) and are no longer killed after 60 seconds. `bb pr checkout` fetches from whichever remote points at the repository, checks out fork pull requests as `pr-<id>`, fast-forwards an existing local branch instead of leaving it stale, and reports git errors such as a dirty working tree instead of hiding them.

- [#430](https://github.com/0pilatos0/bitbucket-cli/pull/430) [`4f6d044`](https://github.com/0pilatos0/bitbucket-cli/commit/4f6d044b082a53672b9ceea2a3e81458c74d70ce) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `install.sh` and `install.ps1` install scripts that pick the right standalone binary for your platform and verify it against `SHA256SUMS`. Releases now also ship compressed archives (`.tar.gz`, `.zip` on Windows) next to the raw binaries, plus a generated Homebrew formula and Scoop manifest.

- [#415](https://github.com/0pilatos0/bitbucket-cli/pull/415) [`8150dee`](https://github.com/0pilatos0/bitbucket-cli/commit/8150dee4359f12dc53b22052d0c07c8acde0daa2) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Leaner JSON for scripts and agents. `--json` output is now compact (one line) when stdout is piped or redirected, and stays pretty-printed in a terminal. New `--raw-output` prints `--jq` string results without quotes, like `jq -r`. New opt-in `--lean` trims every Bitbucket `links` map down to the web URL (`links.html`), which removes most of the bytes from list output. `bb auth status --json` now reports `method: "api_token"` for API-token credentials, matching `bb auth login --json` (it previously reported the internal config value `"basic"`).

- [#429](https://github.com/0pilatos0/bitbucket-cli/pull/429) [`5c463f2`](https://github.com/0pilatos0/bitbucket-cli/commit/5c463f22be956ae2f4917e0f2699dff03421cb6c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add named accounts and optional OS keychain storage. `bb auth login --account <name>` saves another account, `bb auth switch` changes the active one, and `--account` or `BB_ACCOUNT` picks one for a single command. `bb config set credentialStorage keychain` moves tokens into the macOS Keychain, Windows Credential Manager or libsecret. Existing configs keep working as the `default` account and move to the new layout on the next credential write.

- [#431](https://github.com/0pilatos0/bitbucket-cli/pull/431) [`a32fcb0`](https://github.com/0pilatos0/bitbucket-cli/commit/a32fcb0f335fc14d612feacfde5d4618d9dc8d92) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb pr create --reviewer` and `bb pr reviewers add/remove` now accept a nickname, display name, email (workspace admins) or `@me` besides an account ID or `{uuid}`. Names are matched against the workspace members; an ambiguous name fails and lists the candidates' account IDs.

- [#428](https://github.com/0pilatos0/bitbucket-cli/pull/428) [`4cd6b41`](https://github.com/0pilatos0/bitbucket-cli/commit/4cd6b4133a9dc8101e068d9d5733e32981993c96) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Tables now fit the terminal: widths are measured on screen (colors and wide characters align), long titles and descriptions shrink to the window instead of being cut at a fixed length, and `--no-truncate` still prints everything. Piped tables print tab-separated rows without a header and with ISO 8601 dates, like `gh`, and list hints such as "Showing N results" move to stderr. List date columns show relative times on a terminal, and `bb pr list` gains an UPDATED column. `bb pr diff`, `bb pr view` and `bb pipeline logs` open in a pager on a terminal (`BB_PAGER`, then `PAGER`, default `less -FRX`; set `BB_PAGER=` to turn it off).

- [#420](https://github.com/0pilatos0/bitbucket-cli/pull/420) [`e6eefb1`](https://github.com/0pilatos0/bitbucket-cli/commit/e6eefb13cec99716bf1779c55fdd4fbb0e83deb6) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb completion <bash|zsh|fish|powershell>`, which prints the completion script to stdout, including new PowerShell completion with help-text tooltips. `!` shell aliases now run in PowerShell on Windows when `sh` isn't on PATH, with the arguments in `$args`.

### Patch Changes

- [#411](https://github.com/0pilatos0/bitbucket-cli/pull/411) [`1df3a1a`](https://github.com/0pilatos0/bitbucket-cli/commit/1df3a1a961e58229b82cfe7d1806453a49390a5a) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Docs site: `llms.txt` now indexes every page, each page is also served as Markdown (add `.md` to its path), and topic sets cover pull requests, pipelines and scripting. The installation page gains update and uninstall steps, and the JSON, scripting, CI/CD and troubleshooting pages now say HTTP debug traces go to stderr.

- [#427](https://github.com/0pilatos0/bitbucket-cli/pull/427) [`dafe7b5`](https://github.com/0pilatos0/bitbucket-cli/commit/dafe7b530cf47beb3ac6f0ab22525a27703f4151) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add a `bun run check` contributor command and consolidate contributor and coding-agent guidance in AGENTS.md.

- [#362](https://github.com/0pilatos0/bitbucket-cli/pull/362) [`dce4d8c`](https://github.com/0pilatos0/bitbucket-cli/commit/dce4d8cb2895229cff98e684003c6e4e2aa58947) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Correct API token login prompts, help, errors, and examples to use the Atlassian account email while retaining existing credential option and config names.

- [#401](https://github.com/0pilatos0/bitbucket-cli/pull/401) [`d09a79a`](https://github.com/0pilatos0/bitbucket-cli/commit/d09a79add997edf40eb1e2c8a765e651a6bc7f7c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Report auth and config failures with their real error code instead of `9999` (UNKNOWN). A missing login now fails with `1001`, insecure config permissions with `4001`, and an OAuth token refresh that Bitbucket rejects with `1003` plus Bitbucket's reason.

- [#366](https://github.com/0pilatos0/bitbucket-cli/pull/366) [`53fba6d`](https://github.com/0pilatos0/bitbucket-cli/commit/53fba6dabf1ae03d199ee8cc277fc6380e76cb9e) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Clarify API-token login email requirements, authentication remediation and permissions, and correct command help examples and update-check units. Refresh documentation and automation recipes to match current behavior.

- [#359](https://github.com/0pilatos0/bitbucket-cli/pull/359) [`affef42`](https://github.com/0pilatos0/bitbucket-cli/commit/affef42db5ff1dd0cbe26357deaa582ab47355ca) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Follow opaque pagination cursors when listing commit history, including with --all.

- [#360](https://github.com/0pilatos0/bitbucket-cli/pull/360) [`ebad836`](https://github.com/0pilatos0/bitbucket-cli/commit/ebad836879060c95501c19caea50f9932484b8bd) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Send HTTP debug traces to stderr so JSON stdout stays parseable. Bound npm update checks to 1.5 seconds and abort stalled requests or response bodies without failing the command.

- [#404](https://github.com/0pilatos0/bitbucket-cli/pull/404) [`0634008`](https://github.com/0pilatos0/bitbucket-cli/commit/063400835e5dae1f3eb3e06fbcbad1509ee415eb) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Releases now publish only after the full CI matrix (Linux, macOS and Windows tests, API contract, compile smoke) passes on the released commit.

- [#402](https://github.com/0pilatos0/bitbucket-cli/pull/402) [`436fb9a`](https://github.com/0pilatos0/bitbucket-cli/commit/436fb9a617e02985186200d776a004dc679a7c9a) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Stop generating and committing the OpenAPI client's markdown docs and `git_push.sh`, which the CLI never used. The published package is unchanged.

- [#421](https://github.com/0pilatos0/bitbucket-cli/pull/421) [`9af813d`](https://github.com/0pilatos0/bitbucket-cli/commit/9af813d923267be078391998fa4a4c41f033c839) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Match the update notice to how `bb` was installed: npm installs now see `npm install -g`, pnpm installs `pnpm add -g`, and Bun installs keep `bun install -g`. Stop shipping the 5.7 MB sourcemap in the npm package, which shrinks the unpacked install from 7.7 MB to 1.9 MB. The docs now show the real error when Bun is missing and how to fix it.

- [#400](https://github.com/0pilatos0/bitbucket-cli/pull/400) [`99f7539`](https://github.com/0pilatos0/bitbucket-cli/commit/99f75392ca4cbc17b6aa30a04a8518f748c46b87) Thanks [@0pilatos0](https://github.com/0pilatos0)! - The OAuth callback server now builds its `redirect_uri` from the port it actually bound, and the port can be injected. `bb auth login` still uses `http://localhost:19872/callback`. The OAuth tests now bind an ephemeral port, so parallel test runs and a running `bb auth login` no longer break them. The troubleshooting docs explain why there is no fallback port.

- [#364](https://github.com/0pilatos0/bitbucket-cli/pull/364) [`ec2307d`](https://github.com/0pilatos0/bitbucket-cli/commit/ec2307d1f5ed9ac8dee29de16f88387f66fd08e2) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the Bitbucket Cloud webhook API spec and generated client, preserving repository and workspace webhook requests and following cursor pagination when listing webhooks.

- [#361](https://github.com/0pilatos0/bitbucket-cli/pull/361) [`07c9e70`](https://github.com/0pilatos0/bitbucket-cli/commit/07c9e707662d15ac171edf4ac150776a7c96018c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Prevent mutation replay after HTTP 502, 503 and 504 responses by retrying only
  GET, HEAD and OPTIONS. Keep the existing HTTP 429 retry policy for all methods.

- [#365](https://github.com/0pilatos0/bitbucket-cli/pull/365) [`8e1ad83`](https://github.com/0pilatos0/bitbucket-cli/commit/8e1ad83005f0ccdb57535300c567b22bf0068835) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Require HTTPS on the Bitbucket API host for absolute `bb api` endpoints and
  pagination links. Reject malformed URLs, protocol-relative paths, embedded URL
  credentials, backslashes and raw control characters before sending a request.
  Update audited transitive dependencies used by completion and API generation.

- [#417](https://github.com/0pilatos0/bitbucket-cli/pull/417) [`a40ac94`](https://github.com/0pilatos0/bitbucket-cli/commit/a40ac947d2e31a78ea4f89474620b158c4ac4403) Thanks [@0pilatos0](https://github.com/0pilatos0)! - CI now runs the built CLI on the minimum supported Bun (1.1.30, from `engines.bun`), so that floor is tested instead of assumed.

## 2.2.2

### Patch Changes

- [#347](https://github.com/0pilatos0/bitbucket-cli/pull/347) [`865b9ff`](https://github.com/0pilatos0/bitbucket-cli/commit/865b9ff383723ae84bc0c01fe5990f20ef28ba28) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the pinned Bitbucket Cloud spec and regenerate the API client. This adds the pull request mergeability checks endpoint and models, names the webhook event operations explicitly, and marks Connect app property operations as deprecated.

- [#349](https://github.com/0pilatos0/bitbucket-cli/pull/349) [`08f650f`](https://github.com/0pilatos0/bitbucket-cli/commit/08f650fdec5d748e1ab394fe7d5bc8ea5f393989) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Prevent `--jq` from hanging on Windows under older Bun versions. Require Bun 1.4.2 or newer for that command, and build standalone releases with Bun 1.4.2.

## 2.2.1

### Patch Changes

- [#344](https://github.com/0pilatos0/bitbucket-cli/pull/344) [`fbbdce7`](https://github.com/0pilatos0/bitbucket-cli/commit/fbbdce728c3a15547428778746e9ca37dc8b435c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `BB_DEBUG` request lines no longer show a phantom `(waited 1ms)` when nothing held the request back.

## 2.2.0

### Minor Changes

- [#335](https://github.com/0pilatos0/bitbucket-cli/pull/335) [`b8ac1b3`](https://github.com/0pilatos0/bitbucket-cli/commit/b8ac1b3b03b32920f9d680c5b00e649d7322fb21) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add four command groups on existing Bitbucket API clients. `bb branch-restriction list|view|create|delete` manages branch protection rules (push, force, delete, merge checks), matching branches by glob `--pattern` or branching-model `--branch-type`, with `--user`/`--group` exemptions for `push` and `restrict_merges`. `bb ssh-key list|add|delete` and `bb gpg-key list|add|delete` manage the keys on your own account, reading the public key from a file or stdin (`-`) and refusing private key material before anything is sent. `bb deployment list|view` inspects Pipelines deployments with environment names resolved, and `bb deployment environments` lists the repository's environments. Deletes ask for confirmation in an interactive terminal and need `--yes` everywhere else; all commands support `--json`/`--jq` and shell completion.

- [#333](https://github.com/0pilatos0/bitbucket-cli/pull/333) [`6a22dfc`](https://github.com/0pilatos0/bitbucket-cli/commit/6a22dfcf5e9d75861f7cdff5c20138e829b0df44) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add leveled HTTP debug tracing via `BB_DEBUG`. `BB_DEBUG=http` logs method, URL, status (or network error code) and elapsed time per request, plus time spent on rate-limit pacing, retry backoff and credential lookup before a send; `BB_DEBUG=verbose` also logs the redacted request and response bodies. Every trace line carries a short correlation id that stays the same across retries and OAuth token refreshes, so overlapping requests can be told apart. `DEBUG=true` keeps working as an alias for `BB_DEBUG=verbose`, `BB_DEBUG=off` silences all debug output (including the browser-open and version-check diagnostics), and the network error messages now point at `BB_DEBUG=http`.

- [#338](https://github.com/0pilatos0/bitbucket-cli/pull/338) [`6ea354f`](https://github.com/0pilatos0/bitbucket-cli/commit/6ea354fe395945d56b30c027698d711b6299c118) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Read repository files and manage download artifacts without cloning (part of [#276](https://github.com/0pilatos0/bitbucket-cli/issues/276)):

  - `bb repo cat <path> [--ref <ref>]` prints a file's contents. Output is written
    byte-for-byte when piped, so `bb repo cat logo.png > logo.png` and
    `bb repo cat package.json | jq` work; `--json` returns the content (UTF-8, or
    base64 for binary files) with the resolved commit.
  - `bb repo ls [path] [--ref <ref>]` lists a directory (`--limit`/`--all`,
    `--json` envelope key `entries`).
  - `bb repo downloads list|upload|delete` manages the repository's Downloads
    (`--json` envelope key `downloads`). Bitbucket only offers Downloads on paid
    workspace plans.

  Both source commands default to the repository's main branch and accept
  branch names containing `/` (such as `feature/x`).

- [#337](https://github.com/0pilatos0/bitbucket-cli/pull/337) [`8889458`](https://github.com/0pilatos0/bitbucket-cli/commit/888945845e7761ea8e5448ba151e0220e749fc39) Thanks [@0pilatos0](https://github.com/0pilatos0)! - New `bb search code` and `bb webhook` command groups (part of [#276](https://github.com/0pilatos0/bitbucket-cli/issues/276)). `bb search code <query...>` searches code across a workspace with Bitbucket's search syntax, `-r/--repo` narrows it to one repository, and a workspace without code search enabled gets a clear error instead of a bare 404. Atlassian has marked the code search endpoint deprecated from November 1, 2026. `bb webhook list|view|create|delete` manages repository webhooks, or workspace webhooks with `--scope workspace`; `create` takes `--url` and one or more `--event` values (validated and shell-completed), and `delete` requires `--yes`. All subcommands support `--json`.

- [#339](https://github.com/0pilatos0/bitbucket-cli/pull/339) [`7a4d952`](https://github.com/0pilatos0/bitbucket-cli/commit/7a4d9525fbfae7ae630fa43e13ff0c7ca9ceda07) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Ship standalone `bb` executables for Linux (x64, arm64), macOS (x64, arm64)
  and Windows (x64) with every GitHub Release, so `bb` runs without Bun, Node.js
  or npm. Each release includes a `SHA256SUMS` file and build provenance
  attestations (`gh attestation verify`). The npm package is unchanged.

  `bb completion install` now embeds tabtab's shell templates instead of reading
  them from disk, and reports a failure instead of claiming success when the
  completion script cannot be written.

  The update notice in a standalone binary links to the latest release instead of
  suggesting `bun install -g`.

- [#336](https://github.com/0pilatos0/bitbucket-cli/pull/336) [`4019e09`](https://github.com/0pilatos0/bitbucket-cli/commit/4019e0964d11519c81f2796ff13bc91dba3f1c84) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Prompt for missing input in an interactive terminal. Destructive commands (`repo delete`, `repo default-reviewers remove`, `pr comments delete`, `snippet delete`, `snippet comments delete`) ask `Continue? (y/N)` instead of failing without `--yes`, `pr create` asks for a missing title and optional description, and `auth login` asks for the auth method and a missing username or token. Prompts only appear when stdin and stdout are both TTYs; pipes, CI, `--json`, the new global `--no-input` flag and `BB_PROMPT_DISABLED` keep the existing non-interactive behavior. Declining or interrupting a prompt exits with the new error code 5004 `PROMPT_CANCELLED` (exit status 130 after Ctrl+C).

### Patch Changes

- [#331](https://github.com/0pilatos0/bitbucket-cli/pull/331) [`0564b06`](https://github.com/0pilatos0/bitbucket-cli/commit/0564b06cd4eeef81ff37a839e2047b65bfce7cfe) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Bump `open` to 11.0.4.

- [#342](https://github.com/0pilatos0/bitbucket-cli/pull/342) [`3f133c5`](https://github.com/0pilatos0/bitbucket-cli/commit/3f133c5f5bd9b9c45b0680898b976f7af69d94cd) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Stop printing a crash report when a reader closes stdout early on macOS and the write fails with ENOTCONN instead of EPIPE (for example when another program spawns `bb repo cat` and stops reading).

## 2.1.1

### Patch Changes

- [#329](https://github.com/0pilatos0/bitbucket-cli/pull/329) [`98db5a3`](https://github.com/0pilatos0/bitbucket-cli/commit/98db5a349a77a9d146e3df7f0286e3d52b7f4eaf) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the pinned Bitbucket Cloud spec and regenerate the API client

  - Update `specs/bitbucket-cloud.json` to upstream revision `bfe4e1ee8053`
  - Drop the deprecated `GET /repositories` operation (and its `RepositoriesGetRoleEnum`) from `src/generated/`; the CLI never exposed it
  - Track the addon client-key endpoint's OAuth scope change to `read:workspace:bitbucket`

## 2.1.0

### Minor Changes

- [#327](https://github.com/0pilatos0/bitbucket-cli/pull/327) [`156bb86`](https://github.com/0pilatos0/bitbucket-cli/commit/156bb862872786f0489885fa8a666022eee9dea5) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb api` now surfaces the full upstream error exchange (issue [#323](https://github.com/0pilatos0/bitbucket-cli/issues/323)):

  - On a non-2xx response the error body is printed to **stderr after** the `✗`
    line (previously stdout, before it), so stdout stays parseable.
  - `-i/--include` is honored on failures, printing the status line and response
    headers before the body.
  - `--json` error output for `bb api` now includes the upstream `headers` and
    `statusText` alongside `statusCode` and `response`.
  - Plain-text upstream bodies (e.g. `Bad Request` from the request parser) now
    become the error `message` instead of axios's generic
    "Request failed with status code 400". This applies to every command.
  - `bb api` error bodies are no longer field-projected or `--jq`-filtered; they
    go to stderr verbatim.

## 2.0.0

### Major Changes

- [#325](https://github.com/0pilatos0/bitbucket-cli/pull/325) [`196ca7a`](https://github.com/0pilatos0/bitbucket-cli/commit/196ca7a417d0a63e2dff2c6cb5e0b6f72312438f) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Remove the issue-tracker surface: Atlassian removed the native Bitbucket Cloud issue tracker (and wikis) on August 20, 2026, and the issue-tracker API endpoints no longer exist.

  - **Removed `bb issue`** (`list`, `view`, `create`, `edit`, `close`, `comment`). Native issues are gone from Bitbucket Cloud; Atlassian recommends Jira for issue tracking ([sunset announcement](https://community.atlassian.com/forums/Bitbucket-articles/Announcing-sunset-of-Bitbucket-Issues-and-Wikis/ba-p/3193882)).
  - **Removed `bb browse --issue`, `--issues`, and `--wiki`** — those bitbucket.org pages no longer exist.
  - **`bb workspace list` now lists your workspace memberships** via `GET /2.0/user/workspaces`, because `GET /2.0/workspaces` was also removed from the API. The table shows `SLUG`, `UUID`, and `ADMIN` (workspace `name`/privacy are not part of the membership payload — use `bb workspace view <slug>`), and the `--role` filter is gone.
  - Updated the pinned Bitbucket Cloud spec and regenerated the API client from it.

  Scripts that called the removed commands or flags need migrating; everything else is unchanged.

### Patch Changes

- [#325](https://github.com/0pilatos0/bitbucket-cli/pull/325) [`196ca7a`](https://github.com/0pilatos0/bitbucket-cli/commit/196ca7a417d0a63e2dff2c6cb5e0b6f72312438f) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Update dependencies: axios 1.20, openapi-generator-cli 2.41, and patch-level bumps for `@changesets/*`, `@types/bun`, `@types/node`, `open`, and `simple-git-hooks`.

## 1.25.0

### Minor Changes

- [#318](https://github.com/0pilatos0/bitbucket-cli/pull/318) [`2d23d03`](https://github.com/0pilatos0/bitbucket-cli/commit/2d23d039a803265fda7ab09911d286fd8268845a) Thanks [@0pilatos0](https://github.com/0pilatos0)! - perf: bounded concurrent page fetching for `--all` plus a proactive client-side rate limiter ([#277](https://github.com/0pilatos0/bitbucket-cli/issues/277)). When the first page reports the collection's total `size`, remaining pages are fetched up to 4 in flight and concatenated in page order, roughly halving wall-clock time for large collections; without a usable `size` the walk stays sequential. The shared axios instance now also paces request starts from `X-RateLimit-Remaining`/`X-RateLimit-Reset` headers once the budget runs low, so bulk runs stay under Bitbucket's limits instead of reacting to 429s after the fact.

### Patch Changes

- [#322](https://github.com/0pilatos0/bitbucket-cli/pull/322) [`1fe1c79`](https://github.com/0pilatos0/bitbucket-cli/commit/1fe1c79ccc7e63a2f5ca27ef3fc587148777481e) Thanks [@0pilatos0](https://github.com/0pilatos0)! - fix: stop sending `Content-Type: application/json` with a zero-length body on bodyless requests ([#321](https://github.com/0pilatos0/bitbucket-cli/issues/321)). Bodyless POSTs and DELETEs (`bb pr approve`, `bb pr decline`, `bb commit approve`, `bb api -X POST` without fields, etc.) inherited the shared client's `Content-Type: application/json` instance default, and Bitbucket's request parser rejected the empty body declared as JSON with a bare-text 400 before the request reached the endpoint. The header is now stripped at the adapter level whenever a request carries no body; requests with a body (JSON objects, raw `--input` strings, multipart snippet uploads) are unchanged.

- [#318](https://github.com/0pilatos0/bitbucket-cli/pull/318) [`2d23d03`](https://github.com/0pilatos0/bitbucket-cli/commit/2d23d039a803265fda7ab09911d286fd8268845a) Thanks [@0pilatos0](https://github.com/0pilatos0)! - test: add an integration test layer driving real commands through the real generated API client against a local mock Bitbucket HTTP server ([#264](https://github.com/0pilatos0/bitbucket-cli/issues/264)). The fixture (`tests/helpers/mock-bitbucket.ts`) speaks enough of the wire protocol — paginated envelopes with `size`/`next`, Basic-auth enforcement, Bitbucket-shaped error bodies — to validate endpoint paths, query params, auth headers, pagination walking (including concurrent `--all` fetching), 429 retry behavior, and error mapping end-to-end.

## 1.24.0

### Minor Changes

- [#317](https://github.com/0pilatos0/bitbucket-cli/pull/317) [`4880e31`](https://github.com/0pilatos0/bitbucket-cli/commit/4880e310826e7d1eae3dd8f87644aac54365672e) Thanks [@0pilatos0](https://github.com/0pilatos0)! - New `bb alias` command group for user-defined command aliases, mirroring `gh alias` ([#275](https://github.com/0pilatos0/bitbucket-cli/issues/275)). `bb alias set <name> <expansion>` persists an alias in `config.json`; the alias then expands in place of the first argument (`bb co 42` → `bb pr checkout 42`). Expansions support `$1`–`$9` argument placeholders, and a `!` prefix runs the expansion through `sh -c` with the remaining arguments as shell positional parameters. `bb alias list` and `bb alias delete <name>` complete the surface; all three support `--json`. Aliases can never shadow built-in commands.

### Patch Changes

- [#316](https://github.com/0pilatos0/bitbucket-cli/pull/316) [`1306a16`](https://github.com/0pilatos0/bitbucket-cli/commit/1306a167d9110930eddaeb7d1d191e9ecffc60ea) Thanks [@0pilatos0](https://github.com/0pilatos0)! - chore(ci): add a contract test pinning the generated API client to the pinned spec ([#266](https://github.com/0pilatos0/bitbucket-cli/issues/266))

- [`a6d8f03`](https://github.com/0pilatos0/bitbucket-cli/commit/a6d8f03c6e6b60912951d292bf98e0249efd9839) Thanks [@0pilatos0](https://github.com/0pilatos0)! - chore: bump open to 11.0.1 and dev dependencies (@types/node, @changesets/cli 3.x, @changesets/changelog-github 1.x)

## 1.23.2

### Patch Changes

- [#312](https://github.com/0pilatos0/bitbucket-cli/pull/312) [`078a68c`](https://github.com/0pilatos0/bitbucket-cli/commit/078a68cfd379350d8ea1a615fef21850f434f744) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix `--jq` failing in the published package

  - The jq-wasm WebAssembly binary was never shipped next to the bundled CLI, so `--jq` crashed at runtime from an installed package (`dist/build/jq.wasm` missing)
  - `bun run build` now stages the wasm via `scripts/build.ts` and ships it in `dist/`
  - Added `BB_API_BASE_URL` to point the API client at a gateway/mirror/mock (used by the new end-to-end dist smoke test, which runs `--jq` through the real built binary)

- [#312](https://github.com/0pilatos0/bitbucket-cli/pull/312) [`728dbb2`](https://github.com/0pilatos0/bitbucket-cli/commit/728dbb2481d5451fe319727c8a1abceecf118301) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Shrink the published bundle

  - `bun run build` now minifies the bundle: `dist/index.js` goes from 1.79 MB to 0.91 MB (−49%). Sourcemaps are kept (5.8 MB) so uncaught stack traces still resolve to original source; drop `--sourcemap` in `scripts/build.ts` if the tarball size matters more than trace readability
  - `jq-wasm` moved to devDependencies: its runtime is fully bundled into `dist/index.js` and only the staged wasm asset is read at runtime, so published installs no longer download ~1.4 MB of jq-wasm package files

## 1.23.1

### Patch Changes

- [#307](https://github.com/0pilatos0/bitbucket-cli/pull/307) [`2ab8abb`](https://github.com/0pilatos0/bitbucket-cli/commit/2ab8abb9feff3d4e570fa2483438966fb0c30e48) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the Bitbucket Cloud API client from the latest upstream spec and add spec update automation

  - Regenerate `src/generated/` against the current Bitbucket Cloud OpenAPI spec (removes the deprecated `addon/linkers` endpoints, adds `file-conflicts`/PR `conflicts` endpoints)
  - Normalize upstream spec warts before generation (`scripts/normalize-spec.ts`) so content/inline models and `PipelineSelector.type` stay typed
  - Add `check:api-updates` / `update:api` scripts plus a weekly CI check that opens an issue when the spec drifts

## 1.23.0

### Minor Changes

- [#302](https://github.com/0pilatos0/bitbucket-cli/pull/302) [`7b4e60c`](https://github.com/0pilatos0/bitbucket-cli/commit/7b4e60c4b8d52ab8d8ee10b1b6a7fbd18fff8996) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add "did you mean" suggestions for typos and actionable next steps on auth/permission/not-found failures.

  **Suggestions.** A close-but-wrong command name or option value now gets a correction:

  - Unknown top-level commands (`bb prr` → `(Did you mean pr?)`). Unknown *sub*commands and options already suggested; the root did not, reporting `too many arguments` instead.
  - Every `must be one of` enum value (`--state`, `--kind`, `--priority`, `--sort`, `--status`, `--role`, `--strategy`, `--color`), plus `bb config get/set <key>`, `bb pr activity --type` (per bad token in a comma list, deduped), and both HTTP-method forms of `bb api` — `-X/--method` and the leading positional (`bb api GTE /user`), which are validated in different places and would otherwise answer the same typo differently.
  - Matching folds case, so `--state opne` suggests `OPEN` even though the allowed values are uppercase. Enum values are still _accepted_ case-sensitively, and a value that is right apart from its case gets its own message — `(Values are case-sensitive — use OPEN.)` — rather than the user's own word echoed back.

  **Remediation hints.** `401`, `403`, and `404` failures append one actionable line: `401` points at `bb auth login`, `403` explains that scopes cannot be added to an existing token and links the token-scopes reference, `404` covers both a wrong id/slug and a wrong `--workspace`/`--repo`. The `404` hint is suppressed where the message already names the missing resource and for `bb api`, where the user supplied the URL. In `--json` mode the text arrives as a new optional top-level `hint` field, present only when there is advice to give — existing envelopes are unchanged.

  **Also fixed:**

  - `bb help <command>` now works (`bb help pr`, `bb help pr comments`). It previously failed with `too many arguments`, while `bb pr help` worked.
  - `bb --json pr list` now explains that `--json` swallowed `pr` as its field list and shows the correct flag position, instead of reporting a nonsensical unknown command.
  - **Behavior change:** `bb pr diff --color <when>` now validates its value. It was advertised and typed but never checked, so a typo such as `--color alwyas` silently disabled color and exited 0; it now fails with the valid values and a suggestion.

  Known limitation: `bb --json <typo>` with no following token still prints root help and exits 0 — it cannot be distinguished from a genuine field list. Argument-parsing errors from unknown *sub*commands and options remain plain text even under `--json`.

### Patch Changes

- [#300](https://github.com/0pilatos0/bitbucket-cli/pull/300) [`24c85d7`](https://github.com/0pilatos0/bitbucket-cli/commit/24c85d7ecf799679c934fc15e896ba91fa5c38f8) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Update runtime and tooling dependencies: axios 1.19, chalk 6, commander 15, and jq-wasm 3 (which cuts the bundled CLI from ~3.0 MB to ~1.8 MB). No behavioural or API changes.

## 1.22.0

### Minor Changes

- [#299](https://github.com/0pilatos0/bitbucket-cli/pull/299) [`d838063`](https://github.com/0pilatos0/bitbucket-cli/commit/d838063b6d50e33c9e5756aa62730452effe3fed) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb pr comments list` now shows a `Status` column (`resolved`, `pending`, or `open`) and supports `--resolved` / `--unresolved` flags to filter comments by resolution state, closing the remaining part of [#292](https://github.com/0pilatos0/bitbucket-cli/issues/292). The active filter is echoed under `filters.resolution` in `--json` output.

- [#293](https://github.com/0pilatos0/bitbucket-cli/pull/293) [`2b77891`](https://github.com/0pilatos0/bitbucket-cli/commit/2b77891d691d7dd471241915e74fb6288e3831a3) Thanks [@AlexSuprun](https://github.com/AlexSuprun)! - Complete the `bb pr comments` surface with four new subcommands (issue [#292](https://github.com/0pilatos0/bitbucket-cli/issues/292)): `bb pr comments view <pr-id> <comment-id>` shows one comment with its author, date, state (`[resolved]`/`[unresolved]`/`[pending]`) and raw content; `bb pr comments reply <pr-id> <comment-id> <message>` posts a threaded reply attached to the parent comment; `bb pr comments resolve <pr-id> <comment-id>` and `bb pr comments unresolve <pr-id> <comment-id>` close and reopen a comment thread. All four support `--json`. Note that the Bitbucket API returns only a resolution record for `resolve` and no body for `unresolve`, so their JSON payloads carry the identifiers (plus the resolution for `resolve`) rather than the full comment — use `bb pr comments view` to read the comment back.

### Patch Changes

- [#293](https://github.com/0pilatos0/bitbucket-cli/pull/293) [`2b77891`](https://github.com/0pilatos0/bitbucket-cli/commit/2b77891d691d7dd471241915e74fb6288e3831a3) Thanks [@AlexSuprun](https://github.com/AlexSuprun)! - Fix `bb pr comments edit` failing with `Bad request`. The update payload sent a `type` key, which the Bitbucket comment endpoint rejects with `extra keys not allowed`; the body now carries content only. `bb pr comments reply` had the same problem on both `type` and `parent.type` and is fixed too.

  API errors now include Bitbucket's `error.fields` detail, so a rejected payload reports `Bad request (type: extra keys not allowed)` instead of a bare `Bad request`.

- [#293](https://github.com/0pilatos0/bitbucket-cli/pull/293) [`2b77891`](https://github.com/0pilatos0/bitbucket-cli/commit/2b77891d691d7dd471241915e74fb6288e3831a3) Thanks [@AlexSuprun](https://github.com/AlexSuprun)! - Fix `bb pr comments resolve` failing with `Bad request` on every comment. The resolve endpoint declares no request payload, so the generated client sent no body at all, and Bitbucket rejects the POST without one. The command now sends an empty JSON body. `bb pr comments unresolve` was never affected — Bitbucket accepts that DELETE with no body.

## 1.21.1

### Patch Changes

- [`8dcf9f0`](https://github.com/0pilatos0/bitbucket-cli/commit/8dcf9f0f006718163c33ffbd1d666959eb64bf54) - Test runs are now isolated from real `BB_*` environment variables via a bun test preload, so a developer's working `bb` setup no longer breaks the test suite ([#294](https://github.com/0pilatos0/bitbucket-cli/issues/294)). No functional changes to the CLI itself.

## 1.21.0

### Minor Changes

- [#290](https://github.com/0pilatos0/bitbucket-cli/pull/290) [`941e1bd`](https://github.com/0pilatos0/bitbucket-cli/commit/941e1bd2a55b26a091949133aa7f633abe85a221) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb commit` and `bb status` command groups. `bb commit list` lists commit history (defaulting to the current git branch, with `--ref <branch|tag|sha>` to pick any revision) and `bb commit view <sha>` shows full commit details including author, date, parents, and message. `bb status list <sha>` lists the build statuses reported on a commit, and `bb status set <sha> --key <key> --state <state>` creates or updates a build status — idempotently per key, so CI re-runs can safely re-report INPROGRESS/SUCCESSFUL/FAILED states. All commands support the standard repo-scoped context resolution, `--json`/`--jq` envelopes, and shell completion for `--state` values.

- [#290](https://github.com/0pilatos0/bitbucket-cli/pull/290) [`941e1bd`](https://github.com/0pilatos0/bitbucket-cli/commit/941e1bd2a55b26a091949133aa7f633abe85a221) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add the `bb issue` command group for Bitbucket's built-in issue tracker, mirroring `gh issue` ergonomics: `bb issue list` (with `--state`/`--kind`/`--assignee`/`--reporter` filters and a raw `--query` escape hatch), `bb issue view <id>`, `bb issue create` (`--title`, `--body`/`--body-file`, `--kind`, `--priority`, `--assignee`), `bb issue edit <id>`, `bb issue close <id>` (optionally posting a `--comment` first), and `bb issue comment <id>`. All commands emit stable `--json` envelopes, and 404s from a disabled issue tracker are reported with an actionable message pointing at Repository settings → Issue tracker (many teams use Jira instead).

- [#290](https://github.com/0pilatos0/bitbucket-cli/pull/290) [`941e1bd`](https://github.com/0pilatos0/bitbucket-cli/commit/941e1bd2a55b26a091949133aa7f633abe85a221) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add the `bb pipeline` command group for Bitbucket Pipelines (CI/CD): `bb pipeline list` (filter by `--status`/`--branch`, sortable, paginated), `bb pipeline view <id>` (details plus per-step summary), `bb pipeline run` (trigger on the current or a given branch, with `--commit`, custom `--pipeline` definitions, and repeatable `--var key=value` variables), `bb pipeline stop <id>`, and `bb pipeline logs <id>` (raw step logs with `--step` selection by UUID or index). Pipeline IDs are accepted as build numbers or UUIDs everywhere, and every command emits a stable, documented `--json` envelope.

- [#290](https://github.com/0pilatos0/bitbucket-cli/pull/290) [`941e1bd`](https://github.com/0pilatos0/bitbucket-cli/commit/941e1bd2a55b26a091949133aa7f633abe85a221) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add the `bb workspace` and `bb project` command groups for discovery — no more guessing slugs and keys. `bb workspace list` shows every workspace you have access to (filterable with `--role owner|collaborator|member`) so you can pick a slug for `-w/--workspace` or `bb config set defaultWorkspace`, and `bb workspace view [slug]` shows workspace details (defaulting to the current workspace context). `bb project list` lists the projects in a workspace, `bb project view <key>` shows project details, and `bb project create --key <KEY> --name <name>` creates a project (private by default, `--public` to flip; keys are validated and uppercased automatically) ready for `bb repo create -p <KEY>`. All commands work non-interactively and emit stable, documented `--json` envelopes.

### Patch Changes

- [#290](https://github.com/0pilatos0/bitbucket-cli/pull/290) [`941e1bd`](https://github.com/0pilatos0/bitbucket-cli/commit/941e1bd2a55b26a091949133aa7f633abe85a221) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Transient network failures (dropped sockets, temporary DNS hiccups, request timeouts) on read requests now retry up to 3 times with exponential backoff instead of failing immediately. Only idempotent methods (GET/HEAD/OPTIONS) are retried; write requests still fail fast since the CLI cannot know whether the server already processed them. Permanent-looking failures such as unknown host or connection refused are not retried.

- [#290](https://github.com/0pilatos0/bitbucket-cli/pull/290) [`941e1bd`](https://github.com/0pilatos0/bitbucket-cli/commit/941e1bd2a55b26a091949133aa7f633abe85a221) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Concurrent API calls no longer race the OAuth token refresh. Refreshes are now serialized behind an in-flight lock, so parallel requests that see an expired token (or all hit 401) share a single POST to the token endpoint instead of each sending the rotated refresh token and silently logging you out.

- [#290](https://github.com/0pilatos0/bitbucket-cli/pull/290) [`941e1bd`](https://github.com/0pilatos0/bitbucket-cli/commit/941e1bd2a55b26a091949133aa7f633abe85a221) Thanks [@0pilatos0](https://github.com/0pilatos0)! - All API surfaces (generated Bitbucket clients, snippet file transfers, and the `bb api` passthrough) now share a single configured HTTP client, so retry/backoff, OAuth token refresh, and timeout behavior are uniform across every command.

- [#288](https://github.com/0pilatos0/bitbucket-cli/pull/288) [`2acd2e1`](https://github.com/0pilatos0/bitbucket-cli/commit/2acd2e10e5b808c5d3c35025e6ef36bf6bb9d3a0) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Derive shell completion from the live command tree instead of hand-maintained tables, so completion stays correct automatically as commands and flags change. This also adds flag-value completion for enum options: `bb pr merge --strategy <Tab>` suggests the valid merge strategies, `bb pr list --state <Tab>` the PR states, `bb snippet list --role <Tab>` the roles, `bb pr diff --color <Tab>` the color modes, and `bb api -X <Tab>` the HTTP methods. In zsh and fish each suggestion now carries its description.

  The change is purely additive: option validation and error output are unchanged — invalid values still raise the usual error (and honor `--json`), and `bb api -X get` stays case-insensitive.

## 1.20.1

### Patch Changes

- [#286](https://github.com/0pilatos0/bitbucket-cli/pull/286) [`c95c4f0`](https://github.com/0pilatos0/bitbucket-cli/commit/c95c4f062d04ba0edcc25fbb11f3113dddb4a74c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Advertise the global `--jq` flag in shell completion. It was a documented root option but was missing from the completion table, so `bb <tab>` never suggested it.

  Internally, a new drift-guard test now walks the live Commander command tree and fails CI if the hand-maintained shell-completion tables (`ROOT_COMPLETIONS`, `SUBCOMMAND_COMPLETIONS`, `COMMENTS_SUBCOMMANDS`) or the JSON `WRAPPER_ARRAY_KEYS` registry fall out of sync with the commands — turning a silent maintenance hazard into a build failure.

## 1.20.0

### Minor Changes

- [#283](https://github.com/0pilatos0/bitbucket-cli/pull/283) [`848d30a`](https://github.com/0pilatos0/bitbucket-cli/commit/848d30ac5051f43d13e626e556936b787e79c596) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add a configurable request timeout to the Bitbucket API client. Requests now time out after 30s by default so the CLI no longer hangs forever when a server accepts a connection but never responds — important for CI and scripts. Configure it via the `BB_HTTP_TIMEOUT` environment variable (milliseconds; set `BB_HTTP_TIMEOUT=0` to disable). Timed-out requests now surface a clear network error that points to `BB_HTTP_TIMEOUT`.

- [#281](https://github.com/0pilatos0/bitbucket-cli/pull/281) [`d11d40c`](https://github.com/0pilatos0/bitbucket-cli/commit/d11d40cec3de298821f1df2664abdfee965cbee6) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb api`, a raw authenticated passthrough to the Bitbucket Cloud 2.0 API
  (mirrors `gh api`). It is the escape hatch for endpoints not yet wrapped by a
  typed command, reusing the shared authenticated stack (Basic/Bearer auth,
  OAuth refresh, retry, redaction).
  - `bb api [method] <endpoint>` — method may be a leading positional verb
    (`bb api GET /user`) or a path only (`bb api /user`); `-X/--method`
    overrides. Defaults to `GET`, or `POST` when fields/body are present.
  - `-f/--raw-field` (string) and `-F/--field` (typed: `true`/`false`/`null`,
    numbers, `@file`, `@-` for stdin). On `GET`/`HEAD` fields become query
    params; otherwise a JSON body.
  - `--input <file>` reads a raw request body (`-` for stdin); mutually
    exclusive with `-f`/`-F`.
  - `-H/--header` adds request headers; a user-supplied `Authorization` is
    rejected since auth is managed automatically.
  - `-i/--include` prints the HTTP status line and response headers before the
    body (text mode only).
  - `--paginate` follows the cursor (`next`) and merges every page's `values`.
  - `{workspace}` and `{repo}` placeholders are filled from `--workspace`/
    `--repo` or the current repository.
  - `--json [fields]` and `--jq` apply to the response; because `bb api` output
    is already JSON, `--jq` works without `--json`. Non-JSON bodies (e.g. raw
    diffs) print verbatim; an empty body emits `{}` under `--json`. API error
    responses are surfaced, and `APIError` JSON now carries `statusCode` and the
    response body.
  - Ambiguous invocations fail loudly: a non-verb first positional
    (`bb api /a /b`) and a lone verb (`bb api GET`) are rejected instead of
    silently dropping an argument.
  - Absolute URLs are restricted to `api.bitbucket.org` so credentials are
    never sent to a foreign host.

- [#284](https://github.com/0pilatos0/bitbucket-cli/pull/284) [`4f7c990`](https://github.com/0pilatos0/bitbucket-cli/commit/4f7c990b6b357f510e9e6f49891c924357cd7c30) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb auth login --with-token` to read an API token from stdin, so secrets never appear in shell history or `ps` output the way `-p, --password` does. Pipe the token in, e.g. `echo "$BB_API_TOKEN" | bb auth login -u myuser --with-token` — it pairs well with secret managers. Combining `--with-token` with `--password` is rejected, and an empty stdin produces a clear error. Docs also now note that OAuth requires a loopback browser (`http://localhost:19872/callback`) with no device-code flow, so headless users know to use token auth.

### Patch Changes

- [#285](https://github.com/0pilatos0/bitbucket-cli/pull/285) [`7401de4`](https://github.com/0pilatos0/bitbucket-cli/commit/7401de4b206c8768c0cb5c333a1e5733d9b80045) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix the `bb <command> --help` hint shown on validation errors to point at the exact command path. It previously sliced `process.argv` and guessed the first two tokens, which was wrong for top-level commands like `bb browse` and deeply nested ones like `bb pr comments add`. The hint now uses the resolved command path threaded through the command context.

- [#285](https://github.com/0pilatos0/bitbucket-cli/pull/285) [`7401de4`](https://github.com/0pilatos0/bitbucket-cli/commit/7401de4b206c8768c0cb5c333a1e5733d9b80045) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Run the update-available check after every command instead of only when `bb` is invoked with no subcommand, so users who always run real subcommands see update notices. The notice now prints to stderr and only when stderr is an interactive TTY, output is not `--json`, and not in CI; it continues to honor `skipVersionCheck` and `versionCheckInterval`. This keeps `--json` and piped stdout byte-clean.

## 1.19.0

### Minor Changes

- [`c408616`](https://github.com/0pilatos0/bitbucket-cli/commit/c40861618a2897197f4b2f3ff6fc29f8c84f6e3f) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `BB_WORKSPACE` environment variable support and tighten the public docs.
  - `BB_WORKSPACE` now feeds into workspace resolution as a fallback between
    git context and `config.defaultWorkspace`. The full precedence is:
    `--workspace` flag → git remote → `BB_WORKSPACE` → `config.defaultWorkspace`.
    Previously, the variable was advertised in `.env.example` but read nowhere.
  - New `reference/global-flags` docs page consolidates every flag that works
    on every command (`--json`, `--jq`, `--no-color`, `--no-unicode`,
    `--no-truncate`, `--limit`, `--all`, `--locale`, `-w`, `-r`).
  - Reference and README env-var tables now list `BB_WORKSPACE`, `BB_LOCALE`,
    and `BB_NO_UNICODE` (previously undocumented). `DEBUG` is clarified as
    requiring the literal string `true`.
  - Changelog page adds entries for 1.15.0 through 1.18.0 (locale, Unicode
    toggle, spinner, global `--no-truncate`, `--all`, pagination hints).
  - `CONTRIBUTING.md` trimmed to onboarding-only; deep conventions live in
    `AGENTS.md`.
  - App-password deprecation notices no longer hard-code Atlassian's
    deprecation dates — they link to Atlassian's own page instead.

### Patch Changes

- [`30fa3df`](https://github.com/0pilatos0/bitbucket-cli/commit/30fa3df8e22376fcb8193e3f2da858d57534b618) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Self-host the docs site fonts (DM Sans, JetBrains Mono) via
  `@fontsource-variable` instead of importing from `fonts.googleapis.com`.
  Eliminates the dominant render-blocking request on mobile — Lighthouse
  flagged the Google Fonts stylesheet as wasting ~800 ms of mobile LCP.

  Variable-font files cover the full 400–700 weight range so the previous
  multi-weight CDN URL is now a single bundled woff2 per subset, served
  from the same origin.

  **Deploy-side follow-up** (not in this repo): add
  `Cache-Control: public, max-age=31536000, immutable` for `/_astro/*`.
  Astro emits content-hashed filenames there, so they're safe to cache
  forever. Lighthouse flagged 9 such files at `cache-lifetime=0`.

  Documentation-only change; the CLI is untouched.

- [`d32c44e`](https://github.com/0pilatos0/bitbucket-cli/commit/d32c44e4a60b7db572e485b5b34f1ec7d5885fbf) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Publish `llms.txt` from the docs site so IDE agents (Cursor, Cline,
  Continue, Aider, etc.) can pull a clean markdown view of the documentation
  on demand. Three files are generated at build time:
  - `/llms.txt` — index pointing to the content files
  - `/llms-full.txt` — every doc page as concatenated markdown
  - `/llms-small.txt` — abridged subset excluding Help/FAQ/Changelog

  Implementation uses the `starlight-llms-txt` plugin so the files stay in
  sync with the live docs without manual maintenance. A short section in
  `guides/ai-agents` documents how to point a tool at the URLs.

## 1.18.0

### Minor Changes

- [#245](https://github.com/0pilatos0/bitbucket-cli/pull/245) [`e52c46c`](https://github.com/0pilatos0/bitbucket-cli/commit/e52c46c7bcd837d98cbbdfffb5e9b75b968d973d) Thanks [@0pilatos0](https://github.com/0pilatos0)! - List commands now indicate when output was capped by `--limit` and add an `--all` flag to fetch every page. When more results exist than were shown, `repo list`, `pr list`, `pr activity`, `pr comments list`, `snippet list`, and `snippet comments list` print a dimmed footer such as `Showing 25 repositories. Use --limit <n> or --all to see more.` (suppressed in `--json` mode). Pass `--all` to retrieve all results regardless of `--limit`.

### Patch Changes

- [#244](https://github.com/0pilatos0/bitbucket-cli/pull/244) [`a3b6b51`](https://github.com/0pilatos0/bitbucket-cli/commit/a3b6b514b52dcaf1fc40507008a1ee7693700203) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix table output breaking when a cell value contains a newline, carriage return, or tab (e.g. a repository description with a line break). Such whitespace control characters are now collapsed to a single space within table cells so every row stays on one line and columns stay aligned. Multi-line `text()` output is unaffected.

## 1.17.0

### Minor Changes

- [#238](https://github.com/0pilatos0/bitbucket-cli/pull/238) [`6e5edc7`](https://github.com/0pilatos0/bitbucket-cli/commit/6e5edc780319767b54fc35fae29fd62d96bee1c8) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add a global `--no-truncate` flag that disables column truncation in table output across `bb pr list`, `bb pr activity`, `bb pr checks`, `bb pr edit`, `bb pr comments list`, `bb repo list`, and `bb snippet comments list`. The previously command-local `--no-truncate` flag on `bb pr comments list` is now subsumed by the global flag and no longer needs to be passed separately. JSON output is unaffected.

- [#235](https://github.com/0pilatos0/bitbucket-cli/pull/235) [`1e388e6`](https://github.com/0pilatos0/bitbucket-cli/commit/1e388e64a0a735bb82b48e66f79a094e3a2a923b) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add locale-aware date formatting. Dates rendered by `bb` now follow the user's
  locale instead of being hard-coded to `en-US`. The locale is resolved in this
  order: `--locale <tag>` global flag, `BB_LOCALE` env var, the standard POSIX
  chain (`LC_TIME` → `LC_ALL` → `LANG`), and finally `en-US` as a fallback. An
  invalid tag silently falls back to `en-US` instead of throwing.

- [#237](https://github.com/0pilatos0/bitbucket-cli/pull/237) [`8e7e8b7`](https://github.com/0pilatos0/bitbucket-cli/commit/8e7e8b74b78a4cbda2fd772065bea5fa84f0f9c6) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `--no-unicode` flag and `BB_NO_UNICODE` env var to substitute ASCII fallbacks for Unicode glyphs (separators, arrows, status icons, info/warning/error/success symbols) in non-JSON output. Useful for older terminals, constrained CI environments, or fonts that render the original glyphs as boxes. Mirrors the `gh` CLI's `GH_NO_UNICODE`.

- [#239](https://github.com/0pilatos0/bitbucket-cli/pull/239) [`71f88c9`](https://github.com/0pilatos0/bitbucket-cli/commit/71f88c9c5e6363fe2158f8b4c45fd45ca8769f97) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add a spinner progress indicator for long-running operations.

  `IOutputService` now exposes a `spinner(text)` factory returning an
  `ISpinner` handle (`start` / `stop` / `succeed` / `fail` / `setText`). The
  spinner auto-disables in JSON mode (would corrupt machine-readable output),
  non-TTY streams (pipes, redirects, CI), and tests — every method is a safe
  no-op there, so callers can instrument commands without branching on the
  runtime environment.

  `OutputService` tracks the active spinner and stops it before any other
  write (`success`, `error`, `warning`, `info`, `text`, `table`, `json`,
  `jsonError`), so a forgotten spinner can never interleave with regular
  output. Two concurrent spinners cannot fight over the same line either —
  creating a new spinner stops the previous one.

  Instrumented the high-priority long-running commands listed in the
  proposal:
  - `bb pr create` — "Creating pull request..."
  - `bb pr merge` — "Merging pull request #{id}..."
  - `bb repo clone` — "Cloning {repo}..."

  Implementation is dependency-free (no `ora`); the `Spinner` class lives in
  `src/services/spinner.ts` and renders 10-frame braille animation with
  ANSI cursor hide/show and line-clear sequences. Cursor restore is wired
  to `SIGINT`, `SIGTERM`, and `exit` so an interrupted CLI doesn't leave
  the cursor hidden.

### Patch Changes

- [#236](https://github.com/0pilatos0/bitbucket-cli/pull/236) [`ac59b02`](https://github.com/0pilatos0/bitbucket-cli/commit/ac59b02a613834eb61dcbcf2d3abf3c87237b008) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Centralize horizontal section dividers behind a new `output.separator()` helper so all framed command output (e.g. `pr view`, `pr checks`, `snippet view`, the version-update banner) uses a consistent gray Unicode rule. The version-update banner now renders through `output.warning()` so it picks up proper warning styling instead of an inline `⚠` glyph.

## 1.16.2

### Patch Changes

- [#232](https://github.com/0pilatos0/bitbucket-cli/pull/232) [`e46e142`](https://github.com/0pilatos0/bitbucket-cli/commit/e46e1426fb58fb09ac2f0d2eff408358d99e5563) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Route API client retry messages through `IOutputService.warning()` so they no longer bypass the output layer. Retries are now silenced in `--json` mode (preventing stderr noise from leaking into structured pipelines) and outside JSON mode they render with the standard `⚠` prefix and respect `--no-color`. `DEBUG=true` HTTP traces continue to use raw `console.debug` by design — they are an opt-in developer channel.

- [#231](https://github.com/0pilatos0/bitbucket-cli/pull/231) [`edd3023`](https://github.com/0pilatos0/bitbucket-cli/commit/edd3023514e56adf6bf75938d765987aa760cd87) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Standardize empty-result messages on `output.info()` so all list/query
  commands present a consistent blue `ℹ` icon when there is nothing to show.

  Updated commands:
  - `repo list` — `No repositories found`
  - `pr list` — `No <state> pull requests found`
  - `snippet list` — `No snippets found`
  - `config list` — `No configuration set`
  - `pr view` — `No reviewers assigned` (was a gray plain-text line)

  The eight other commands that emit empty-result messages already use
  `output.info()`; they are unchanged.

- [#233](https://github.com/0pilatos0/bitbucket-cli/pull/233) [`37e7d0e`](https://github.com/0pilatos0/bitbucket-cli/commit/37e7d0e2c27ad6718fcaac03d0d923aa490f33ab) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Standardize the `--yes` confirmation pattern across destructive commands.
  The duplicated check and `BBError` throw is extracted into
  `BaseCommand.requireConfirmation()`, and the trailing instruction is now a
  consistent `Use --yes to confirm.` (previously a mix of
  `Use --yes to confirm.` and `Use --yes to confirm deletion.`).

  Affected commands:
  - `repo delete`
  - `repo default-reviewers remove`
  - `pr comments delete`
  - `snippet delete`
  - `snippet comments delete`

  The warning text describing the action being gated is unchanged.

## 1.16.1

### Patch Changes

- [#221](https://github.com/0pilatos0/bitbucket-cli/pull/221) [`4f346d3`](https://github.com/0pilatos0/bitbucket-cli/commit/4f346d33d4e603fe353e304b75c63f2940666ffb) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Architectural Phase 1: leverage moves across services and commands.
  - Add `OutputService.truncate()` and remove four duplicate command-local
    copies. Inline `slice + ellipsis` patterns in `pr comments list`,
    `snippet comments list` and `pr edit` now go through the shared helper.
  - Add `BaseCommand.parsePositiveInt()` (strict: rejects "1abc", "1.5",
    zero, negatives) and migrate all `--id`, comment-id, line-to/line-from
    parsers to it. Removes the local `parsePositiveInt` in `bb browse`.
    Error messages now consistently end with a `Run \`bb … --help\` for
    usage.` hint.
  - Add `IContextService.requireRepoContextFor(options, context)` to
    replace the boilerplate
    `requireRepoContext({ ...context.globalOptions, ...options })` that
    appeared in 23 commands.
  - Add a 60-second default timeout to `GitService` so a stalled `git`
    subprocess no longer hangs the CLI; configurable via the constructor.
  - Wrap `JSON.parse` in `ConfigService.getConfig()` so a corrupted config
    file surfaces a `BBError(CONFIG_READ_FAILED)` with a precise message
    instead of a generic `SyntaxError`.
  - Wrap the dynamic `import('jq-wasm')` in `OutputService.runJq` so a
    missing/broken jq runtime surfaces a `BBError(JQ_FAILED)` with
    remediation guidance.
  - Surface causes for opportunistic failures (`version-check` network
    errors, `oauth` browser-open failures) when `DEBUG=true`. Behavior is
    unchanged when DEBUG is unset.
  - Make `pr comments list` and `pr reviewers list` JSON output include
    `workspace` and `repoSlug` for parity with the other list commands.
  - Build now emits sourcemaps (`bun build --sourcemap`).
  - CI now runs `bun run lint:docs` so error-code and env-var docs cannot
    drift unnoticed.

## 1.16.0

### Minor Changes

- [#217](https://github.com/0pilatos0/bitbucket-cli/pull/217) [`d6c532f`](https://github.com/0pilatos0/bitbucket-cli/commit/d6c532faa980da2e5f8e2c4cfa49e88f18aabbdc) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb browse` command for opening Bitbucket Cloud pages in the browser.

  Mirrors `gh browse`: `bb browse` opens the repo home, `bb browse src/cli.ts:42` opens a file at a line, `bb browse 217` opens PR [#217](https://github.com/0pilatos0/bitbucket-cli/issues/217), `bb browse abc1234` opens a commit, and resource flags (`--pr`, `--prs`, `--branch`, `--branches`, `--commit`, `--commits`, `--pipelines`, `--pipeline`, `--downloads`, `--issues`, `--issue`, `--wiki`, `--settings`) target specific pages. Use `--no-browser` to print the URL or `--json url` for scripting. Adds a reusable `UrlBuilderService` for centralized Bitbucket URL construction and `GitService.getCurrentCommit()` for HEAD-commit defaulting.

### Patch Changes

- [#219](https://github.com/0pilatos0/bitbucket-cli/pull/219) [`145212b`](https://github.com/0pilatos0/bitbucket-cli/commit/145212b15344db872bacdac3d007d47c9fe480d1) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Reconcile drift between CLI help, docs, and code (issue [#181](https://github.com/0pilatos0/bitbucket-cli/issues/181)).
  - `bb auth login --app-password`: clarify that app passwords are deprecated and the flag opts into API token auth.
  - `bb pr list --mine`: tighten help text to say "PRs where you are a reviewer (not authored by you)" so the meaning isn't ambiguous.
  - `bb pr reviewers add` / `remove`: rename the positional from `<username>` to `<user>`, document that it accepts an account ID or `{uuid}`, and update examples (Bitbucket Cloud no longer accepts the legacy login name).
  - `bb snippet create --file` / `bb snippet edit --file`: note in help that the flag is variadic and can be repeated.
  - Docs: add the auto-managed `lastVersionCheck` config key to the configuration reference and include `default-reviewers` in the `bb repo <Tab>` completion example.

## 1.15.0

### Minor Changes

- [#214](https://github.com/0pilatos0/bitbucket-cli/pull/214) [`8395a68`](https://github.com/0pilatos0/bitbucket-cli/commit/8395a68b22c01a4c69063268ffaf2b6295b14e55) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Make error messages actionable with next-step guidance: auth errors mention both `bb auth login` and the `BB_USERNAME`/`BB_API_TOKEN` env vars; `CONTEXT_REPO_NOT_FOUND` distinguishes between not being in a git repo, missing remote, and non-Bitbucket remotes; 404s on `bb pr view`, `bb repo view`, and `bb snippet view` now name the missing resource; network errors point to `DEBUG=true` and proxy/CA troubleshooting; `bb config get` for hidden keys explains why and points at `bb config list`; `bb pr create` validation includes a `--help` footer; `bb auth login` distinguishes invalid credentials from rate limiting; `bb pr comment` lists the three valid mode combinations.

- [#206](https://github.com/0pilatos0/bitbucket-cli/pull/206) [`1b46ea8`](https://github.com/0pilatos0/bitbucket-cli/commit/1b46ea87c4e693bb736ba708da0a61e113367f3c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - feat(errors): add distinguishable error codes for file-not-found and shell completion failures

  Adds three new error codes so JSON-output-driven scripts can branch on the
  specific failure mode instead of treating everything as `VALIDATION_INVALID`
  (5002) or `UNKNOWN` (9999):
  - `FILE_NOT_FOUND` (5003) — used by `bb snippet create/edit --file`,
    `bb snippet view --file`, and `bb pr edit --body-file` when a referenced
    file does not exist on disk or in the snippet
  - `COMPLETION_INSTALL_FAILED` (9001) — `bb completion install` failures
  - `COMPLETION_UNINSTALL_FAILED` (9002) — `bb completion uninstall` failures

  `APIError` now also populates `context` with the failed request method,
  URL and HTTP status, giving scripts structured fields to key on for 404s
  and other API errors.

  The error-code reference docs are updated with the new codes and clarify
  the boundary between `AUTH_INVALID` (1002 — credentials rejected at
  request time) and `AUTH_EXPIRED` (1003 — OAuth token expired _and_ its
  refresh failed).

### Patch Changes

- [#199](https://github.com/0pilatos0/bitbucket-cli/pull/199) [`76e75a0`](https://github.com/0pilatos0/bitbucket-cli/commit/76e75a0f21608dbeb611be80b9c17e0682c1de35) Thanks [@0pilatos0](https://github.com/0pilatos0)! - security: anchor `parseRemoteUrl` regex to reject crafted Bitbucket URLs like `git@bitbucket.org:foo/bar.git.attacker.com/x/y`, and redact query strings from request URL DEBUG logs.

- [#210](https://github.com/0pilatos0/bitbucket-cli/pull/210) [`66b1472`](https://github.com/0pilatos0/bitbucket-cli/commit/66b14722523776cecebcfaeb1ff51ffe0ffc6e5d) Thanks [@0pilatos0](https://github.com/0pilatos0)! - docs: improve docs site navigation, cross-linking, and discoverability

  Several small surface-level fixes that together close the gap between "I had to
  search" and "I clicked the obvious link". Resolves [#186](https://github.com/0pilatos0/bitbucket-cli/issues/186).
  - **Changelog page in docs**: new `/help/changelog/` page with a curated
    summary of recent releases plus a link to the full GitHub `CHANGELOG.md`.
    Surfaced in the sidebar under Help.
  - **AI Agents guide linked from README**: the substantial `guides/ai-agents`
    page is now mentioned under the README's Docs section so it's discoverable
    from the npm/GitHub landing.
  - **`See also` section in `bb --help`**: extends `buildHelpText()` with a new
    `seeAlso` config that renders a labeled list of doc URLs. Wired up on the
    global help, `bb pr list`, `bb pr create`, `bb config get`, and
    `bb config set` to point users at the relevant guide.
  - **`bb config list` advertises settable keys**: after the values table, the
    command appends `Settable keys: defaultWorkspace, skipVersionCheck, ...`
    so users discover what they can change without reading `--help` separately.
  - **Stable anchor for `bb repo default-reviewers`**: explicit `<a id="...">`
    before the heading so the cross-link from `pr/create-and-edit` survives any
    future Starlight slug-generator change.
  - **Quickstart documents the version-check nudge**: explains what the upgrade
    message means and how to silence it (`bb config set skipVersionCheck true`).
  - **CLAUDE.md uses a real markdown link to AGENTS.md**: replaces the
    Claude-specific `@AGENTS.md` syntax (which doesn't render as a link in
    generic markdown viewers) with `[AGENTS.md](AGENTS.md)` and adds a "must
    read" pointer list.

- [#213](https://github.com/0pilatos0/bitbucket-cli/pull/213) [`a34fdf8`](https://github.com/0pilatos0/bitbucket-cli/commit/a34fdf85a358bf81f7185907f44d705bfcea8fd8) Thanks [@0pilatos0](https://github.com/0pilatos0)! - docs: add Recipes / Cookbook section with five common workflows — auto-merge when CI is green, bulk reviewer assignment, fork synchronization, reporting & analytics jq patterns, and a retry wrapper for transient failures. Closes [#184](https://github.com/0pilatos0/bitbucket-cli/issues/184).

- [#200](https://github.com/0pilatos0/bitbucket-cli/pull/200) [`3ea4760`](https://github.com/0pilatos0/bitbucket-cli/commit/3ea4760810cf0996548eca2e1d6897868f2fd506) Thanks [@0pilatos0](https://github.com/0pilatos0)! - fix(security): use `open` package in `pr diff --web` instead of shell-string `exec`

  Replaces the platform-specific shell command (`open "${url}"`, `start "" "${url}"`,
  `xdg-open "${url}"`) in `pr diff --web` with the already-bundled `open` package, so the
  URL is no longer interpreted by `/bin/sh` or `cmd.exe`. URLs containing shell
  metacharacters (`&`, `` ` ``, `$`, `"`, `|`, `>`) are now passed verbatim to the
  browser instead of being parsed as shell syntax.

- [#204](https://github.com/0pilatos0/bitbucket-cli/pull/204) [`2c2aa88`](https://github.com/0pilatos0/bitbucket-cli/commit/2c2aa8848e4f4c8a1952126e9cf0f1e8df20893a) Thanks [@0pilatos0](https://github.com/0pilatos0)! - security: harden config-file integrity
  - Write the config via a unique tmp file with `O_EXCL` (`flag: 'wx'`) and an
    atomic `rename`, so a hostile pre-existing symlink at `config.json` is no
    longer silently followed and a crash mid-write cannot leave a partially
    written config behind.
  - On read, refuse to open `config.json` (or its containing directory) with
    group/world-accessible permissions — the co-tenant scenario where another
    user pre-creates the file with `0o644` before the first login is now
    surfaced as a clear error with the exact `chmod` command to fix it.
  - Create the config directory with mode `0o700` and the config file with
    mode `0o600`.

- [#202](https://github.com/0pilatos0/bitbucket-cli/pull/202) [`3586adb`](https://github.com/0pilatos0/bitbucket-cli/commit/3586adba841ea538e5b5cf34903251db2be143ec) Thanks [@0pilatos0](https://github.com/0pilatos0)! - security: harden OAuth callback flow
  - Bind the local OAuth callback server to `127.0.0.1` instead of all
    interfaces so the auth window is not reachable from the LAN.
  - Bump the OAuth `state` parameter from 128 to 256 bits.
  - Add a 10s timeout to every `fetch()` in the OAuth flow (token exchange,
    refresh, revoke, user-info) so a hung Bitbucket endpoint cannot stall
    the CLI indefinitely.
  - Surface token-revocation failures on logout as a warning instead of
    silently dropping them; local credentials are still cleared.

- [#211](https://github.com/0pilatos0/bitbucket-cli/pull/211) [`bfa6339`](https://github.com/0pilatos0/bitbucket-cli/commit/bfa6339c0d2dce8fc54d9294ed7c98a3a0309756) Thanks [@0pilatos0](https://github.com/0pilatos0)! - improve onboarding and first-run experience
  - README install section now leads with a Bun preflight (`bun --version`),
    steps users through Bun + CLI install, and points out
    `bb completion install` for tab completion.
  - README gains a short Environment Variables table covering `BB_USERNAME`,
    `BB_API_TOKEN`, `DEBUG`, `NO_COLOR`, and `FORCE_COLOR`, with a link to the
    full reference.
  - `bb` invoked with no subcommand now appends a one-line tip suggesting
    `bb auth login` when no credentials are configured.
  - `bb auth login --help` now leads with the recommended method (OAuth),
    notes the API-token path for CI, and surfaces the app-password
    deprecation up front.

- [#198](https://github.com/0pilatos0/bitbucket-cli/pull/198) [`71c0767`](https://github.com/0pilatos0/bitbucket-cli/commit/71c0767970074d3febfc64b768ae2157a98d33b2) Thanks [@0pilatos0](https://github.com/0pilatos0)! - security: stop persisting the OAuth token-endpoint response body in `BBError.context`. The raw body could include attacker-influenced data when a custom OAuth provider was configured via `--client-id`/`--client-secret`, and surfaced through `--json` error output. The error now exposes only `{ status }` in `context`; if the response is a JSON body with `error_description`, a sanitized, length-capped excerpt is folded into the user-facing `message`.

- [#197](https://github.com/0pilatos0/bitbucket-cli/pull/197) [`cf5390d`](https://github.com/0pilatos0/bitbucket-cli/commit/cf5390db5090a42f30738ecbc50dd1ad0dbe6f47) Thanks [@0pilatos0](https://github.com/0pilatos0)! - security: add PKCE (S256) to the OAuth authorization-code flow. The CLI now generates a per-login `code_verifier`, sends `code_challenge` + `code_challenge_method=S256` on the authorize redirect, and supplies the verifier on token exchange. An attacker who intercepts only the authorization code can no longer redeem it.

- [#201](https://github.com/0pilatos0/bitbucket-cli/pull/201) [`fe955aa`](https://github.com/0pilatos0/bitbucket-cli/commit/fe955aa4539a5167d3096e907ad0d0c053eda346) Thanks [@0pilatos0](https://github.com/0pilatos0)! - security: strip ANSI / OSC / control characters from terminal output

  Untrusted strings from the API (PR titles, descriptions, branch names,
  snippet file names, repo descriptions, etc.) are now sanitized before
  being printed by `OutputService`. This blocks terminal-spoofing primitives
  such as OSC-8 hyperlink injection, OSC-0 terminal-title rewrites, and
  CSI cursor / screen-clear sequences. Chalk-generated SGR color codes
  composed by commands continue to render normally. JSON output is
  unchanged.

- [#208](https://github.com/0pilatos0/bitbucket-cli/pull/208) [`3404203`](https://github.com/0pilatos0/bitbucket-cli/commit/3404203516c6b5736767b1ff1734054dd7e76408) Thanks [@0pilatos0](https://github.com/0pilatos0)! - docs(cli): standardize `--help` text coverage across all commands. PR `approve`/`decline`/`ready`/`checkout`, PR `comments edit`/`delete`, PR `reviewers add`/`remove`, snippet `watch`/`unwatch`/`comments delete`/`comments edit`, `auth logout`, and `completion install`/`uninstall` now include multiple realistic examples and (where applicable) `validValues` blocks. `pr merge --strategy` documents the API default. `bb snippet comments add` now also accepts `<message>` as a positional argument for parity with `bb pr comments add`, and its help marks the message as required. A new test guarantees every leaf command exposes an Examples block.

- [#212](https://github.com/0pilatos0/bitbucket-cli/pull/212) [`ff96045`](https://github.com/0pilatos0/bitbucket-cli/commit/ff9604578839e398bdabfd5fbb6c17d19bc93914) Thanks [@0pilatos0](https://github.com/0pilatos0)! - docs: surface `--json <fields>` projection and `--jq` filter throughout README, quickstart, per-command pages, and CLI help

  Adds the `--jq` flag to the README global options, a scripting callout in the
  quickstart, and `--json fields` / `--jq` examples to the highest-traffic command
  pages (`pr list`, `pr view`, `pr create`, `repo list`, `snippet list`). The
  `--jq` description in `bb --help` now includes an inline example, and the
  `reference/json-output.mdx` page gains a before/after shape comparison and three
  additional combined projection + jq patterns.

  No CLI behavior changes — `--json [fields]` and `--jq <expression>` already
  existed; this PR is purely about discoverability.

## 1.14.0

### Minor Changes

- [#176](https://github.com/0pilatos0/bitbucket-cli/pull/176) [`87b68ae`](https://github.com/0pilatos0/bitbucket-cli/commit/87b68ae9c338c84acbed121ffaca67ffa7cadfb8) Thanks [@0pilatos0](https://github.com/0pilatos0)! - feat: add `--json <fields>` projection and `--jq <expression>` filter to JSON output

  Match the `gh` CLI's JSON formatting flags so muscle memory and scripts port over cleanly:
  - `--json [fields]` accepts an optional comma-separated field list (e.g. `--json number,title,author.display_name`). Bare `--json` keeps the existing full-object output for backwards compatibility.
  - `--jq <expression>` runs the JSON output through a [`jq-wasm`](https://www.npmjs.com/package/jq-wasm) embedded jq engine. Requires `--json`.
  - Field projection drops the wrapper around list-style results (e.g. `pullRequests`, `repositories`, `snippets`) and projects per-item, matching `gh` semantics.
  - Dotted paths (`author.display_name`) traverse nested objects.
  - Invalid jq expressions exit non-zero with the underlying jq error.

  Examples:

  ```bash
  bb pr list --json number,title,state
  bb pr list --json author --jq '.[].author.display_name'
  bb pr list --json number,title,state --jq '.[] | select(.state == "OPEN") | .title'
  ```

## 1.13.2

### Patch Changes

- [#169](https://github.com/0pilatos0/bitbucket-cli/pull/169) [`e359340`](https://github.com/0pilatos0/bitbucket-cli/commit/e35934022a4ff7b27a65f6f78e5b04a8bd74d602) Thanks [@0pilatos0](https://github.com/0pilatos0)! - ci: harden workflows and unblock Windows contributors

  Pins Bun and every GitHub Action to explicit versions/SHAs, caches the Bun install directory, adds cancel-in-progress for PR runs, and drops the `grep "0 fail"` hack that could mask real test output. Release no longer tags or publishes until lint, format, and tests all pass, and stops swallowing GitHub Packages publish failures. CI now runs the full test + build on ubuntu, macos, and windows.

  Surface fix while adding the matrix: `ConfigService.getConfigPath()` now uses `posix.join` on simulated non-Windows platforms so path resolution is correct when developers run the tests on Windows.

- [`afa554e`](https://github.com/0pilatos0/bitbucket-cli/commit/afa554e2e2f849aa7475cb0feba57b018523618d) Thanks [@0pilatos0](https://github.com/0pilatos0)! - refactor(cli): extract PR states constant and collapse completion if/else into a map

  Internal-only change — no user-facing behavior change.
  - **`PR_STATES` constant**: The literal list `['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']` was written out three times — once in `pr/list.command.ts` as the option validator, once in `cli.ts` as the `--state` description, and once in the help text's `Valid states`. Lifted to a new `src/types/pr.ts` export so future additions only touch one place.
  - **Tabtab completion**: The `env.prev` dispatch in `cli.ts` was an eight-branch if/else chain hand-maintained next to Commander's command tree. Replaced with a single `ReadonlyMap<parent, subcommands>` table, keeping the special-case `comments` disambiguation (its parent can be `pr` or `snippet`) separate. Same completions, fewer branches to keep in sync.

- [#168](https://github.com/0pilatos0/bitbucket-cli/pull/168) [`9d1122b`](https://github.com/0pilatos0/bitbucket-cli/commit/9d1122b3ae205d96158bb52d56f6457cd9d277e1) Thanks [@0pilatos0](https://github.com/0pilatos0)! - refactor(context): consolidate workspace resolution onto `ContextService`

  Internal cleanup — no behavior change. The standalone `resolveWorkspace()` helper is folded into `IContextService.requireWorkspace()`, so every command that needs workspace-or-repo context now depends on the same service. Snippet and workspace-only repo commands (`repo list` / `repo create` / `repo clone`) are migrated to inject `ContextService` instead of `ConfigService`, and `src/services/workspace-resolver.ts` is removed. Resolves [#146](https://github.com/0pilatos0/bitbucket-cli/issues/146).

- [`7da1646`](https://github.com/0pilatos0/bitbucket-cli/commit/7da1646c1aee8d6503ed2625d18a75688077faca) Thanks [@0pilatos0](https://github.com/0pilatos0)! - refactor(context): drop pointless `new RegExp(/literal/)` wrapping in remote URL parser

  Internal-only change — no behavior change. `ContextService.parseRemoteUrl` constructed its SSH and HTTPS regexes as `new RegExp(/.../).exec(url)`, which wraps an already-compiled regex literal in a second `RegExp` constructor call. Replaced with direct `/regex/.exec(url)` calls.

- [`b525659`](https://github.com/0pilatos0/bitbucket-cli/commit/b5256594b2114e3bd46948db00846b6efc5a7a1a) Thanks [@0pilatos0](https://github.com/0pilatos0)! - refactor(services): drop duplicate types and unnecessary casts

  Internal-only change — no user-facing behavior change. Three small cleanups in `src/services/`:
  - `reviewer.service.ts` redefined its own `RepoContext` interface identical to the canonical one in `src/types/config.ts`. Removed the duplicate and imported the shared type.
  - `extractReviewerUuids` and `buildReviewersUpdateBody` were re-exported from `src/services/index.ts` but only consumed inside `reviewer.service.ts` itself (and the colocated tests, which already import from the module directly). Narrowed the barrel to just `updatePullRequestReviewers`.
  - `coerceVersionCheckIntervalValue(intervalDays as unknown)` in `version.service.ts` cast the argument to `unknown` unnecessarily — the coerce function accepts `unknown` already, and `IConfigService.getValue` returns a typed value.

- [#160](https://github.com/0pilatos0/bitbucket-cli/pull/160) [`20cc179`](https://github.com/0pilatos0/bitbucket-cli/commit/20cc1792145b35d48478251d7a9c9340e0aa8795) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Housekeeping bundle ([#150](https://github.com/0pilatos0/bitbucket-cli/issues/150)):
  - Document why the OAuth default client credentials shipped in the CLI are not a secret leak, so future readers don't rotate them thinking they were exposed.
  - Add a `.npmignore` as belt-and-suspenders alongside the existing `files` whitelist in `package.json`.
  - Replace the fragile substring check that disambiguated `bb snippet comments` from `bb pr comments` during tab completion with a tokenized parent-command lookup. Also enables `list / add / edit / delete` completions for `bb pr comments <TAB>`, which previously offered none.

- [#166](https://github.com/0pilatos0/bitbucket-cli/pull/166) [`d2ffe97`](https://github.com/0pilatos0/bitbucket-cli/commit/d2ffe97b02d1997b0f8f10dd2c6f9ec8ebd0aaa2) Thanks [@0pilatos0](https://github.com/0pilatos0)! - fix(pagination): reject `--limit 0` and other non-positive values instead of silently returning no results

  `parseLimit` previously fell back to the default limit when given `0`, a negative number, or a non-numeric string — except for `collectPages`, which honored `0` by returning an empty array. A user passing `--limit 0` got zero results with no feedback. `parseLimit` now throws a `VALIDATION_INVALID` `BBError` (`--limit must be a positive integer`) for any explicit non-positive or non-finite value. A missing option still returns the fallback. Adds a dedicated `tests/services/pagination.test.ts` covering `parseLimit` and `collectPages`. Resolves [#145](https://github.com/0pilatos0/bitbucket-cli/issues/145).

- [#162](https://github.com/0pilatos0/bitbucket-cli/pull/162) [`a078adc`](https://github.com/0pilatos0/bitbucket-cli/commit/a078adc0b8bc579aeac1cebec03db3e50cfbcb3e) Thanks [@0pilatos0](https://github.com/0pilatos0)! - refactor(bootstrap): collapse DI registrations behind `registerApiClient` and `registerCommand` helpers

  Internal cleanup — no behavior change. `bootstrap.ts` shrinks from ~874 to ~591 lines by extracting two local helpers:
  - `registerApiClient(container, token, ctor)` for generated OpenAPI clients (ConfigService + OAuthService + axios wiring).
  - `registerCommand(container, token, ctor, deps)` for the ~40 commands (and simple services) whose factory is just `resolve → resolve → new Cmd(...)`.

  Adding a new command is now a 3–8 line registration instead of a ~10 line boilerplate block. Resolves [#147](https://github.com/0pilatos0/bitbucket-cli/issues/147).

- [`0ed48dd`](https://github.com/0pilatos0/bitbucket-cli/commit/0ed48dd0d13cfa0a21ce783f0cab5656686adc9c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - fix(snippet): replace `as unknown as` casts in snippet comment commands with real types

  Internal-only change — no user-facing behavior change. The generated `SnippetComment` extends `ModelObject` which carries an `[key: string]: any` index signature, so the surrounding `as unknown as SnippetComment` / `as unknown as Record<string, unknown>` casts in `comments.add`, `comments.edit`, and `comments.list` were load-bearing only because nobody had tried the direct typing. Constructing the request bodies as `SnippetComment` directly and reading response fields without the intermediate record cast keeps the same runtime behaviour while narrowing the places TypeScript is told to look the other way.

- [#167](https://github.com/0pilatos0/bitbucket-cli/pull/167) [`d99b276`](https://github.com/0pilatos0/bitbucket-cli/commit/d99b2768fcb5788c812625ae6212ace3d0470fbb) Thanks [@0pilatos0](https://github.com/0pilatos0)! - refactor(config): split `IConfigService` into `IConfigService` + `ICredentialStore`

  Internal-only change — no user-facing behavior or on-disk format changes. The old `IConfigService` mixed three concerns (app config, basic auth credentials, OAuth token state), forcing every consumer and test mock to depend on the full surface even when they only needed one piece.
  - `IConfigService` now covers app config only: `getConfig`, `getValue`, `setValue`, `getConfigPath`, `clearConfig`.
  - New `ICredentialStore` covers basic + OAuth credentials: `getAuthMethod`, `get/set/clearCredentials`, `get/set/clearOAuthCredentials`, `isOAuthTokenExpired`.
  - `ConfigService` keeps implementing both, so the same JSON file backs both interfaces. A `ServiceTokens.CredentialStore` registration is added as an alias resolving the same singleton, leaving an opening for a future alternative store (e.g. OS keychain) without touching non-auth consumers.
  - Commands and services now inject the narrower dependency they actually use. Test mocks gain `createMockConfigServiceOnly` and `createMockCredentialStoreOnly` factories for tests that only exercise one surface.

  Resolves [#148](https://github.com/0pilatos0/bitbucket-cli/issues/148).

- [#161](https://github.com/0pilatos0/bitbucket-cli/pull/161) [`14f768c`](https://github.com/0pilatos0/bitbucket-cli/commit/14f768c7cca5005173b5ae6dea53e2739bc13a7c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Test infrastructure cleanup ([#149](https://github.com/0pilatos0/bitbucket-cli/issues/149)):
  - Centralize the OAuth-capable mock config service in `tests/setup.ts`; `tests/services/api-client.test.ts` now reuses `createMockConfigService` instead of rolling its own duplicate factories.
  - Track temp dirs created by `tests/services/snippet-files.service.test.ts` and remove them in `afterEach` so `bb-snippet-*` dirs no longer accumulate under `$TMPDIR` across test runs.

- [#165](https://github.com/0pilatos0/bitbucket-cli/pull/165) [`8170770`](https://github.com/0pilatos0/bitbucket-cli/commit/8170770004d69d50410776cc9327380ef3f32725) Thanks [@0pilatos0](https://github.com/0pilatos0)! - chore(tsconfig): tighten type-checking for TypeScript 6
  - Enable `verbatimModuleSyntax`, `isolatedModules`, and `noUncheckedIndexedAccess` for stricter, Bun-aligned type-checking.
  - Replace legacy `bun-types` entry with `bun` (matches the `@types/bun` dependency).
  - Drop `declaration`, `outDir`, and `rootDir` — no-ops under `noEmit: true`, since builds go through `bun build`.

  No runtime behavior change. A handful of internal `string | undefined` sites from regex captures and guaranteed-index array access were narrowed with non-null assertions.

- [#164](https://github.com/0pilatos0/bitbucket-cli/pull/164) [`73e2b24`](https://github.com/0pilatos0/bitbucket-cli/commit/73e2b2433d33f170fee63e75c5fb797d894bb7fd) Thanks [@0pilatos0](https://github.com/0pilatos0)! - chore(deps): upgrade dependencies
  - `axios` 1.13.2 → 1.15.0
  - `commander` 14.0.2 → 14.0.3
  - `@changesets/cli` 2.29.8 → 2.31.0
  - `@changesets/changelog-github` 0.5.2 → 0.6.0
  - `@openapitools/openapi-generator-cli` 2.28.0 → 2.31.1
  - `@types/bun` 1.3.5 → 1.3.12
  - `@types/node` 25.1.0 → 25.6.0
  - `prettier` 3.8.1 → 3.8.3
  - `typescript` 5.9.3 → 6.0.3

  TypeScript 6 migration verified: project already uses `moduleResolution: bundler`, strict mode, and ESM — none of the removed legacy flags or the dropped `node` resolution are in use. `tsc --noEmit`, full test suite (788 tests), and `bun build` all pass.

## 1.13.1

### Patch Changes

- [`071fb12`](https://github.com/0pilatos0/bitbucket-cli/commit/071fb12b248d82dccd10a19972f122f47df031b8) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refresh the generated Bitbucket Cloud API client from the latest spec. Adds a post-generation patch script that dedupes duplicate enum declarations and corrects `PipelineSelector.type` optionality so the generated output type-checks. Call-site adjustments only (no user-facing behavior change): the renamed OpenAPI request-body parameters (`body` → `pullrequest` / `pullrequestComment` / `pullrequestMergeParameters` / `repository` / `snippetComment`) are now used, and `Participant.state`'s new nullable type is coerced where consumed.

## 1.13.0

### Minor Changes

- [`07ff5ac`](https://github.com/0pilatos0/bitbucket-cli/commit/07ff5ac0ca025b571a84995aaf5c10f60880d9ce) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add support for Bitbucket Default Reviewers (closes #139).
  - New `bb repo default-reviewers list|add|remove` commands to inspect and manage the default reviewers of a repository. `list` shows the effective set (repo-level plus project-inherited) by default; pass `--direct` for only repo-level entries. `remove` requires `--yes` to confirm.
  - `bb pr create` gains opt-in support for default reviewers:
    - `--default-reviewers` fetches and attaches the repository's effective default reviewers (matching the web UI behavior).
    - `--reviewer <username>` (repeatable) adds explicit reviewers independent of the defaults.
    - `--no-default-reviewers` skips defaults when the config key enables them.
    - The PR author is automatically excluded from the reviewer list.
  - New config key `prCreateIncludeDefaultReviewers` (boolean, default `false`) makes `--default-reviewers` the default behavior on `bb pr create`.

### Patch Changes

- [#156](https://github.com/0pilatos0/bitbucket-cli/pull/156) [`14e75c6`](https://github.com/0pilatos0/bitbucket-cli/commit/14e75c6af262ff1a70fe8eb095d942ec083d7abf) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Harden PR commands:
  - `bb pr view`, `bb pr activity`, `bb pr merge`, and `bb pr checks` now validate `<id>` as an integer and fail fast with a clear `--id must be a valid integer` error instead of silently passing `NaN` to the Bitbucket API.
  - `bb pr activity --type` now rejects unknown activity types (e.g. `--type commetn`) with a `--type must be one of: …` error instead of silently returning zero results.
  - Removed the redundant local `--json` flag on `bb pr checks`; use the global `--json` option instead.

- [#152](https://github.com/0pilatos0/bitbucket-cli/pull/152) [`153f05d`](https://github.com/0pilatos0/bitbucket-cli/commit/153f05d9513e2c8bdbaf92b8b7a6485b612ddea8) Thanks [@0pilatos0](https://github.com/0pilatos0)! - `bb pr comments delete` now requires `--yes` to confirm deletion, matching the guardrail on other destructive commands (`bb repo delete`, `bb snippet delete`, `bb snippet comments delete`).

- [#153](https://github.com/0pilatos0/bitbucket-cli/pull/153) [`15373c5`](https://github.com/0pilatos0/bitbucket-cli/commit/15373c50dd806c0f314f5191a9edf665cc2ba412) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Redact `access_token`, `refresh_token`, and other token-bearing fields from `DEBUG=true` HTTP response logs so OAuth secrets no longer leak into terminal output or CI logs when debugging.

- [#155](https://github.com/0pilatos0/bitbucket-cli/pull/155) [`6a1d1e2`](https://github.com/0pilatos0/bitbucket-cli/commit/6a1d1e28a2b05d07928443d18479ea4496bf5913) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Validate `bb pr merge --strategy` locally against the allowed merge strategies (`merge_commit`, `squash`, `fast_forward`, `squash_fast_forward`, `rebase_fast_forward`, `rebase_merge`). Invalid values now fail fast with a helpful `--strategy must be one of: …` message instead of surfacing as an opaque Bitbucket API error.

## 1.12.0

### Minor Changes

- [#135](https://github.com/0pilatos0/bitbucket-cli/pull/135) [`43481c1`](https://github.com/0pilatos0/bitbucket-cli/commit/43481c10c4ff864b2895577a2ef3daa5e122a16b) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add snippet command group with full CRUD support for Bitbucket snippets.

  New commands:
  - `bb snippet list` — list workspace snippets, optional `--role` filter (`owner`, `contributor`, `member`)
  - `bb snippet view <id>` — view snippet details; `--file <name>` prints one file, `--files` prints all
  - `bb snippet create` — create snippets via `multipart/form-data`, uploading one or more `--file` arguments as the snippet body
  - `bb snippet edit <id>` — update title/visibility (JSON PUT) or replace/add files (multipart PUT) via `--file`
  - `bb snippet delete <id>` — delete snippets (requires `--yes`)
  - `bb snippet watch <id>` / `bb snippet unwatch <id>` — manage snippet watching
  - `bb snippet comments list | add | edit | delete` — full comments CRUD

  All commands support `--json` output and workspace resolution via `--workspace` or the `defaultWorkspace` config key.

  Internal refactor: a shared `resolveWorkspace()` helper now backs every
  workspace-scoped command (snippet + `repo list` / `repo create` / `repo clone`), removing several copies of the same fallback logic.

## 1.11.1

### Patch Changes

- [#137](https://github.com/0pilatos0/bitbucket-cli/pull/137) [`ef9a3c9`](https://github.com/0pilatos0/bitbucket-cli/commit/ef9a3c92010266b1a182ec0772423a0657a854c1) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix documentation inaccuracies, remove bloat, and improve clarity across docs site
  - Fix hardcoded version 1.4.0 in Head.astro structured data (now reads from package.json)
  - Remove stale meta keywords tag (ignored by search engines since 2009)
  - Add missing `lastVersionCheck` config key to reference docs
  - Fix incorrect API token scope names in CI/CD and AI agents guides
  - Add warning about misleading `--app-password` flag name in auth docs
  - Add prominent caution about `--mine` filtering by reviewer, not author
  - Clarify Bun runtime requirement in README (installed via npm, runs on Bun)
  - Document built-in retry logic (3x exponential backoff on 429/502/503/504)
  - Document automatic OAuth token refresh behavior
  - Improve DEBUG environment variable description
  - Fix `repo delete --yes` docs (not an interactive prompt, flag is required)
  - Remove generic "Team Conventions" section from AI agents guide
  - Trim scripting guide (remove 2 complex examples and Python/Node.js sections)
  - Replace padding GitHub vs Bitbucket CLI comparison table in FAQ
  - Update stale version numbers in example notification output

## 1.11.0

### Minor Changes

- [`71ac4b0`](https://github.com/0pilatos0/bitbucket-cli/commit/71ac4b0e204aca4f9ff2cb5517a40fbb573dd4ef) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add OAuth 2.0 authentication support
  - `bb auth login` now opens the browser for OAuth authorization by default
  - API token auth remains available via `bb auth login -u <user> -p <token>` or `--app-password`
  - OAuth tokens refresh automatically when expired
  - Custom OAuth consumers supported via `--client-id` and `--client-secret`
  - `bb auth status` shows authentication method and token expiry
  - `bb auth logout` revokes OAuth tokens server-side
  - `bb auth token` outputs the active bearer or basic token

## 1.10.1

### Patch Changes

- [#133](https://github.com/0pilatos0/bitbucket-cli/pull/133) [`b1a1d7a`](https://github.com/0pilatos0/bitbucket-cli/commit/b1a1d7a064e4508363cec6214919344486a7d937) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Remove unsafe `as unknown as` type casts in reviewer add/remove commands and extract shared reviewer update logic into a reusable service

## 1.10.0

### Minor Changes

- [#131](https://github.com/0pilatos0/bitbucket-cli/pull/131) [`ada0739`](https://github.com/0pilatos0/bitbucket-cli/commit/ada0739fc28c9d2115dff69cdcfe47a621a5ee64) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add automatic retry with exponential backoff for rate-limited (429) and transient server errors (502/503/504)

### Patch Changes

- [#130](https://github.com/0pilatos0/bitbucket-cli/pull/130) [`ddea45e`](https://github.com/0pilatos0/bitbucket-cli/commit/ddea45e3fe072ccd6448ee374fa7d81d00ba9da0) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix silent error swallowing in runCommand: ensure process.exitCode is always set on failure and log container resolution errors

## 1.9.1

### Patch Changes

- [#124](https://github.com/0pilatos0/bitbucket-cli/pull/124) [`322ef55`](https://github.com/0pilatos0/bitbucket-cli/commit/322ef55ce4b03c1dfbc3d8609ad21a4a052d1cec) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Expand test coverage for delete/edit comment and reviewer list/add/remove commands

- [#123](https://github.com/0pilatos0/bitbucket-cli/pull/123) [`f73e86e`](https://github.com/0pilatos0/bitbucket-cli/commit/f73e86e9976bce8ed3137151d496a1d0f26b31bb) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Strengthen option validation: add NaN checks for numeric IDs in 6 PR subcommands, validate --state enum in list command, and require --name in repo create command

## 1.9.0

### Minor Changes

- [#94](https://github.com/0pilatos0/bitbucket-cli/pull/94) [`db2af3f`](https://github.com/0pilatos0/bitbucket-cli/commit/db2af3ffe41baacc888644a0b6e432a91b0d5948) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add a `--mine` flag to `bb pr list` so you can filter pull requests where the
  authenticated user is assigned as a reviewer.

### Patch Changes

- [`322b99f`](https://github.com/0pilatos0/bitbucket-cli/commit/322b99f0ec3f41ebe5ecba2cf1a23fe1bff2f87b) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Comprehensive documentation fixes: correct merge strategies (all 6 now listed),
  fix broken jq examples in CI/CD and scripting guides, add missing DEBUG env var,
  enumerate activity type filter values, expand FAQ feature list, restructure JSON
  output reference around 5 output patterns, standardize auth scope naming, add
  macOS date fallbacks, fix error handling redirects, clarify --mine reviewer
  filtering, and align config output format across pages.

- [`2f5dd89`](https://github.com/0pilatos0/bitbucket-cli/commit/2f5dd891c71894afd1509021cb85bfe4e0026bc3) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Rewrite AI agent integration guide: add copy-paste quick start for Claude Code,
  opencode, Cursor, and Windsurf; modernize skill file with dynamic context
  injection and proper frontmatter; add realistic multi-step workflow examples,
  token scope reference, security guidance, and expanded troubleshooting.

## 1.8.4

### Patch Changes

- [`f59f846`](https://github.com/0pilatos0/bitbucket-cli/commit/f59f846b6dbb2ac0a9f0a005fc094134c8a0d422) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add color support to CLI help text with bold headers, dim examples, and cyan values. Respects --no-color flag and NO_COLOR environment variable.

- [`eb1e5cb`](https://github.com/0pilatos0/bitbucket-cli/commit/eb1e5cbddd99577008b7cf998ed290202284a7ca) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add usage examples, valid option values, defaults, and environment variable
  documentation to all CLI command help text.

## 1.8.3

### Patch Changes

- [#117](https://github.com/0pilatos0/bitbucket-cli/pull/117) [`c3d7e63`](https://github.com/0pilatos0/bitbucket-cli/commit/c3d7e63a6a8e0b91de71948045a484882c3001d7) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Refine API response parsing by adding shared typed helpers for links,
  diffstats, and pull request activity payloads. This removes command-level
  `any` casts in PR/repo commands and adds focused tests for the new parsers.

## 1.8.2

### Patch Changes

- [#115](https://github.com/0pilatos0/bitbucket-cli/pull/115) [`436a6ee`](https://github.com/0pilatos0/bitbucket-cli/commit/436a6eeb60459f0956aae5dc319d4659b206963d) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix `bb completion install` path errors in published builds by externalizing
  `tabtab` during bundling so shell script templates are resolved from runtime
  `node_modules` instead of CI-only absolute paths.

## 1.8.1

### Patch Changes

- [#112](https://github.com/0pilatos0/bitbucket-cli/pull/112) [`3022e04`](https://github.com/0pilatos0/bitbucket-cli/commit/3022e04346bde4d01bbd9195a4b1aad7b93aa9f0) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Emit structured JSON errors to stderr when `--json` is enabled, including typed error codes for command validation and config failures. This makes scripting more reliable while preserving non-zero exits and existing human-readable error output in non-JSON mode.

- [#107](https://github.com/0pilatos0/bitbucket-cli/pull/107) [`4cb0e33`](https://github.com/0pilatos0/bitbucket-cli/commit/4cb0e33456af3387e60121885c73af3bbfeba460) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Resolve the `-w` short-flag collision in `bb pr diff` by making `--web`
  long-form only, keeping `-w` consistently reserved for global
  `--workspace`.

- [#110](https://github.com/0pilatos0/bitbucket-cli/pull/110) [`f995668`](https://github.com/0pilatos0/bitbucket-cli/commit/f995668d1720990fa972ccf358c6b4245f0f0843) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix `bb pr diff --web --json` to return a Bitbucket web diff URL instead of
  an API endpoint URL.

- [#106](https://github.com/0pilatos0/bitbucket-cli/pull/106) [`dafd375`](https://github.com/0pilatos0/bitbucket-cli/commit/dafd375496d67ca8cc5d2c7587220d46785dbc7b) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix `bb auth logout` and failed `bb auth login` cleanup to remove only
  authentication fields (`username` and `apiToken`) while preserving other
  configuration values.

- [#108](https://github.com/0pilatos0/bitbucket-cli/pull/108) [`30c1b10`](https://github.com/0pilatos0/bitbucket-cli/commit/30c1b10512fff4fdc468d445bfa40c9d94e039e3) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix Windows config path resolution to store `config.json` in `%APPDATA%\bb` by default, with a home-directory fallback when `APPDATA` is unavailable. This aligns runtime behavior with the documentation.

- [#113](https://github.com/0pilatos0/bitbucket-cli/pull/113) [`63bba51`](https://github.com/0pilatos0/bitbucket-cli/commit/63bba51e0235a9a203ff679c6e1303ff6ee8e407) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Honor `--limit` across paginated PR and repository list commands, including PR activity and PR comments. Also improve `bb pr diff` and `bb pr edit` auto-detection so they can find matching pull requests across multiple pages.

## 1.8.0

### Minor Changes

- [#105](https://github.com/0pilatos0/bitbucket-cli/pull/105) [`1ea1993`](https://github.com/0pilatos0/bitbucket-cli/commit/1ea199385a2452b32f5a21bd73578c4f2dcb4fa0) Thanks [@AlexSuprun](https://github.com/AlexSuprun)! - Add inline comment support to `bb pr comments add` with `--file`, `--line-to`, and `--line-from` flags

### Patch Changes

- [#103](https://github.com/0pilatos0/bitbucket-cli/pull/103) [`c8b804f`](https://github.com/0pilatos0/bitbucket-cli/commit/c8b804f51d8c42ef4e196e5a1824c90fbb1807a2) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix `bb config set` to parse and validate typed configuration values so
  `skipVersionCheck` and `versionCheckInterval` are stored and returned as boolean
  and number values. Add backward-compatible handling for legacy string values in
  version checks and document typed config behavior.

## 1.7.1

### Patch Changes

- [`77149d5`](https://github.com/0pilatos0/bitbucket-cli/commit/77149d553a3571d26594f712a06a784299e25f50) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix release publishing CI by wiring npm authentication for the reusable publish workflow and manual publish runs.

## 1.7.0

### Minor Changes

- [#93](https://github.com/0pilatos0/bitbucket-cli/pull/93) [`4180b37`](https://github.com/0pilatos0/bitbucket-cli/commit/4180b37b739d59c9cb4572d6c4d6e12f446d98c0) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Normalize CLI output behavior by adding global JSON support to all commands,
  introducing global `--no-color` handling, and routing command formatting through
  `IOutputService` helpers instead of direct `chalk` usage.

### Patch Changes

- [#90](https://github.com/0pilatos0/bitbucket-cli/pull/90) [`11d8300`](https://github.com/0pilatos0/bitbucket-cli/commit/11d8300d9a0bdbd7ef44fc98a47aca96ab596628) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Centralize CLI command execution and error handling.

- [#88](https://github.com/0pilatos0/bitbucket-cli/pull/88) [`c175766`](https://github.com/0pilatos0/bitbucket-cli/commit/c175766ab07c798ff87a648982508a28fb68d1f9) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Remove unused legacy modules and consolidate helpers.

## 1.6.0

### Minor Changes

- [#77](https://github.com/0pilatos0/bitbucket-cli/pull/77) [`ac2ee09`](https://github.com/0pilatos0/bitbucket-cli/commit/ac2ee0915052ffd5531c95929b17f0ab1696f683) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add a pull request checks command to show CI/CD status.

## 1.5.0

### Minor Changes

- [#75](https://github.com/0pilatos0/bitbucket-cli/pull/75) [`e54847f`](https://github.com/0pilatos0/bitbucket-cli/commit/e54847f2a3ec1bb5514e334359e04d8881f51c54) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Migrate to generated axios API client

  This is a significant internal refactoring that migrates the CLI from manual API types to a fully generated axios-based API client:

  **Changes:**
  - Switch OpenAPI generator from `typescript-fetch` to `typescript-axios`
  - Generate API client from Bitbucket OpenAPI spec (54,302 lines of generated code)
  - Remove manual type definitions (`src/types/api.ts`)
  - Remove Result pattern and replace with standard Promises
  - Delete repository layer (`src/repositories/`)
  - Delete custom HTTP client (`src/services/http.client.ts`)
  - Update all 32+ commands to use generated APIs
  - Fix all TypeScript errors (0 errors)
  - Update all 298 tests to work with new architecture
  - Update documentation (CONTRIBUTING.md, AGENTS.md)

  **Technical Details:**
  - Collections returned as `Set<T>` are converted to arrays using `Array.from()`
  - API request bodies include required `type` fields
  - Uses axios interceptors for authentication and error handling
  - All services now use standard Promise-based error handling

  Closes #53

## 1.2.0

### Minor Changes

- [#70](https://github.com/0pilatos0/bitbucket-cli/pull/70) [`4690ea8`](https://github.com/0pilatos0/bitbucket-cli/commit/4690ea81c95ea0bf0a6ac039a3d95be445fb0bd0) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add --no-truncate option to `bb pr comments list` command to show full comment content without truncation

- [#73](https://github.com/0pilatos0/bitbucket-cli/pull/73) [`f06609b`](https://github.com/0pilatos0/bitbucket-cli/commit/f06609b1e174c45c6010d2d46ae0bc119ebb6f76) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add automatic update notifications that check npm registry for new versions when running the bare `bb` command. Includes configurable options to disable notifications or change check frequency.

### Patch Changes

- [#74](https://github.com/0pilatos0/bitbucket-cli/pull/74) [`ad919f0`](https://github.com/0pilatos0/bitbucket-cli/commit/ad919f03396397daa1be8bc513d4b281f85432fe) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix Starlight social config format in documentation site. Changed from array format to object format to match newer Starlight version requirements.

## 1.4.0

### Minor Changes

- [#61](https://github.com/0pilatos0/bitbucket-cli/pull/61) [`b17b3fe`](https://github.com/0pilatos0/bitbucket-cli/commit/b17b3fe77e592fdae7f5f43274cb619a2f625c2b) Thanks [@John](https://github.com/John)! - Enhance `bb pr view` command with additional PR metadata

  The `bb pr view` command now displays more comprehensive pull request information:
  - **Closer/Merger information**: Shows who closed or merged the PR (when not OPEN)
  - **Merge commit hash**: Displays the merge commit for merged PRs
  - **Close source branch indicator**: Shows whether the source branch will be closed on merge
  - **Commit hashes**: Shows source and destination commit SHAs
  - **Improved reviewer states**: Now distinguishes between "approved", "changes_requested", and "pending"
  - **Visual improvements**: Added separators and colorized branch names for better readability

  Example output:

  ```
  #42 Fix login authentication [OPEN]
  ────────────────────────────────────────────────────────────
  Branch:   feature/fix-auth → main
  Commits:  a1b2c3d → e4f5g6h
   Doe
  Close Src: ✓ (close source branch on merge)
  Activity: 5 comments · 2 tasks

  Reviewers:
    ✓ Alice Smith approved
    ✗ Bob Johnson changes requested
    ○ Carol White pending
  ```

- [#67](https://github.com/0pilatos0/bitbucket-cli/pull/67) [`03edd17`](https://github.com/0pilatos0/bitbucket-cli/commit/03edd17750d3abd4e15dea6ffaa9f30f903c609e) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add PR Reviewers Management commands

  New commands for managing reviewers on pull requests to enable reviewer assignment and management from CLI:
  - **`bb pr reviewers add <id> <username>`** - Add a reviewer to a pull request by username
  - **`bb pr reviewers remove <id> <username>`** - Remove a reviewer from a pull request by username
  - **`bb pr reviewers list <id>`** - List all reviewers on a pull request

  Example usage:

  ```bash
  # Add a reviewer to PR #123
  bb pr reviewers add 123 johndoe

  # Remove a reviewer from PR #123
  bb pr reviewers remove 123 johndoe

  # List all reviewers on PR #123
  bb pr reviewers list 123
  ```

  Features:
  - Supports `--json` flag for programmatic consumption
  - Automatically looks up user UUID from username via `/users/{username}` endpoint
  - Uses UUID for all reviewer comparisons (not deprecated username field)
  - Displays reviewers in a formatted table (display name and account ID)
  - Shows helpful message when no reviewers are assigned

  Note: Due to Bitbucket Cloud GDPR changes, the `username` field is deprecated. The commands use UUID for identification and display `account_id` in list output.

### Patch Changes

- [#63](https://github.com/0pilatos0/bitbucket-cli/pull/63) [`a5c96e8`](https://github.com/0pilatos0/bitbucket-cli/commit/a5c96e8e85839ace0544b23844df456b931dafaa) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add Bun runtime check and update documentation
  - Added runtime check in `src/index.ts` to provide clear error message when CLI is run with Node.js instead of Bun
  - Updated `package.json` engines field from `node: ">=20"` to `bun: ">=1.0"`
  - Updated all documentation to clarify that Bun runtime is required to execute the CLI
  - Updated CI/CD examples to use Bun images and installation steps
  - Updated troubleshooting guide to check `bun --version` instead of `node --version`

- [#65](https://github.com/0pilatos0/bitbucket-cli/pull/65) [`6e54f6b`](https://github.com/0pilatos0/bitbucket-cli/commit/6e54f6b544793aeadd945a29b21a34f21d5cb526) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix PR comments list showing "Unknown" author and empty content for deleted comments
  - Fixed author field mapping: API returns user data under `user` field (not `author`), and uses `nickname` instead of `username`
  - Deleted comments now display "[deleted]" instead of blank content

## 1.3.1

### Patch Changes

- [#58](https://github.com/0pilatos0/bitbucket-cli/pull/58) [`923089b`](https://github.com/0pilatos0/bitbucket-cli/commit/923089b92c6d30941449a3f593df8558f4efce1d) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Update dependencies for CLI and docs tooling.

## 1.3.0

### Minor Changes

- [#56](https://github.com/0pilatos0/bitbucket-cli/pull/56) [`b3a9593`](https://github.com/0pilatos0/bitbucket-cli/commit/b3a95931cde1b682dd8cf0ae2343389be548dcb1) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add pull request activity command for history tracking.

- [#54](https://github.com/0pilatos0/bitbucket-cli/pull/54) [`6399250`](https://github.com/0pilatos0/bitbucket-cli/commit/6399250339d00bd83d0ea09b10fbdb407f6ff8a5) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add draft pull request support, including a ready command and draft indicators.

## 1.2.0

### Minor Changes

- [#52](https://github.com/0pilatos0/bitbucket-cli/pull/52) [`5e66281`](https://github.com/0pilatos0/bitbucket-cli/commit/5e66281d9f94b61d53f399084aa02e9a4aaab05e) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add PR comments management feature (issue #44)

  Implemented commands:
  - `bb pr comments list <id>` - List comments on a PR
  - `bb pr comments add <id> <message>` - Add a comment to a PR
  - `bb pr comments edit <comment-id> <message>` - Edit a comment
  - `bb pr comments delete <comment-id>` - Delete a comment

### Patch Changes

- [#38](https://github.com/0pilatos0/bitbucket-cli/pull/38) [`58ce559`](https://github.com/0pilatos0/bitbucket-cli/commit/58ce559b93d93e2ddac5dcae4622b28f40775d55) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add AI Agent Integration guide for Claude Code

  New documentation at `/guides/ai-agents/` that helps users set up a Claude Code skill for the Bitbucket CLI. The guide includes:
  - Complete, copy-paste ready skill file
  - Explanation of how skills work (frontmatter, allowed-tools, instructions)
  - Example conversations showing natural language interactions
  - Customization tips for encoding team conventions
  - Troubleshooting section for common issues

- [#50](https://github.com/0pilatos0/bitbucket-cli/pull/50) [`7f1458a`](https://github.com/0pilatos0/bitbucket-cli/commit/7f1458a1c979a8dfb742603ce53c2b7b9dd6d452) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix approve/decline PR commands failing with Bad Request error

  Bug fix for issue #41:
  - Fixed `approve()` method to send empty JSON object `{}` as request body
  - Fixed `decline()` method to send empty JSON object `{}` as request body
  - Enhanced mock HTTP client to capture and verify request bodies in tests
  - Added tests to verify approve/decline send correct body format

  The Bitbucket Cloud API requires POST requests to approve/decline endpoints to have a request body. Previously, the body was `undefined`, causing 400 Bad Request errors.

- [#51](https://github.com/0pilatos0/bitbucket-cli/pull/51) [`03d4ec9`](https://github.com/0pilatos0/bitbucket-cli/commit/03d4ec9b5ee45b71b11c99992bafd279913dce98) Thanks [@0pilatos0](https://github.com/0pilatos0)! - This fixes \`Invalid pagelen\` error when running \`bb pr diff\` without a PR ID.

  The issue was that command was requesting \`pagelen=100\` which exceeds Bitbucket Cloud's maximum of 50 for pull requests.

  **Changes:**
  - Added \`src/constants.ts\` with API pagination limits
  - Added validation to \`PullRequestRepository.list()\` to cap limit at 50
  - Fixed \`diff.command.ts\` to use \`DEFAULT_PAGELEN.PULL_REQUESTS\` (25)
  - Fixed \`edit.command.ts\` to use explicit default limit
  - Added tests for pagelen validation

  **Testing:**
  - All 432 tests pass
  - TypeScript linter passes

  Fixes #42

- [#39](https://github.com/0pilatos0/bitbucket-cli/pull/39) [`7d1ad4e`](https://github.com/0pilatos0/bitbucket-cli/commit/7d1ad4ebfb6b9df8f18dcd5a3aefb7fb1355fdd6) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add comprehensive test coverage for API client, completion command, and base command

  Improvements to test infrastructure:
  - Added `tests/api/client.test.ts` with 397 lines of tests for the API client
  - Added `tests/commands/completion.test.ts` with 179 lines of completion command tests
  - Added `tests/core/base-command.test.ts` with 280 lines of base command tests
  - Enhanced `tests/repositories/pullrequest.repository.test.ts` with 50 additional lines
  - Enhanced `tests/services/http.client.test.ts` with 151 additional lines
  - Updated `src/api/client.ts` with minor improvements (+5 lines)

  Total: 1060 test additions and improvements

## 1.1.0

### Minor Changes

- [#36](https://github.com/0pilatos0/bitbucket-cli/pull/36) [`c470d86`](https://github.com/0pilatos0/bitbucket-cli/commit/c470d86ac90a8b80101a6d8a2e32e398b27ea1e9) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb pr edit` command to edit pull request title and description
  - Update title with `--title` / `-t` flag
  - Update description with `--body` / `-b` flag
  - Read description from file with `--body-file` / `-F` flag
  - Auto-detect PR from current branch when ID is omitted
  - Support JSON output with `--json` flag

### Patch Changes

- [#34](https://github.com/0pilatos0/bitbucket-cli/pull/34) [`8613233`](https://github.com/0pilatos0/bitbucket-cli/commit/861323343607f7ea62dada578df0de2f89e06fe2) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix "Body already used" error when API requests fail (e.g., `pr approve`, `pr decline`)

## 1.0.0

### Major Changes

- [#29](https://github.com/0pilatos0/bitbucket-cli/pull/29) [`df9a3e7`](https://github.com/0pilatos0/bitbucket-cli/commit/df9a3e76013b16a171d8ccb52ba41242dc19e732) Thanks [@0pilatos0](https://github.com/0pilatos0)! - **BREAKING CHANGE**: Migrate from app passwords to API tokens

  As of September 9, 2025, Bitbucket has deprecated app passwords in favor of API tokens. All existing app passwords will be disabled on June 9, 2026.

  ## Breaking Changes
  - Configuration field `appPassword` renamed to `apiToken`
  - Environment variable `BB_APP_PASSWORD` renamed to `BB_API_TOKEN`
  - All references to "app password" updated to "API token" in docs and CLI output

  ## Migration Guide

  After upgrading, users will need to:
  1. Create a new API token at https://bitbucket.org/account/settings/api-tokens/
  2. Re-authenticate using `bb auth login -u your-username -p your-api-token`

  The authentication mechanism (HTTP Basic Auth) remains unchanged - only the terminology and configuration field names have changed.

  ## Documentation Updates
  - Updated authentication guide with API token creation instructions
  - Updated all command documentation references
  - Added deprecation notices about app passwords

### Minor Changes

- [#30](https://github.com/0pilatos0/bitbucket-cli/pull/30) [`dc169ff`](https://github.com/0pilatos0/bitbucket-cli/commit/dc169fff1211b279f4aadb025a893a4ae22c7544) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add `bb pr diff` command to view pull request diffs from the CLI

  Implements issue #20 by adding a new `bb pr diff` command that allows users to view pull request diffs directly from the command line without opening the web interface.

  Features:
  - View full unified diff for a specified PR or current branch
  - `--stat` flag to show diffstat (files changed, insertions, deletions)
  - `--name-only` flag to show only names of changed files
  - `--color` flag to control colored output (auto, always, never)
  - `--web` flag to open PR diff in web browser
  - Automatic PR detection based on current git branch when no ID provided
  - Full unit test coverage for command and repository methods
  - Supports all global options (--workspace, --repo, --json)

### Patch Changes

- [#26](https://github.com/0pilatos0/bitbucket-cli/pull/26) [`d3e14e2`](https://github.com/0pilatos0/bitbucket-cli/commit/d3e14e2820d3da314dd4d7dcddbd33a00a67ae8c) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Comprehensive documentation improvements addressing #25
  - Add missing global options (--workspace, --repo, --json) to all command documentation
  - Fix config key naming inconsistency (defaultWorkspace → workspace)
  - Document all available config keys (username, appPassword, workspace, repo)
  - Add detailed explanations for auth command behavior and requirements
  - Enhance command examples with more use cases
  - Add comprehensive repository context resolution guide
  - Fix Node.js version requirement (v18+ → v20+)
  - Add notes about command behavior (e.g., PR checkout branch naming)
  - Document JSON output support across all commands
  - Add security warnings and best practices throughout

## 0.3.2

### Patch Changes

- [#22](https://github.com/0pilatos0/bitbucket-cli/pull/22) [`5fa1bf3`](https://github.com/0pilatos0/bitbucket-cli/commit/5fa1bf3ac7a182e8bf810001db4ec08438d505fa) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix commands not displaying error messages when validation fails. Commands now properly show error messages and exit with code 1 when required arguments are missing or validation fails.

## 0.3.1

### Patch Changes

- [#18](https://github.com/0pilatos0/bitbucket-cli/pull/18) [`e7970f0`](https://github.com/0pilatos0/bitbucket-cli/commit/e7970f07b676d66a975e9d02970f3446d02fd182) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add npm trusted publisher workflow for secure automated releases
  - New `publish.yml` workflow triggered on GitHub release events
  - Uses OIDC trusted publishing (no NPM_TOKEN secret required)
  - Improved security: no long-lived tokens needed for npm publishing

## 0.3.0

### Minor Changes

- [#6](https://github.com/0pilatos0/bitbucket-cli/pull/6) [`7201f22`](https://github.com/0pilatos0/bitbucket-cli/commit/7201f2214109801f6de3921a87955123aa08a4cb) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add shell completion support for bash, zsh, and fish
  - New `bb completion install` command to set up tab completion
  - New `bb completion uninstall` command to remove completions
  - Completes commands, subcommands, and options
  - Auto-detects shell type during installation

### Patch Changes

- [#12](https://github.com/0pilatos0/bitbucket-cli/pull/12) [`852f0a3`](https://github.com/0pilatos0/bitbucket-cli/commit/852f0a34d36995f7b59aef8f3dadb07c800afb3d) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Improve login command feedback on authentication failure
  - Display error message when authentication fails instead of silently exiting
  - Users now see "Authentication failed: <reason>" when credentials are invalid
  - Helps users debug issues with invalid or expired tokens

- [#3](https://github.com/0pilatos0/bitbucket-cli/pull/3) [`f3a85cc`](https://github.com/0pilatos0/bitbucket-cli/commit/f3a85cc011f271c6a7db98bdb82e61bac120d707) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Add contribution guidelines and changeset enforcement
  - Added CONTRIBUTING.md with development setup, workflow, and release process
  - Added GitHub Action to require changesets on PRs (skips docs-only changes)

- [#14](https://github.com/0pilatos0/bitbucket-cli/pull/14) [`f682af6`](https://github.com/0pilatos0/bitbucket-cli/commit/f682af67254e02e547b363c5b9d7e68f1fda48f7) Thanks [@0pilatos0](https://github.com/0pilatos0)! - fix: prevent test pollution from process.exitCode set in command error handlers

  Commands that set `process.exitCode = 1` on error were causing false test failures.
  The exit code persisted across test files, making `bun test` exit with code 1 even
  when all 344 tests passed. This fix skips setting the exit code when `NODE_ENV=test`.

- [#8](https://github.com/0pilatos0/bitbucket-cli/pull/8) [`c0cd7f0`](https://github.com/0pilatos0/bitbucket-cli/commit/c0cd7f0d8d6ec57bd79faeaefa435d6f96623f14) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Fix workspace option conflict between global and subcommand options
  - Global `-w/--workspace` and `-r/--repo` options now work correctly with all subcommands
  - Added `withGlobalOptions` helper to properly merge CLI options
  - Fixes issue where `bb repo list -w workspace` would fail with "No workspace specified"

## 0.2.0

### Minor Changes

- [`0da57d4`](https://github.com/0pilatos0/bitbucket-cli/commit/0da57d4f65ef1b4fd335c1c0b781579364d22a1f) Thanks [@0pilatos0](https://github.com/0pilatos0)! - Initial release with full CLI functionality
  - Authentication: login, logout, status, token commands
  - Repository management: clone, create, list, view, delete
  - Pull request operations: create, list, view, merge, approve, decline, checkout
  - Configuration management: get, set, list
  - Global options: --json output, --workspace, --repo flags
  - Enterprise architecture with dependency injection

All notable changes to this project will be documented in this file.

## [0.1.0] - Initial Release

### Added

- Initial CLI scaffold with Commander.js
- Enterprise architecture with dependency injection and command pattern
- Authentication commands: `bb auth login`, `bb auth logout`, `bb auth status`, `bb auth token`
- Repository commands: `bb repo clone`, `bb repo create`, `bb repo list`, `bb repo view`, `bb repo delete`
- Pull request commands: `bb pr create`, `bb pr list`, `bb pr view`, `bb pr merge`, `bb pr approve`, `bb pr decline`, `bb pr checkout`
- Configuration commands: `bb config get`, `bb config set`, `bb config list`
- Global options: `--json`, `--workspace`, `--repo`
- Comprehensive test coverage
