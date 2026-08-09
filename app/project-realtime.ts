import { getProject } from "./store";

type ProjectVersion = { rev: number; updatedAt: string };
type ProjectReader = (project: string) => Promise<ProjectVersion | null>;

export type ProjectChangeResult = {
  state: "changed" | "idle" | "deleted" | "aborted";
  projectRev?: number;
  updatedAt?: string;
};

type WaitOptions = {
  timeoutMs?: number;
  pollMs?: number;
  signal?: AbortSignal;
  read?: ProjectReader;
};

const sleep = (ms: number, signal?: AbortSignal): Promise<boolean> =>
  new Promise((resolve) => {
    if (signal?.aborted) return resolve(false);
    const finish = (completed: boolean) => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
      resolve(completed);
    };
    const onAbort = () => finish(false);
    const timer = setTimeout(() => finish(true), ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });

export async function waitForProjectChange(
  project: string,
  afterRev: number,
  options: WaitOptions = {},
): Promise<ProjectChangeResult> {
  const timeoutMs = Math.min(30_000, Math.max(0, options.timeoutMs ?? 20_000));
  const pollMs = Math.min(30_000, Math.max(1, options.pollMs ?? 250));
  const read = options.read ?? getProject;
  const deadline = Date.now() + timeoutMs;
  let current: ProjectVersion | null = null;

  for (;;) {
    if (options.signal?.aborted)
      return current
        ? { state: "aborted", projectRev: current.rev, updatedAt: current.updatedAt }
        : { state: "aborted" };

    current = await read(project);
    if (options.signal?.aborted)
      return current
        ? { state: "aborted", projectRev: current.rev, updatedAt: current.updatedAt }
        : { state: "aborted" };
    if (!current) return { state: "deleted" };
    if (current.rev !== afterRev)
      return { state: "changed", projectRev: current.rev, updatedAt: current.updatedAt };

    const remaining = deadline - Date.now();
    if (remaining <= 0)
      return { state: "idle", projectRev: current.rev, updatedAt: current.updatedAt };
    if (!(await sleep(Math.min(pollMs, remaining), options.signal)))
      return { state: "aborted", projectRev: current.rev, updatedAt: current.updatedAt };
  }
}
