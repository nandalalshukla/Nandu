import { Client } from "@notionhq/client";

let cachedClient: Client | null = null;
let cachedToken: string | undefined;

/**
 * Normalizes an environment variable value by trimming whitespace and
 * stripping accidental surrounding quotes from dashboard pastes.
 */
function normalizeEnvValue(rawValue?: string): string | undefined {
  if (!rawValue) return undefined;

  let value = rawValue.trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1).trim();
  }

  return value.length > 0 ? value : undefined;
}

/**
 * Normalizes a Notion API token, stripping quotes and any accidental "Bearer " prefix.
 */
export function normalizeNotionToken(rawToken?: string): string | undefined {
  const value = normalizeEnvValue(rawToken);
  if (!value) return undefined;

  const token = value.replace(/^bearer\s+/i, "").trim();
  return token.length > 0 ? token : undefined;
}

/**
 * Returns the sanitized Notion database ID from environment variables, if configured.
 */
export function getNotionDatabaseId(): string | undefined {
  return normalizeEnvValue(process.env.NOTION_DATABASE_ID);
}

/**
 * Lazily returns a configured Notion Client, or null if NOTION_API_KEY is missing/empty.
 * Avoids sending unauthenticated requests with an invalid Authorization header.
 */
export function getNotionClient(): Client | null {
  const token = normalizeNotionToken(process.env.NOTION_API_KEY);
  if (!token) {
    return null;
  }

  if (cachedClient && cachedToken === token) {
    return cachedClient;
  }

  cachedToken = token;
  cachedClient = new Client({ auth: token });
  return cachedClient;
}
