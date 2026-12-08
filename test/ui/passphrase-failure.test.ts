import { describe, expect, it } from 'vitest';
import { isPassphraseFailure } from '../../src/ui/shared/client.js';

// Decides which refusals mark the passphrase field invalid (error colour,
// aria-invalid). Only refusals caused by the passphrase itself should.
describe('isPassphraseFailure', () => {
  it.each(['empty-passphrase', 'wrong-passphrase', 'weak-passphrase', 'wrong-key-passphrase'] as const)('blames the passphrase for %s', (code) => {
    expect(isPassphraseFailure({ code })).toBe(true);
  });

  it.each(['no-vault', 'locked', 'invalid-combinations', 'sources-unreachable', 'clipboard-failed', 'key-not-found'] as const)(
    'does not blame the passphrase for %s',
    (code) => {
      expect(isPassphraseFailure({ code } as Parameters<typeof isPassphraseFailure>[0])).toBe(false);
    },
  );

  it('does not blame the passphrase for an invalid key name', () => {
    expect(isPassphraseFailure({ code: 'invalid-key-name', reason: 'length' })).toBe(false);
  });
});
