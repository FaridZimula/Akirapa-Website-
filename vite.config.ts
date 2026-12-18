import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { fetchGoogleBusinessRating } from "./api/_googleRating.mjs";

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
      mode === "development" && componentTagger(),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
