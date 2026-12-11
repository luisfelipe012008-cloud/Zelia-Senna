import { normalizarConfig, type PacotesConfig } from "../data/pacotes";

export const PACOTES_PATH = "src/data/pacotes.json";
export const COMMIT_MESSAGE = "chore: atualizar precos dos pacotes pelo painel admin";

export type RepoConfig = { owner: string; repo: string; branch: string };

export class GithubError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** Texto UTF-8 → Base64 (btoa sozinho quebra com acentos). */
export function utf8ToBase64(text: string) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

/** Base64 (com quebras de linha, como a API devolve) → texto UTF-8. */
export function base64ToUtf8(b64: string) {
  const bin = atob(b64.replace(/\s/g, ""));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function contentsUrl({ owner, repo }: RepoConfig) {
  return `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${PACOTES_PATH}`;
}

function headers(token: string) {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

async function explain(res: Response): Promise<never> {
  let detail = "";
  try {
    detail = (await res.json())?.message ?? "";
  } catch {
    /* sem corpo */
  }
  const msgs: Record<number, string> = {
    401: "Token inválido ou expirado. Gere um novo token no GitHub.",
    403: "O token não tem permissão de escrita neste repositório (Contents: Read and write).",
    404: "Repositório, branch ou arquivo não encontrado. Confira as Configurações avançadas e se o token tem acesso a este repositório.",
    409: "O arquivo foi alterado ao mesmo tempo por outra pessoa. Recarregue e tente de novo.",
    422: "O GitHub recusou os dados enviados.",
  };
  throw new GithubError(res.status, msgs[res.status] ?? `Erro ${res.status} do GitHub. ${detail}`.trim());
}

/** Busca o arquivo atual: conteúdo e sha. */
export async function fetchPacotes(token: string, cfg: RepoConfig) {
  const res = await fetch(`${contentsUrl(cfg)}?ref=${encodeURIComponent(cfg.branch)}`, {
    headers: headers(token),
    cache: "no-store",
  });
  if (!res.ok) return explain(res);
  const json = (await res.json()) as { sha: string; content: string };
  return { sha: json.sha, config: normalizarConfig(JSON.parse(base64ToUtf8(json.content))) };
}

/** Busca o sha atual e grava o JSON novo com um commit na branch. */
export async function savePacotes(token: string, cfg: RepoConfig, config: PacotesConfig) {
  const { sha } = await fetchPacotes(token, cfg);
  const body = {
    message: COMMIT_MESSAGE,
    content: utf8ToBase64(JSON.stringify(config, null, 2) + "\n"),
    sha,
    branch: cfg.branch,
  };
  const res = await fetch(contentsUrl(cfg), {
    method: "PUT",
    headers: { ...headers(token), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) return explain(res);
  const json = (await res.json()) as { commit?: { html_url?: string } };
  return { commitUrl: json.commit?.html_url };
}
