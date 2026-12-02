interface D1Result {
  success: boolean;
  meta?: { changes?: number };
}
interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<D1Result>;
}
interface D1Database {
  prepare(query: string): D1Statement;
}
interface R2ObjectBody {
  body: ReadableStream<Uint8Array>;
  httpEtag: string;
  size: number;
  httpMetadata?: { contentType?: string; cacheControl?: string };
}
interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>;
}
interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}
interface Env {
  DB: D1Database;
  MEDIA_BUCKET: R2Bucket;
  ASSETS: AssetsBinding;
}

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
});

const allowedProjectTypes = new Set(["website", "web-app", "online-shop", "redesign", "undecided"]);
const allowedRequirements = new Set([
  "custom-design", "bilingual", "booking", "ecommerce", "cms", "accounts-dashboard",
  "api-integration", "file-storage", "ongoing-support",
]);
const allowedBudgets = new Set(["", "under-500", "500-1500", "1500-3000", "3000-plus", "discuss"]);
const allowedTimelines = new Set(["", "asap", "1-2-months", "3-6-months", "exploring"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const encoder = new TextEncoder();

function byteLength(value: string): number {
  return encoder.encode(value).byteLength;
}

function isText(value: unknown, maximum: number, minimum = 0): value is string {
  return typeof value === "string" && value.trim().length >= minimum && value.length <= maximum;
}

async function createInquiry(request: Request, env: Env): Promise<Response> {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return json({ error: "Expected a JSON request." }, 415);
  }
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(contentLength) && contentLength > 20_000) return json({ error: "The inquiry is too large." }, 413);

  let payload: Record<string, unknown>;
  try {
    const body = await request.text();
    if (byteLength(body) > 20_000) return json({ error: "The inquiry is too large." }, 413);
    payload = JSON.parse(body) as Record<string, unknown>;
  } catch {
    return json({ error: "The inquiry could not be read." }, 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return json({ error: "The inquiry could not be read." }, 400);
  }
  // Ignore automated form fills without storing or disclosing honeypot data.
  if (typeof payload.website === "string" && payload.website.trim().length > 0) return json({ ok: true }, 201);

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const projectType = payload.projectType;
  const requirements = payload.requirements;
  const budget = payload.budget;
  const timeline = payload.timeline;
  const consent = payload.consent;
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const locale = payload.locale;
  const template = typeof payload.template === "string" ? payload.template.trim() : "";

  if (!isText(name, 120, 2)) return json({ error: "Please provide a name." }, 400);
  if (!isText(email, 254, 3) || !emailPattern.test(email)) return json({ error: "Please provide a valid email address." }, 400);
  if (!isText(phone, 40)) return json({ error: "The phone field is too long." }, 400);
  if (typeof projectType !== "string" || !allowedProjectTypes.has(projectType)) return json({ error: "Please choose a project type." }, 400);
  if (!Array.isArray(requirements) || requirements.length > allowedRequirements.size || !requirements.every(item => typeof item === "string" && allowedRequirements.has(item))) {
    return json({ error: "The selected features could not be validated." }, 400);
  }
  if (typeof budget !== "string" || !allowedBudgets.has(budget)) return json({ error: "The budget selection could not be validated." }, 400);
  if (typeof timeline !== "string" || !allowedTimelines.has(timeline)) return json({ error: "The timeline selection could not be validated." }, 400);
  if (!isText(message, 3000)) return json({ error: "The project note is too long." }, 400);
  if (locale !== "en" && locale !== "my") return json({ error: "Please choose an interface language." }, 400);
  if (!isText(template, 160)) return json({ error: "The chosen template name is too long." }, 400);
  if (consent !== true) return json({ error: "Please confirm we may contact you about this project." }, 400);

  const id = crypto.randomUUID();
  try {
    const saved = await env.DB.prepare(`
      INSERT INTO inquiries
        (id, name, email, phone, project_type, requirements_json, budget, timeline, message, locale, template, consent, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `).bind(
      id,
      name,
      email,
      phone || null,
      projectType,
      JSON.stringify(requirements),
      budget || null,
      timeline || null,
      message || null,
      locale,
      template || null,
      1,
    ).run();
    if (!saved.success) return json({ error: "We could not save your inquiry just now. Please try again." }, 503);
  } catch {
    return json({ error: "We could not save your inquiry just now. Please try again." }, 503);
  }
  return json({ ok: true, id }, 201);
}

async function readPublicMedia(pathname: string, env: Env): Promise<Response> {
  let key: string;
  try {
    key = decodeURIComponent(pathname.slice("/api/media/".length));
  } catch {
    return json({ error: "Invalid media path." }, 400);
  }
  const segments = key.split("/");
  if (!key.startsWith("public/") || key.length > 600 || segments.some(part => !part || part === "." || part === "..") || !/^[A-Za-z0-9_./-]+$/.test(key)) {
    return json({ error: "Media not found." }, 404);
  }
  const object = await env.MEDIA_BUCKET.get(key);
  if (!object) return json({ error: "Media not found." }, 404);
  const headers = new Headers({
    "Content-Type": object.httpMetadata?.contentType || "application/octet-stream",
    "Cache-Control": object.httpMetadata?.cacheControl || "public, max-age=3600",
    "ETag": object.httpEtag,
    "X-Content-Type-Options": "nosniff",
    "Content-Length": String(object.size),
  });
  return new Response(object.body, { headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/inquiries") {
      if (request.method !== "POST") {
        return json({ error: "Method not allowed." }, 405);
      }
      return createInquiry(request, env);
    }
    if (url.pathname.startsWith("/api/media/")) {
      if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);
      return readPublicMedia(url.pathname, env);
    }
    return env.ASSETS.fetch(request);
  },
};
