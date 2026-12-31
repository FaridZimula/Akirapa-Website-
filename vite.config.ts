import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { fetchGoogleBusinessRating } from "./api/_googleRating.mjs";
import { execFile } from "node:child_process";

function localGoogleRatingApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: "local-google-rating-api",
    configureServer(server) {
      server.middlewares.use("/api/google-rating", async (_req, res) => {
        const result = await fetchGoogleBusinessRating({ ...process.env, ...env });
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "no-store");
        res.end(JSON.stringify(result));
      });
    },
  };
}

/**
 * Automatically regenerates llms.txt, llms-full.txt, ai-knowledge.json,
 * .well-known/llms.txt, robots.txt, and index.html JSON-LD whenever any
 * file in src/data/ changes during development.
 */
function aeoAutoSyncPlugin(): Plugin {
  const dataDir = path.resolve(__dirname, "src/data");
  const scriptPath = path.resolve(__dirname, "scripts/generate-aeo.mjs");
  let timer: ReturnType<typeof setTimeout> | null = null;

  const runSync = () => {
    execFile(
      process.execPath,
      ["--experimental-strip-types", scriptPath],
      { cwd: __dirname },
      (err, stdout) => {
        if (err) {
          console.error("[AEO auto-sync] error:", err.message);
        } else if (stdout.trim()) {
          console.log(stdout.trim());
        }
      }
    );
  };

  return {
    name: "aeo-auto-sync",
    configureServer(server) {
      runSync();
      server.watcher.add(dataDir);
      server.watcher.on("change", (changedPath) => {
        if (changedPath.startsWith(dataDir)) {
          if (timer) clearTimeout(timer);
          timer = setTimeout(runSync, 250);
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [
      react(),
      localGoogleRatingApiPlugin(env),
      aeoAutoSyncPlugin(),
      mode === "development" && componentTagger(),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
