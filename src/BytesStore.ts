import { type Bytes, type BytesSink } from "#/Bytes.ts";
import { Context, Data, Effect, Formatter, Layer, PlatformError } from "effect";
import {} from "effect/persistence/KeyValueStore";

export interface ByteStore {
  readonly read: (id: string) => Effect.Effect<Bytes<ByteStoreError>, ByteStoreError>;

  readonly write: (id: string) => BytesSink<ByteStoreError>;

  readonly remove: (id: string) => Effect.Effect<void, ByteStoreError>;

  readonly has: (id: string) => Effect.Effect<boolean, ByteStoreError>;

  readonly list: () => Effect.Effect<ReadonlyArray<string>, ByteStoreError>;
}

export const ByteStore = Context.Service<ByteStore, ByteStore>()("effect-bytes/ByteStore");

export class ByteStoreError extends Data.TaggedError("ByteStoreError")<{
  id: string;
  cause: unknown;
}> {
  static readonly from = (id: string) => (cause: unknown) => new ByteStoreError({ id, cause });

  override get message(): string {
    return `Failed to read or write '${this.id}': ${Formatter.format(this.cause)}`;
  }
}

export const layer: Layer.Layer<ByteStore, never> = Layer.effect(
  ByteStore,
  Effect.gen(function* () {
    throw new Error("Not implemented");
  }),
);

export const layerFileSystem = (
  root: string,
): Layer.Layer<ByteStore, PlatformError.PlatformError> =>
  Layer.effect(
    ByteStore,
    Effect.gen(function* () {
      throw new Error("Not implemented");
    }),
  );

export const layerTempFileSystem = (
  prefix: string,
): Layer.Layer<ByteStore, PlatformError.PlatformError> =>
  Layer.effect(
    ByteStore,
    Effect.gen(function* () {
      throw new Error("Not implemented");
    }),
  );
