import { useEffect, useMemo, useState } from "react";
import {
  PACOTES_CONFIG,
  calcularPacotes,
  formatBRL,
  type PacoteData,
  type PacotesConfig,
} from "../data/pacotes";
import { IMAGES } from "../data";
import { fetchPacotes, savePacotes, type RepoConfig } from "./github";

const TOKEN_KEY = "zelia-admin-token";
const REPO_KEY = "zelia-admin-repo";

function defaultRepo(): RepoConfig {
  const [owner = "", repo = ""] = __GITHUB_REPO__.split("/");
  return { owner, repo, branch: "main" };
}

function readStorage(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* armazenamento indisponível */
  }
}

type Status =
  | { kind: "idle" }
  | { kind: "busy"; text: string }
  | { kind: "ok"; text: string; link?: string }
  | { kind: "error"; text: string };

export default function Admin() {
  const savedToken = readStorage(TOKEN_KEY);
  const [token, setToken] = useState(savedToken ?? "");
  const [remember, setRemember] = useState(savedToken !== null);
  const [showToken, setShowToken] = useState(false);
  const [repo, setRepo] = useState<RepoConfig>(() => {
    const saved = readStorage(REPO_KEY);
    if (saved) {
      try {
        return { ...defaultRepo(), ...JSON.parse(saved) };
      } catch {
        /* ignora */
      }
    }
    return defaultRepo();
  });
  const [config, setConfig] = useState<PacotesConfig>(() => structuredClone(PACOTES_CONFIG));
  const [original, setOriginal] = useState(() => JSON.stringify(PACOTES_CONFIG));
  const { pacotes, exibirPrecos } = config;
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const calculados = useMemo(() => calcularPacotes(pacotes, exibirPrecos), [pacotes, exibirPrecos]);
  const changed = JSON.stringify(config) !== original;
  const invalid = pacotes.some((p) => !p.titulo.trim() || !(p.preco > 0));
  const busy = status.kind === "busy";

  // Página privada: não indexar e título próprio
  useEffect(() => {
    document.title = "Painel Admin | Zélia Senna";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  // Com token salvo, carrega a versão mais recente do GitHub ao abrir
  useEffect(() => {
    if (savedToken) void reload(savedToken);
  }, []);

  useEffect(() => {
    writeStorage(TOKEN_KEY, remember && token ? token : null);
  }, [remember, token]);

  function updateRepo(patch: Partial<RepoConfig>) {
    const next = { ...repo, ...patch };
    setRepo(next);
    writeStorage(REPO_KEY, JSON.stringify(next));
  }

  function update(i: number, patch: Partial<PacoteData>) {
    setConfig((c) => ({
      ...c,
      pacotes: c.pacotes.map((p, idx) => (idx === i ? { ...p, ...patch } : p)),
    }));
    if (status.kind !== "busy") setStatus({ kind: "idle" });
  }

  function toggleExibirPrecos(value: boolean) {
    setConfig((c) => ({ ...c, exibirPrecos: value }));
    if (status.kind !== "busy") setStatus({ kind: "idle" });
  }

  async function reload(t = token) {
    if (!t.trim()) return setStatus({ kind: "error", text: "Informe o token para carregar do GitHub." });
    setStatus({ kind: "busy", text: "Carregando preços atuais do GitHub…" });
    try {
      const { config: remote } = await fetchPacotes(t.trim(), repo);
      setConfig(remote);
      setOriginal(JSON.stringify(remote));
      setStatus({ kind: "ok", text: "Preços atuais carregados do GitHub." });
    } catch (e) {
      setStatus({ kind: "error", text: (e as Error).message });
    }
  }

  async function save() {
    if (!token.trim()) return setStatus({ kind: "error", text: "Informe o GitHub Personal Access Token." });
    if (invalid) return setStatus({ kind: "error", text: "Preencha um título e um preço maior que zero em todos os pacotes." });
    setStatus({ kind: "busy", text: "Publicando no GitHub…" });
    try {
      const cleanPacotes = pacotes.map((p) => {
        const out: PacoteData = { id: p.id, titulo: p.titulo.trim(), quantidade: p.quantidade, preco: Math.round(p.preco * 100) / 100 };
        if (p.subtitulo?.trim()) out.subtitulo = p.subtitulo.trim();
        if (p.destaque) out.destaque = true;
        return out;
      });
      const clean: PacotesConfig = { exibirPrecos, pacotes: cleanPacotes };
      const { commitUrl } = await savePacotes(token.trim(), repo, clean);
      setConfig(clean);
      setOriginal(JSON.stringify(clean));
      setStatus({
        kind: "ok",
        text: "Alterações salvas! O site no Cloudflare Pages será atualizado em cerca de 45 segundos.",
        link: commitUrl,
      });
    } catch (e) {
      setStatus({ kind: "error", text: (e as Error).message });
    }
  }

  function logout() {
    writeStorage(TOKEN_KEY, null);
    setToken("");
    setRemember(false);
    setStatus({ kind: "ok", text: "Token removido deste aparelho." });
  }

  return (
    <div className="min-h-screen bg-mist pb-16">
      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-gold/70">
              <img src={IMAGES.logo} alt="" className="h-full w-full scale-[1.35] object-contain" />
            </span>
            <div className="leading-tight">
              <p className="font-extrabold">Painel Admin</p>
              <p className="text-xs text-white/70">Preços dos pacotes</p>
            </div>
          </div>
          <a href="/" className="text-sm font-semibold text-white/80 hover:text-white">
            Ver site →
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 pt-8 sm:px-6">
        {/* Token */}
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
          <h1 className="text-xl font-extrabold">Acesso ao GitHub</h1>
          <p className="mt-1 text-sm text-slate-600">
            Use um <strong>Personal Access Token</strong> com permissão{" "}
            <em>Contents: Read and write</em> somente no repositório do site.
          </p>
          <label htmlFor="token" className="mt-5 block text-sm font-bold text-navy">
            GitHub Personal Access Token
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="token"
              type={showToken ? "text" : "password"}
              autoComplete="off"
              spellCheck={false}
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="github_pat_…"
              className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
            />
            <button
              type="button"
              onClick={() => setShowToken((s) => !s)}
              className="rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-600 hover:border-royal hover:text-royal"
            >
              {showToken ? "Ocultar" : "Mostrar"}
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-5 w-5 accent-royal"
              />
              Lembrar o token neste aparelho
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => reload()}
                disabled={busy}
                className="rounded-full border-2 border-navy/15 px-4 py-2 text-sm font-bold text-navy hover:border-royal hover:text-royal disabled:opacity-50"
              >
                Carregar do GitHub
              </button>
              <button
                type="button"
                onClick={logout}
                className="rounded-full px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
              >
                Sair / Limpar token
              </button>
            </div>
          </div>

          <details className="mt-5 rounded-2xl bg-mist px-4 py-3 text-sm">
            <summary className="cursor-pointer font-bold text-navy">Configurações avançadas</summary>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {(["owner", "repo", "branch"] as const).map((k) => (
                <label key={k} className="block">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    {k === "owner" ? "Dono (owner)" : k === "repo" ? "Repositório" : "Branch"}
                  </span>
                  <input
                    value={repo[k]}
                    onChange={(e) => updateRepo({ [k]: e.target.value.trim() })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base outline-none focus:border-royal"
                  />
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={() => updateRepo(defaultRepo())}
              className="mt-3 text-xs font-semibold text-royal hover:underline"
            >
              Restaurar padrão ({__GITHUB_REPO__}, main)
            </button>
          </details>
        </section>

        {/* Visibilidade dos preços */}
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <span className="font-extrabold text-navy">Exibir preços publicamente no site</span>
            <input
              type="checkbox"
              role="switch"
              checked={exibirPrecos}
              disabled={busy}
              onChange={(e) => toggleExibirPrecos(e.target.checked)}
              aria-describedby="exibir-precos-ajuda"
              className="peer sr-only"
            />
            <span
              aria-hidden
              className="relative h-7 w-12 shrink-0 rounded-full bg-slate-300 transition peer-checked:bg-royal peer-focus-visible:ring-2 peer-focus-visible:ring-royal peer-focus-visible:ring-offset-2 after:absolute after:top-1 after:left-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5"
            />
          </label>
          <p id="exibir-precos-ajuda" className="mt-2 text-sm text-slate-600">
            {exibirPrecos
              ? "Ligado: o site mostra os valores em R$ de cada pacote."
              : "Desligado: o site mostra “Valores sob consulta” e o botão para perguntar o valor no WhatsApp. Você ainda pode editar os preços abaixo."}
          </p>
        </section>

        {/* Pacotes */}
        <section className="space-y-4">
          {calculados.map((c, i) => {
            const p = pacotes[i];
            return (
              <article
                key={p.id}
                className={`rounded-3xl bg-white p-6 shadow-sm ring-1 ${p.destaque ? "ring-2 ring-gold" : "ring-slate-200/70"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold">
                    {p.quantidade === 1 ? "1 aula" : `${p.quantidade} aulas`}
                  </h2>
                  {p.destaque && (
                    <span className="rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-navy">
                      ★ Mais Procurado
                    </span>
                  )}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_12rem]">
                  <div className="space-y-3">
                    <label className="block">
                      <span className="text-sm font-bold text-navy">Título</span>
                      <input
                        value={p.titulo}
                        onChange={(e) => update(i, { titulo: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-base outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-bold text-navy">
                        Subtítulo <span className="font-normal text-slate-500">(opcional — vazio mostra um texto sobre a economia)</span>
                      </span>
                      <input
                        value={p.subtitulo ?? ""}
                        onChange={(e) => update(i, { subtitulo: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-base outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-sm font-bold text-navy">Preço total (R$)</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="0.01"
                      value={Number.isFinite(p.preco) ? p.preco : ""}
                      onChange={(e) => update(i, { preco: e.target.value === "" ? NaN : Number(e.target.value) })}
                      className={`mt-1 w-full rounded-xl border px-4 py-2.5 text-2xl font-extrabold text-navy outline-none focus:ring-2 focus:ring-royal/20 ${
                        p.preco > 0 ? "border-slate-300 focus:border-royal" : "border-red-400"
                      }`}
                    />
                  </label>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-mist p-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-slate-500">Por aula</dt>
                    <dd className="font-extrabold whitespace-nowrap text-royal">
                      {p.preco > 0 ? formatBRL(c.porAula) : "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Economia</dt>
                    <dd className="font-extrabold whitespace-nowrap text-[#128C4A]">
                      {p.quantidade === 1 ? "—" : p.preco > 0 ? formatBRL(c.economia) : "—"}
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-slate-500">No card aparece</dt>
                    <dd className="font-semibold text-slate-700">{c.nota}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </section>

        {/* Salvar */}
        <section className="sticky bottom-4 rounded-3xl bg-white p-4 shadow-xl ring-1 ring-slate-200 sm:p-5">
          {status.kind !== "idle" && (
            <p
              role="status"
              className={`mb-3 rounded-xl px-4 py-3 text-sm font-semibold ${
                status.kind === "error"
                  ? "bg-red-50 text-red-700"
                  : status.kind === "ok"
                    ? "bg-whats/10 text-[#0f6b3a]"
                    : "bg-royal-50 text-royal"
              }`}
            >
              {status.text}
              {status.kind === "ok" && status.link && (
                <>
                  {" "}
                  <a href={status.link} target="_blank" rel="noopener noreferrer" className="underline">
                    Ver alteração no GitHub
                  </a>
                </>
              )}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              {changed ? "Há alterações não publicadas." : "Nenhuma alteração pendente."}
            </p>
            <button
              type="button"
              onClick={save}
              disabled={busy || !changed}
              className="btn-whats disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {busy ? "Publicando…" : "Salvar e Publicar no Site"}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
