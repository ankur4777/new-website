import test from "node:test";
import assert from "node:assert/strict";
import { siteOrigin } from "../lib/site-origin.ts";

test("site origin uses the configured public URL, then Render URL", () => {
  const saved = [process.env.NEXT_PUBLIC_SITE_URL, process.env.RENDER_EXTERNAL_URL];
  try {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.RENDER_EXTERNAL_URL;
    assert.equal(siteOrigin(), undefined);
    process.env.RENDER_EXTERNAL_URL = "https://example.onrender.com";
    assert.equal(siteOrigin(), "https://example.onrender.com");
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com/path/";
    assert.equal(siteOrigin(), "https://example.com");
    for (const invalid of ["not a URL", "javascript:alert(1)", "https://user:password@example.com"]) {
      process.env.NEXT_PUBLIC_SITE_URL = invalid;
      assert.equal(siteOrigin(), undefined);
    }
  } finally {
    for (const [i, key] of ["NEXT_PUBLIC_SITE_URL", "RENDER_EXTERNAL_URL"].entries()) {
      if (saved[i] === undefined) delete process.env[key]; else process.env[key] = saved[i];
    }
  }
});
