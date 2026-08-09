import { httpSecurityError } from "../../../../http-security";
import { waitForProjectChange } from "../../../../project-realtime";
import { getProject } from "../../../../store";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ name: string }> };

const encoder = new TextEncoder();
const encodeEvent = (event: string, data: Record<string, unknown>, id?: number) =>
  encoder.encode(`${id === undefined ? "" : `id: ${id}\n`}event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);

export async function GET(req: Request, ctx: Ctx) {
  const securityError = httpSecurityError(req);
  if (securityError) return securityError;

  const { name } = await ctx.params;
  const project = decodeURIComponent(name);
  const current = await getProject(project);
  if (!current) return Response.json({ error: "[PROJECT_NOT_FOUND] ไม่พบ project" }, { status: 404 });

  const url = new URL(req.url);
  const rawCursor = url.searchParams.get("rev") ?? req.headers.get("last-event-id");
  const parsedCursor = rawCursor === null ? Number.NaN : Number(rawCursor);
  let cursor = Number.isInteger(parsedCursor) && parsedCursor >= 0 ? parsedCursor : -1;
  let first = true;

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (first) {
        controller.enqueue(encoder.encode("retry: 1000\n\n"));
        first = false;
      }
      const change = await waitForProjectChange(project, cursor, {
        timeoutMs: 15_000,
        signal: req.signal,
      });
      if (change.state === "aborted") {
        controller.close();
        return;
      }
      if (change.state === "deleted") {
        controller.enqueue(encodeEvent("deleted", { project, deleted: true }));
        controller.close();
        return;
      }
      if (change.state === "idle") {
        controller.enqueue(encoder.encode(": heartbeat\n\n"));
        return;
      }
      cursor = change.projectRev!;
      controller.enqueue(
        encodeEvent(
          "project",
          { project, projectRev: cursor, updatedAt: change.updatedAt },
          cursor,
        ),
      );
    },
  });

  return new Response(stream, {
    headers: {
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "Content-Type": "text/event-stream; charset=utf-8",
      "X-Accel-Buffering": "no",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
