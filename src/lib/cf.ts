import { getCloudflareContext } from "@opennextjs/cloudflare";

/* Minimal shapes of the Cloudflare bindings we use (avoids an extra types package). */
export interface D1Result<T> {
  results: T[];
}
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<unknown>;
}
export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<unknown[]>;
}
export interface R2ObjectBody {
  body: ReadableStream;
  httpEtag: string;
  httpMetadata?: { contentType?: string };
  size: number;
}
export interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>;
  put(key: string, value: ArrayBuffer | ReadableStream, options?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  delete(key: string): Promise<void>;
}

export type AppEnv = {
  /** Cloudflare D1 database for admin-managed content. */
  DB?: D1Database;
  /** Cloudflare R2 bucket for uploaded images and the CV PDF. */
  MEDIA?: R2Bucket;
  /** Admin login password (Cloudflare secret). */
  ADMIN_PASSWORD?: string;
  /** Admin login email (Cloudflare secret). When set, login needs email + password. */
  ADMIN_EMAIL?: string;
};

/** Returns the Worker bindings, or an empty object when running outside Cloudflare (e.g. `next start`). */
export async function getEnv(): Promise<AppEnv> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return env as unknown as AppEnv;
  } catch {
    return {};
  }
}
