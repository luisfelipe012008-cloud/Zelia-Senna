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

/**
 * Endereço público do site, usado nas metatags de compartilhamento (WhatsApp exige URL absoluta).
 * Ordem: variável SITE_URL (ex.: domínio próprio) → CF_PAGES_URL (definida pelo Cloudflare Pages no build).
 */
const SITE_URL = (process.env.SITE_URL || process.env.CF_PAGES_URL || "").replace(/\/+$/, "");

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "site-url",
      transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", SITE_URL),
    },
  ],
  define: {
    __GITHUB_REPO__: JSON.stringify(detectGithubRepo()),
  },
});
