export const BINARY_FILE_RE = /\.(jpe?g|png|gif|webp|avif|ico)$/i;

export function bundleFileBuffer(path: string, content: string | Buffer): Buffer {
  if (Buffer.isBuffer(content)) return content;
  if (BINARY_FILE_RE.test(path)) return Buffer.from(content, "base64");
  return Buffer.from(content, "utf8");
}
