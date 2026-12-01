import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const sourceRoot = fileURLToPath(new URL("./src/", import.meta.url));
const sourceAliases = readdirSync(sourceRoot, { withFileTypes: true }).map(
  (entry) => {
    if (entry.isDirectory())
      return {
        find: entry.name,
        replacement: path.join(sourceRoot, entry.name),
      };
    const name = entry.name.replace(/\.jsx?$/, "");
    return {
      find: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
      replacement: path.join(sourceRoot, entry.name),
    };
  },
);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "REACT_APP_");
  return {
    plugins: [react()],
    resolve: { alias: sourceAliases },
    // Preserve this one existing CRA public variable, not the host process.env object.
    define: {
      "process.env.REACT_APP_TENANT_REMOTE_OVERRIDES": JSON.stringify(
        env.REACT_APP_TENANT_REMOTE_OVERRIDES || "",
      ),
    },
    css: { preprocessorOptions: { less: { javascriptEnabled: true } } },
    server: { port: 3200, strictPort: true },
    preview: { port: 3200, strictPort: true },
    build: { outDir: "build", sourcemap: false },
  };
});
