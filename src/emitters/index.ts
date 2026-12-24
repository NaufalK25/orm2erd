import type { OutputFormat } from '../core/format';
import { d2Emitter } from './d2';
import { dbmlEmitter } from './dbml';
import { drawioEmitter } from './drawio';
import { erEmitter } from './er';
import { excalidrawEmitter } from './excalidraw';
import { graphvizdotEmitter } from './graphvizdot';
import { mermaidEmitter } from './mermaid';
import { nomnomlEmitter } from './nomnoml';
import { pikchrEmitter } from './pikchr';
import { plantumlEmitter } from './plantuml';
import { quickdbdEmitter } from './quickdbd';
import { structurizrEmitter } from './structurizr';
import type { Emitter } from './types';

export type { EmitOptions, Emitter } from './types';

export const emitters: Partial<Record<OutputFormat, Emitter>> = {
  mermaid: mermaidEmitter,
  dbml: dbmlEmitter,
  plantuml: plantumlEmitter,
  d2: d2Emitter,
  nomnoml: nomnomlEmitter,
  quickdbd: quickdbdEmitter,
  graphvizdot: graphvizdotEmitter,
  structurizr: structurizrEmitter,
  pikchr: pikchrEmitter,
  er: erEmitter,
  drawio: drawioEmitter,
  excalidraw: excalidrawEmitter,
};

/** Looks up the emitter for `format`. Throws if that format has no emitter implemented yet. */
export function getEmitter(format: OutputFormat): Emitter {
  const emitter = emitters[format];
  if (!emitter) {
    throw new Error(`No emitter implemented yet for "${format}"`);
  }
  return emitter;
}
