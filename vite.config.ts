import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // commit e horário do deploy, mostrados no rodapé
  define: {
    __BUILD__: JSON.stringify({ sha: process.env.VERCEL_GIT_COMMIT_SHA ?? "", at: new Date().toISOString() }),
  },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
