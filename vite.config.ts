import { execSync } from "node:child_process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Repositório padrão, caso o `git remote` não esteja disponível no ambiente de build. */
const FALLBACK_REPO = "luisfelipe012008-cloud/Zelia-Senna";

/** Lê "owner/repo" a partir de `git remote get-url origin` (https ou ssh). */
function detectGithubRepo(): string {
  try {
    const url = execSync("git remote get-url origin", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
    const match = url.match(/github\.com[/:]([^/]+)\/([^/]+?)(?:\.git)?$/i);
    if (match) return `${match[1]}/${match[2]}`;
  } catch {
    // sem git disponível: usa o fallback
  }
  return FALLBACK_REPO;
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __GITHUB_REPO__: JSON.stringify(detectGithubRepo()),
  },
});
