const LOOPBACK_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);

type HttpSecurityOptions = { requireJson?: boolean };

const parsedOrigin = (value: string): URL | null => {
  try {
    return new URL(value);
  } catch {
    return null;
  }
};

const requestOrigin = (req: Request): string | null => {
  const host = req.headers.get("host");
  if (!host) return null;
  try {
    const url = new URL(req.url);
    const fromHost = new URL(`${url.protocol}//${host}`);
    // Next standalone อาจสร้าง req.url จาก hostname ภายใน container; trust boundary ต้องยึด Host ที่ client ส่ง
    // และยอมรับเฉพาะ loopback เท่านั้น จึงยังกัน DNS rebinding โดยไม่บล็อก Docker proxy
    if (!LOOPBACK_HOSTNAMES.has(fromHost.hostname)) return null;
    return fromHost.origin;
  } catch {
    return null;
  }
};

export const isJsonMediaType = (value: string | null): boolean =>
  value?.split(";", 1)[0].trim().toLowerCase() === "application/json";

/** คืน Response เมื่อ request ไม่ผ่าน trust boundary; null = ทำงานต่อได้ */
export function httpSecurityError(
  req: Request,
  { requireJson = false }: HttpSecurityOptions = {},
): Response | null {
  const expectedOrigin = requestOrigin(req);
  if (!expectedOrigin)
    return new Response("[FORBIDDEN_HOST] endpoint นี้รับเฉพาะ loopback host", { status: 403 });

  const origin = req.headers.get("origin");
  if (origin !== null) {
    const parsed = parsedOrigin(origin);
    if (!parsed || parsed.origin !== expectedOrigin)
      return new Response(`[FORBIDDEN_ORIGIN] ปฏิเสธ request ข้าม origin (${origin})`, {
        status: 403,
      });
  }

  if (requireJson && !isJsonMediaType(req.headers.get("content-type")))
    return new Response("[UNSUPPORTED_MEDIA_TYPE] Content-Type ต้องเป็น application/json", {
      status: 415,
    });

  return null;
}
