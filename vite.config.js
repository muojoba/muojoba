import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^xmlhttprequest$/,
        replacement: fileURLToPath(
          new URL("./src/cmpnts/browser-xhr.ts", import.meta.url),
        ),
      },
    ],
  },
  publicDir: fileURLToPath(new URL("./public", import.meta.url)),
});
