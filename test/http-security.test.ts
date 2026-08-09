import assert from "node:assert/strict";
import { test } from "node:test";

import { httpSecurityError, isJsonMediaType } from "../app/http-security";

const request = (url = "http://localhost:3100/api/projects", headers: HeadersInit = {}) =>
  new Request(url, { headers: { host: new URL(url).host, ...headers } });

test("HTTP trust boundary accepts fixed loopback hosts", () => {
  for (const url of [
    "http://localhost:3100/mcp",
    "http://127.0.0.1:3100/mcp",
    "http://[::1]:3100/mcp",
  ]) {
    assert.equal(httpSecurityError(request(url)), null);
  }
  assert.equal(
    httpSecurityError(
      new Request("http://mongomodel:3100/mcp", { headers: { host: "localhost:3100" } }),
    ),
    null,
  );
});

test("HTTP trust boundary accepts same-origin and CLI requests without Origin", () => {
  assert.equal(
    httpSecurityError(
      request("http://localhost:3100/api/projects", {
        origin: "http://localhost:3100",
        "content-type": "Application/JSON; Charset=UTF-8",
      }),
      { requireJson: true },
    ),
    null,
  );
  assert.equal(httpSecurityError(request("http://localhost:3100/mcp")), null);
  assert.equal(isJsonMediaType("application/json; charset=utf-8"), true);
});

test("HTTP trust boundary rejects foreign and opaque origins", () => {
  for (const origin of ["https://evil.example", "null", "not a url"]) {
    const response = httpSecurityError(request(undefined, { origin }));
    assert.equal(response?.status, 403);
  }
});

test("HTTP trust boundary rejects forged matching Host and Origin", () => {
  const response = httpSecurityError(
    new Request("http://attacker.example:3100/mcp", {
      headers: { host: "attacker.example:3100", origin: "http://attacker.example:3100" },
    }),
  );
  assert.equal(response?.status, 403);
});

test("HTTP trust boundary requires parsed application/json only when requested", () => {
  assert.equal(
    httpSecurityError(request(undefined, { "content-type": "text/plain" }), {
      requireJson: true,
    })?.status,
    415,
  );
  assert.equal(httpSecurityError(request(undefined, { "content-type": "text/plain" })), null);
  assert.equal(isJsonMediaType(null), false);
});
