import assert from "node:assert/strict";
import { test } from "node:test";

import { waitForProjectChange } from "../app/project-realtime";
import { advanceRestoredProjectRevisions, type StoredProject, type Workspace } from "../app/store";

const updatedAt = "2026-08-09T00:00:00.000Z";

test("project realtime detects any different revision immediately", async () => {
  const result = await waitForProjectChange("Demo", 9, {
    read: async () => ({ rev: 3, updatedAt }),
  });
  assert.deepEqual(result, { state: "changed", projectRev: 3, updatedAt });
});

test("project realtime returns idle when timeout expires", async () => {
  const result = await waitForProjectChange("Demo", 3, {
    timeoutMs: 0,
    read: async () => ({ rev: 3, updatedAt }),
  });
  assert.deepEqual(result, { state: "idle", projectRev: 3, updatedAt });
});

test("project realtime reports a deleted project", async () => {
  const result = await waitForProjectChange("Demo", 3, { read: async () => null });
  assert.deepEqual(result, { state: "deleted" });
});

test("project realtime aborts a pending wait and keeps the last known revision", async () => {
  const controller = new AbortController();
  const pending = waitForProjectChange("Demo", 3, {
    timeoutMs: 1_000,
    pollMs: 500,
    signal: controller.signal,
    read: async () => ({ rev: 3, updatedAt }),
  });
  queueMicrotask(() => controller.abort());
  assert.deepEqual(await pending, { state: "aborted", projectRev: 3, updatedAt });
});

test("restored projects always advance their per-project revision", () => {
  const project = (rev: number): StoredProject => ({
    rev,
    updatedAt: "old",
    tabs: [],
    cur: "",
    diagrams: {},
  });
  const restored: Workspace = { rev: 4, projects: { same: project(2), revived: project(8) } };
  const current: Workspace = { rev: 10, projects: { same: project(12) } };

  advanceRestoredProjectRevisions(restored, current, updatedAt);

  assert.equal(restored.projects.same.rev, 13);
  assert.equal(restored.projects.revived.rev, 9);
  assert.equal(restored.projects.same.updatedAt, updatedAt);
});
