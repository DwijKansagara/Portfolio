import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

const CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https: wss:; media-src 'self' blob: data: https:; worker-src 'self' blob:;";

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(self), microphone=(self), geolocation=()",
  "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  "Content-Security-Policy": CSP,
};

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff2": "font/woff2",
  ".glb": "model/gltf-binary",
  ".bin": "application/octet-stream",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const COMPRESSIBLE = new Set([".html", ".js", ".css", ".json", ".svg", ".xml", ".txt", ".bin", ".glb"]);

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/_vercel/insights/script.js") {
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    });
    res.end("");
    return;
  }

  const relPath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  let filePath = path.resolve(ROOT, relPath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, SECURITY_HEADERS);
    res.end("Forbidden");
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    if (!path.basename(urlPath).includes(".")) {
      filePath = path.join(ROOT, "index.html");
    } else {
      res.writeHead(404, SECURITY_HEADERS);
      res.end("Not found");
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const isImmutable =
    urlPath.startsWith("/assets/") ||
    urlPath.startsWith("/fonts/") ||
    urlPath.startsWith("/models/") ||
    urlPath.startsWith("/projects/");

  const headers = {
    ...SECURITY_HEADERS,
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control":
      ext === ".html"
        ? "no-cache"
        : isImmutable
          ? "public, max-age=31536000, immutable"
          : "public, max-age=86400",
    Vary: "Accept-Encoding",
  };

  const accept = String(req.headers["accept-encoding"] || "");
  if (COMPRESSIBLE.has(ext) && accept.includes("br")) {
    res.writeHead(200, { ...headers, "Content-Encoding": "br" });
    fs.createReadStream(filePath).pipe(zlib.createBrotliCompress()).pipe(res);
  } else if (COMPRESSIBLE.has(ext) && accept.includes("gzip")) {
    res.writeHead(200, { ...headers, "Content-Encoding": "gzip" });
    fs.createReadStream(filePath).pipe(zlib.createGzip()).pipe(res);
  } else {
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Portfolio server listening on port ${PORT}`);
});
