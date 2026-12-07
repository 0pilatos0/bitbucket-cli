/**
 * Completion commands tests
 */

import { describe, it, expect, beforeEach, mock } from 'bun:test';
import { InstallCompletionCommand } from '../../src/commands/completion/install.command.js';
import { UninstallCompletionCommand } from '../../src/commands/completion/uninstall.command.js';
import { PrintCompletionCommand } from '../../src/commands/completion/print.command.js';
import { renderCompletionScript } from '../../src/completion-install.js';
import { createMockOutputService } from '../setup.js';
import type { CommandContext } from '../../src/core/interfaces/commands.js';
import { BBError, ErrorCode } from '../../src/types/errors.js';

describe('Completion Commands', () => {
  let output: ReturnType<typeof createMockOutputService>;
  let mockInstall: ReturnType<typeof mock>;
  let mockUninstall: ReturnType<typeof mock>;

  beforeEach(() => {
    output = createMockOutputService();
    mockInstall = mock(() => Promise.resolve());
    mockUninstall = mock(() => Promise.resolve());
  });

  describe('InstallCompletionCommand', () => {
    it('should have correct name', () => {
      const command = new InstallCompletionCommand(output, mockInstall);

      expect(command.name).toBe('install');
      expect(typeof command.name).toBe('string');
    });

    it('should have description', () => {
      const command = new InstallCompletionCommand(output, mockInstall);

      expect(command.description).toBe('Install shell completions');
      expect(typeof command.description).toBe('string');
    });

    it('should install completion for bb', async () => {
      const command = new InstallCompletionCommand(output, mockInstall);
      const context: CommandContext = { globalOptions: {} };

      await command.execute(undefined, context);

      expect(mockInstall).toHaveBeenCalledWith({
        name: 'bb',
        completer: 'bb',
      });
      expect(mockInstall).toHaveBeenCalledTimes(1);
    });

    it('should output success message on successful install', async () => {
      const command = new InstallCompletionCommand(output, mockInstall);
      const context: CommandContext = { globalOptions: {} };

      await command.execute(undefined, context);

      expect(output.logs).toContainEqual(
        'success:Shell completions installed successfully!'
      );
      expect(output.logs).toContainEqual(
        'text:Restart your shell or source your profile to enable completions.'
      );
    });

    it('should handle installation errors gracefully', async () => {
      const mockInstallFail = mock(() =>
        Promise.reject(new Error('Permission denied'))
      );

      const command = new InstallCompletionCommand(output, mockInstallFail);
      const context: CommandContext = { globalOptions: {} };

      await expect(command.run(undefined, context)).rejects.toBeDefined();

      expect(output.logs).toContainEqual(
        'error:Failed to install completions: Error: Permission denied'
      );
    });

    it('should throw error on install failure', async () => {
      const mockInstallFail = mock(() =>
        Promise.reject(new Error('Some error'))
      );

      const command = new InstallCompletionCommand(output, mockInstallFail);
      const context: CommandContext = { globalOptions: {} };

      try {
        await command.execute(undefined, context);
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeInstanceOf(BBError);
        expect((error as BBError).code).toBe(
          ErrorCode.COMPLETION_INSTALL_FAILED
        );
      }
    });
  });

  describe('UninstallCompletionCommand', () => {
    it('reports the uninstall as JSON with --json', async () => {
      const command = new UninstallCompletionCommand(output, mockUninstall);

      await command.execute(undefined, { globalOptions: { json: true } });

      expect(output.logs).toEqual([
        `json:${JSON.stringify({
          success: true,
          shellCompletion: { command: 'bb', installed: false },
        })}`,
      ]);
    });

    it('should have correct name', () => {
      const command = new UninstallCompletionCommand(output, mockUninstall);

      expect(command.name).toBe('uninstall');
      expect(typeof command.name).toBe('string');
    });

    it('should have description', () => {
      const command = new UninstallCompletionCommand(output, mockUninstall);

      expect(command.description).toBe('Uninstall shell completions');
      expect(typeof command.description).toBe('string');
    });

    it('should uninstall completion for bb', async () => {
      const command = new UninstallCompletionCommand(output, mockUninstall);
      const context: CommandContext = { globalOptions: {} };

      await command.execute(undefined, context);

      expect(mockUninstall).toHaveBeenCalledWith('bb');
      expect(mockUninstall).toHaveBeenCalledTimes(1);
    });

    it('should output success message on successful uninstall', async () => {
      const command = new UninstallCompletionCommand(output, mockUninstall);
      const context: CommandContext = { globalOptions: {} };

      await command.execute(undefined, context);

      expect(output.logs).toContainEqual(
        'success:Shell completions uninstalled successfully!'
      );
    });

    it('should handle uninstallation errors gracefully', async () => {
      const mockUninstallFail = mock(() =>
        Promise.reject(new Error('File not found'))
      );

      const command = new UninstallCompletionCommand(output, mockUninstallFail);
      const context: CommandContext = { globalOptions: {} };

      await expect(command.run(undefined, context)).rejects.toBeDefined();

      expect(output.logs).toContainEqual(
        'error:Failed to uninstall completions: Error: File not found'
      );
    });

    it('should throw error on uninstall failure', async () => {
      const mockUninstallFail = mock(() =>
        Promise.reject(new Error('Some error'))
      );

      const command = new UninstallCompletionCommand(output, mockUninstallFail);
      const context: CommandContext = { globalOptions: {} };

      try {
        await command.execute(undefined, context);
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeInstanceOf(BBError);
        expect((error as BBError).code).toBe(
          ErrorCode.COMPLETION_UNINSTALL_FAILED
        );
      }
    });
  });

  describe('PrintCompletionCommand', () => {
    const target = { name: 'bb', completer: 'bb' };

    it.each(['bash', 'zsh', 'fish', 'powershell'] as const)(
      'prints the %s script without a trailing blank line',
      async (shell) => {
        const command = new PrintCompletionCommand(output);

        await command.execute({ shell }, { globalOptions: {} });

        expect(output.logs).toEqual([
          `text:${renderCompletionScript(shell, target).replace(/\n$/, '')}`,
        ]);
      }
    );

    it('wraps the script in JSON with --json', async () => {
      const command = new PrintCompletionCommand(output);

      await command.execute(
        { shell: 'powershell' },
        { globalOptions: { json: true } }
      );

      expect(output.logs).toEqual([
        `json:${JSON.stringify({
          shell: 'powershell',
          script: renderCompletionScript('powershell', target),
        })}`,
      ]);
    });
  });
});
