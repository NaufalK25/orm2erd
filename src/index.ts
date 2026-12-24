/**
 * Programmatic API for orm2erd: `detectORMs` to find which ORM a project uses,
 * `getAdapter`/`getEmitter` to parse its models into the `ERDModel` IR and
 * render that IR to a diagram format. Mirrors the CLI's own pipeline.
 */
export type { ORMAdapter, ResolvedEntry } from './adapters';
export { adapters, getAdapter } from './adapters';
export type { NameMode, OutputFormat, RelationLabelMode, TypeMode } from './core/format';
export type { CanonicalType, Entity, ERDModel, Field, Index, Relation, RelationAction } from './core/model';
export type { ORMName } from './core/orm';
export type { DetectedORM, Detector, DetectResult } from './detect';
export { detectORMs, detectors } from './detect';
export type { EmitOptions, Emitter } from './emitters';
export { emitters, getEmitter } from './emitters';
