export const BINARY_FILE_RE = /\.(jpe?g|png|gif|webp|avif|ico)$/i;

export function mimeForBuffer(path: string, buf: Buffer, fallback = ""): string {
  const ftyp = buf.length >= 12 && buf.subarray(4, 8).toString("ascii") === "ftyp";
  if (ftyp && /avif|avis/i.test(buf.subarray(8, 12).toString("ascii"))) return "image/avif";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf[0] === 0x89 && buf.subarray(1, 4).toString("ascii") === "PNG") return "image/png";
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  if (buf.subarray(0, 4).toString("ascii") === "GIF8") return "image/gif";
  return fallback || contentTypeByPath(path);
}

function contentTypeByPath(path: string): string {
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  if (["jpg", "jpeg"].includes(ext)) return "image/jpeg";
  if (ext === "png") return "image/png";
  if (ext === "webp") return "image/webp";
  if (ext === "svg") return "image/svg+xml";
  return "application/octet-stream";
}

export function normalizeImageExtensions(bundle: Record<string, string>): Record<string, string> {
  const renames: Record<string, string> = {};
  for (const [path, content] of Object.entries(bundle)) {
    if (!/^images\/.*\.(jpe?g|png|webp|gif)$/i.test(path)) continue;
    const buf = bundleFileBuffer(path, content);
    if (mimeForBuffer(path, buf) !== "image/avif") continue;
    renames[path] = path.replace(/\.(jpe?g|png|webp|gif)$/i, ".avif");
  }
  const out: Record<string, string> = {};
  for (const [path, content] of Object.entries(bundle)) {
    const target = renames[path] ?? path;
    let value = content;
    if (!BINARY_FILE_RE.test(path)) {
      for (const [from, to] of Object.entries(renames)) {
        value = value.split(from).join(to);
      }
    }
    out[target] = value;
  }
  return out;
}

export function bundleFileBuffer(path: string, content: string | Buffer): Buffer {
  if (Buffer.isBuffer(content)) return content;
  if (BINARY_FILE_RE.test(path)) return Buffer.from(content, "base64");
  return Buffer.from(content, "utf8");
}
