import assert from "node:assert/strict";
import { test } from "node:test";

import {
  removeBrainEntry,
  sortBrainEntries,
  summarizeBrain,
  upsertBrainEntry,
  type BrainEntry,
  type ProjectBrain,
} from "../app/brain";

const entry = (id: string, updatedAt: string, status: BrainEntry["status"] = "done"): BrainEntry => ({
  id,
  kind: "note",
  title: id,
  content: `content ${id}`,
  status,
  createdAt: updatedAt,
  updatedAt,
});

test("upsertBrainEntry creates an active entry with timestamps", () => {
  const now = "2026-08-09T10:00:00.000Z";
  const brain = upsertBrainEntry(
    undefined,
    { id: "goal-1", kind: "goal", title: "เป้าหมาย", content: "สร้างสมองกลาง" },
    now,
  );

  assert.deepEqual(brain.entries, [
    {
      id: "goal-1",
      kind: "goal",
      title: "เป้าหมาย",
      content: "สร้างสมองกลาง",
      status: "active",
      createdAt: now,
      updatedAt: now,
    },
  ]);
});

test("upsertBrainEntry updates content while preserving createdAt", () => {
  const original: ProjectBrain = {
    entries: [{ ...entry("task-1", "2026-08-08T08:00:00.000Z", "blocked"), kind: "task" }],
  };
  const brain = upsertBrainEntry(
    original,
    {
      id: "task-1",
      kind: "task",
      title: "งานเดิม",
      content: "ทำต่อได้แล้ว",
      status: "active",
      tags: ["mcp"],
    },
    "2026-08-09T11:00:00.000Z",
  );

  assert.equal(brain.entries[0].createdAt, "2026-08-08T08:00:00.000Z");
  assert.equal(brain.entries[0].updatedAt, "2026-08-09T11:00:00.000Z");
  assert.equal(brain.entries[0].status, "active");
  assert.deepEqual(brain.entries[0].tags, ["mcp"]);
  assert.equal(original.entries[0].status, "blocked");
});

test("sortBrainEntries sorts newest first without mutating input", () => {
  const entries = [
    entry("old", "2026-08-07T00:00:00.000Z"),
    entry("new", "2026-08-09T00:00:00.000Z"),
    entry("middle", "2026-08-08T00:00:00.000Z"),
  ];

  assert.deepEqual(sortBrainEntries(entries).map((item) => item.id), ["new", "middle", "old"]);
  assert.deepEqual(entries.map((item) => item.id), ["old", "new", "middle"]);
});

test("summarizeBrain puts active entries first, deduplicates, and limits to 20", () => {
  const entries = Array.from({ length: 23 }, (_, index) =>
    entry(
      `recent-${index}`,
      `2026-08-${String(index + 1).padStart(2, "0")}T00:00:00.000Z`,
    ),
  );
  entries.push(entry("active-old", "2026-07-01T00:00:00.000Z", "active"));
  const brain = { entries };
  const summary = summarizeBrain(brain);

  assert.equal(summary.count, 24);
  assert.equal(summary.updatedAt, "2026-08-23T00:00:00.000Z");
  assert.equal(summary.entries.length, 20);
  assert.equal(summary.entries[0].id, "active-old");
  assert.equal(new Set(summary.entries.map((item) => item.id)).size, 20);
  assert.deepEqual(summary.entries.slice(1, 4).map((item) => item.id), [
    "recent-22",
    "recent-21",
    "recent-20",
  ]);
});

test("summarizeBrain truncates long content for compact model bootstrap", () => {
  const long = { ...entry("long", "2026-08-09T00:00:00.000Z", "active"), content: "x".repeat(900) };
  const summary = summarizeBrain({ entries: [long] });

  assert.equal(summary.entries[0].content.length, 601);
  assert.match(summary.entries[0].content, /…$/);
});

test("removeBrainEntry removes an existing entry and returns null when absent", () => {
  const brain = { entries: [entry("keep", "2026-08-09T00:00:00.000Z"), entry("remove", "2026-08-08T00:00:00.000Z")] };

  assert.deepEqual(removeBrainEntry(brain, "remove")?.entries.map((item) => item.id), ["keep"]);
  assert.equal(removeBrainEntry(brain, "missing"), null);
  assert.equal(removeBrainEntry(undefined, "missing"), null);
});
