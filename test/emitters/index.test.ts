import { describe, expect, it } from 'vitest';

import type { OutputFormat } from '../../src/core/format';
import { getEmitter } from '../../src/emitters';

describe('getEmitter', () => {
  it('returns the registered emitter for each supported format', () => {
    const formats: OutputFormat[] = ['mermaid', 'dbml', 'plantuml'];
    for (const format of formats) {
      expect(getEmitter(format).format).toBe(format);
    }
  });

  it('throws when no emitter is registered for the given format', () => {
    expect(() => getEmitter('unknown-format' as OutputFormat)).toThrow(
      /No emitter implemented yet for "unknown-format"/,
    );
  });
});
