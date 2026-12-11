import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { filterWork, readJson, validateContact } from "./lib/site.js";

function apiPlugin() {
  const handler = async (req, res, next) => {
    const url = new URL(req.url, "http://localhost");

    if (req.method === "GET" && url.pathname === "/api/work") {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ items: filterWork(url.searchParams.get("category")) }));
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/contact") {
      try {
        const result = validateContact(await readJson(req));
        res.statusCode = result.ok ? 200 : 422;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify(result));
      } catch (error) {
        res.statusCode = error.status || 500;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ ok: false, error: error.message || "Something went wrong." }));
      }
      return;
    }

    next();
  };

  return {
    name: "meridian-api",
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig({
  plugins: [react(), apiPlugin()],
});
