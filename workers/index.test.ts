import { describe, expect, it, vi } from "vitest";
import worker from "./index";

function createEnv(result = { success: true, meta: { changes: 1 } }) {
  const run = vi.fn(async () => result);
  const bind = vi.fn(() => ({ run }));
  const prepare = vi.fn(() => ({ bind }));
  const env = {
    DB: { prepare },
    MEDIA_BUCKET: { get: vi.fn(async () => null) },
    ASSETS: { fetch: vi.fn(async () => new Response("asset", { status: 200 })) },
  };
  return { env, prepare, bind, run };
}

function makeInquiry(overrides: Record<string, unknown> = {}) {
  return {
    name: "Aye Chan",
    email: "aye@example.com",
    phone: "",
    projectType: "website",
    requirements: ["bilingual", "custom-design"],
    budget: "discuss",
    timeline: "exploring",
    message: "A bilingual small-business website.",
    locale: "en",
    template: "",
    consent: true,
    website: "",
    ...overrides,
  };
}

describe("Cloudflare inquiry and media API", () => {
  it("validates an inquiry and stores it in D1", async () => {
    const { env, prepare, bind, run } = createEnv();
    const request = new Request("https://studio.example/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(makeInquiry()),
    });

    const response = await worker.fetch(request, env as never);

    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ ok: true });
    expect(prepare).toHaveBeenCalledOnce();
    expect(bind).toHaveBeenCalledOnce();
    expect(run).toHaveBeenCalledOnce();
  });

  it("rejects malformed contact details without inserting them", async () => {
    const { env, run } = createEnv();
    const request = new Request("https://studio.example/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(makeInquiry({ email: "not-an-email" })),
    });

    const response = await worker.fetch(request, env as never);

    expect(response.status).toBe(400);
    expect(run).not.toHaveBeenCalled();
  });

  it("does not claim success when D1 reports a failed write", async () => {
    const { env, run } = createEnv({ success: false, meta: { changes: 0 } });
    const request = new Request("https://studio.example/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(makeInquiry()),
    });

    const response = await worker.fetch(request, env as never);

    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ error: expect.any(String) });
    expect(run).toHaveBeenCalledOnce();
  });

  it("returns a benign response to the honeypot without saving spam", async () => {
    const { env, prepare, run } = createEnv();
    const request = new Request("https://studio.example/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(makeInquiry({ website: "spam" })),
    });

    const response = await worker.fetch(request, env as never);

    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ ok: true });
    expect(prepare).not.toHaveBeenCalled();
    expect(run).not.toHaveBeenCalled();
  });

  it("does not expose R2 objects outside the public prefix", async () => {
    const { env } = createEnv();
    const request = new Request("https://studio.example/api/media/private/secret.png");

    const response = await worker.fetch(request, env as never);

    expect(response.status).toBe(404);
    expect(env.MEDIA_BUCKET.get).not.toHaveBeenCalled();
  });
});
