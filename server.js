import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { filterWork, readJson, validateContact } from "./lib/site.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist");
const PORT = Number(process.env.PORT) || 3000;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

function send(res, status, body, headers = {}) {
  const payload = Buffer.isBuffer(body) ? body : Buffer.from(body);
  res.writeHead(status, {
    "Content-Length": payload.length,
    ...headers,
  });
  res.end(payload);
}

function sendJson(res, status, data) {
  send(res, status, JSON.stringify(data), {
    "Content-Type": "application/json; charset=utf-8",
  });
}

function sendFile(res, filePath, status) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }
    const type = TYPES[path.extname(filePath)] || "application/octet-stream";
    send(res, status, data, { "Content-Type": type });
  });
}

function serveStatic(res, urlPath) {
  if (!fs.existsSync(path.join(DIST_DIR, "index.html"))) {
    send(
      res,
      500,
      "The React app has not been built yet. Run npm run build, then start the server again.\n",
      { "Content-Type": "text/plain; charset=utf-8" },
    );
    return;
  }

  const requested = urlPath === "/" ? "/index.html" : urlPath;
  const filePath = path.normalize(path.join(DIST_DIR, requested));

  if (!filePath.startsWith(DIST_DIR)) {
    send(res, 403, "Forbidden", { "Content-Type": "text/plain; charset=utf-8" });
    return;
  }

  fs.stat(filePath, (error, stat) => {
    if (!error && stat.isFile()) {
      sendFile(res, filePath, 200);
      return;
    }

    if (path.extname(requested)) {
      send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }

    sendFile(res, path.join(DIST_DIR, "index.html"), 200);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && url.pathname === "/api/work") {
    sendJson(res, 200, { items: filterWork(url.searchParams.get("category")) });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/contact") {
    try {
      const result = validateContact(await readJson(req));
      sendJson(res, result.ok ? 200 : 422, result);
    } catch (error) {
      sendJson(res, error.status || 500, {
        ok: false,
        error: error.message || "Something went wrong.",
      });
    }
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    sendJson(res, 405, { ok: false, error: "Method not allowed." });
    return;
  }

  serveStatic(res, decodeURIComponent(url.pathname));
});

server.listen(PORT, () => {
  console.log(`Meridian demo running at http://localhost:${PORT}`);
});
