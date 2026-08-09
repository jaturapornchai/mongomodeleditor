export const BRAIN_ENTRY_KINDS = [
  "goal",
  "rule",
  "decision",
  "task",
  "handoff",
  "note",
] as const;

export const BRAIN_ENTRY_STATUSES = ["active", "done", "blocked", "superseded"] as const;

export type BrainEntryKind = (typeof BRAIN_ENTRY_KINDS)[number];
export type BrainEntryStatus = (typeof BRAIN_ENTRY_STATUSES)[number];

export type BrainEntry = {
  id: string;
  kind: BrainEntryKind;
  title: string;
  content: string;
  status: BrainEntryStatus;
  tags?: string[];
  author?: string;
  createdAt: string;
  updatedAt: string;
};

export type ProjectBrain = { entries: BrainEntry[] };

export type BrainEntryInput = Omit<BrainEntry, "status" | "createdAt" | "updatedAt"> & {
  status?: BrainEntryStatus;
};

export type BrainSummary = {
  count: number;
  updatedAt: string | null;
  entries: BrainEntry[];
};

const SUMMARY_CONTENT_LIMIT = 600;

export function sortBrainEntries(entries: readonly BrainEntry[]): BrainEntry[] {
  return [...entries].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function summarizeBrain(brain?: ProjectBrain, limit = 20): BrainSummary {
  const sorted = sortBrainEntries(brain?.entries ?? []);
  const entries: BrainEntry[] = [];
  const seen = new Set<string>();

  const add = (entry: BrainEntry) => {
    if (entries.length >= limit || seen.has(entry.id)) return;
    seen.add(entry.id);
    entries.push(entry);
  };

  sorted.filter((entry) => entry.status === "active").forEach(add);
  sorted.forEach(add);

  return {
    count: brain?.entries.length ?? 0,
    updatedAt: sorted[0]?.updatedAt ?? null,
    entries: entries.map((entry) => ({
      ...entry,
      content:
        entry.content.length <= SUMMARY_CONTENT_LIMIT
          ? entry.content
          : `${entry.content.slice(0, SUMMARY_CONTENT_LIMIT)}…`,
    })),
  };
}

export function upsertBrainEntry(
  brain: ProjectBrain | undefined,
  input: BrainEntryInput,
  now = new Date().toISOString(),
): ProjectBrain {
  const current = brain?.entries.find((entry) => entry.id === input.id);
  const entry: BrainEntry = {
    ...input,
    status: input.status ?? current?.status ?? "active",
    createdAt: current?.createdAt ?? now,
    updatedAt: now,
  };

  return {
    entries: [entry, ...(brain?.entries.filter((item) => item.id !== input.id) ?? [])],
  };
}

export function removeBrainEntry(brain: ProjectBrain | undefined, id: string): ProjectBrain | null {
  if (!brain?.entries.some((entry) => entry.id === id)) return null;
  return { entries: brain.entries.filter((entry) => entry.id !== id) };
}
