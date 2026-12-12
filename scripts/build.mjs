// Gera assets/js/dados.js a partir das pastas em conteudo/.
// Uso: npm run build   (ou: node scripts/build.mjs)
//
// Cada módulo é uma pasta em conteudo/ com:
//   modulo.json   -> título, ícone, cor, resumo, quiz e projeto
//   NN-nome.md    -> uma aula (a primeira linha "# Título" vira o título)
//   projeto.md    -> briefing do projeto do módulo
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const pastaConteudo = join(raiz, "conteudo");
const pkg = JSON.parse(readFileSync(join(raiz, "package.json"), "utf8"));

// ---------- utilidades ----------
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- destaque de sintaxe ----------
const KW_JS =
  "const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|super|this|import|from|export|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|null|undefined|true|false|type|interface|enum|implements|as|readonly|public|private|protected|void|never|unknown|any|string|number|boolean|keyof|satisfies";

const REGRAS = {
  js: [
    ["com", /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
    ["str", /`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y],
    ["kw", /=>/y],
    ["tag", /<\/?[A-Za-z][\w.]*|\/?>/y],
    ["kw", new RegExp(`\\b(?:${KW_JS})\\b`, "y")],
    ["num", /\b\d[\d_.]*\b/y],
    ["fn", /\b[A-Za-z_$][\w$]*(?=\s*\()/y],
    ["txt", /[A-Za-z_$][\w$]*|\s+|./y],
  ],
  html: [
    ["com", /<!--[\s\S]*?-->/y],
    ["tag", /<\/?[A-Za-z][\w-]*|\/?>|<!DOCTYPE[^>]*>/y],
    ["str", /"[^"]*"|'[^']*'/y],
    ["attr", /\b[\w-:@]+(?==)/y],
    ["txt", /[^<"'\w]+|\w+|./y],
  ],
  css: [
    ["com", /\/\*[\s\S]*?\*\//y],
    ["str", /"[^"]*"|'[^']*'/y],
    ["kw", /@[\w-]+/y],
    ["attr", /[\w-]+(?=\s*:(?!:)[^{;]*[;}\n])/y],
    ["num", /#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|fr|s|ms|deg)?\b/y],
    ["txt", /[\w-]+|\s+|./y],
  ],
  bash: [
    ["com", /#[^\n]*/y],
    ["str", /"(?:\\.|[^"\\])*"|'[^']*'/y],
    ["kw", /^(?:npm|npx|node|git|gh|cd|mkdir|code|ls|dir|winget|cat|echo|pnpm|tsc)\b/my],
    ["txt", /[^#"'\n]+|\n|./y],
  ],
  json: [
    ["attr", /"(?:\\.|[^"\\])*"(?=\s*:)/y],
    ["str", /"(?:\\.|[^"\\])*"/y],
    ["num", /-?\d+(?:\.\d+)?/y],
    ["kw", /\b(?:true|false|null)\b/y],
    ["txt", /\s+|./y],
  ],
};
const ALIAS = { ts: "js", tsx: "js", jsx: "js", javascript: "js", typescript: "js", powershell: "bash", sh: "bash", terminal: "bash", xml: "html", svg: "html" };

function destacar(codigo, lang) {
  const regras = REGRAS[ALIAS[lang] || lang];
  if (!regras) return esc(codigo);
  // linhas de terminal: "kw" só no início da linha
  let pos = 0, html = "";
  while (pos < codigo.length) {
    let casou = false;
    for (const [classe, re] of regras) {
      re.lastIndex = pos;
      if (re.flags.includes("m") && pos > 0 && codigo[pos - 1] !== "\n") continue;
      const m = re.exec(codigo);
      if (m && m.index === pos && m[0].length) {
        html += classe === "txt" ? esc(m[0]) : `<span class="t-${classe}">${esc(m[0])}</span>`;
        pos += m[0].length;
        casou = true;
        break;
      }
    }
    if (!casou) { html += esc(codigo[pos]); pos++; }
  }
  return html;
}

// ---------- markdown simplificado ----------
function inline(texto) {
  const codigos = [];
  let s = texto.replace(/``\s?(.+?)\s?``|`([^`]+)`/g, (_, c2, c1) => { const c = c2 ?? c1; codigos.push(c); return `\u0000${codigos.length - 1}\u0000`; });
  s = esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codigos[+i])}</code>`);
}

const NOMES_LANG = { js: "JavaScript", javascript: "JavaScript", ts: "TypeScript", tsx: "TSX", jsx: "JSX", html: "HTML", css: "CSS", bash: "Terminal", powershell: "Terminal", sh: "Terminal", terminal: "Terminal", json: "JSON", txt: "Texto", "": "Código" };

function blocoCodigo(codigo, lang, arquivo) {
  const nome = arquivo || NOMES_LANG[lang] || lang;
  return `<div class="codigo"><div class="codigo-topo"><span>${esc(nome)}</span><button class="copiar" type="button">Copiar</button></div><pre><code class="lang-${esc(lang)}">${destacar(codigo, lang)}</code></pre></div>`;
}

function playground(codigo, titulo, modo = "html") {
  const padrao = modo === "react" ? "Playground React — edite o componente e veja o resultado" : "Playground — edite e veja o resultado";
  return `<div class="playground" data-modo="${modo}"><div class="pg-topo"><span>${modo === "react" ? "⚛" : "▶"} ${esc(titulo || padrao)}</span><button class="pg-reset" type="button">Restaurar</button></div><div class="pg-corpo"><textarea class="pg-editor" spellcheck="false" data-original="${esc(codigo)}">${esc(codigo)}</textarea><div class="pg-saida"><iframe class="pg-frame" sandbox="allow-scripts allow-modals allow-forms" title="Resultado"></iframe><div class="pg-console" hidden></div></div></div></div>`;
}

const INICIO_BLOCO = /^(```|~~~|:::|#{1,4} |> |[-*] |\d+\. |\|)/;

function md(fonte) {
  const L = fonte.replace(/\r/g, "").split("\n");
  const out = [];
  let i = 0;
  while (i < L.length) {
    const l = L[i];
    // bloco de código / playground
    let m = l.match(/^(```|~~~)\s*([\w-]*)\s*(.*)$/);
    if (m) {
      const cerca = m[1], lang = m[2], extra = m[3];
      const buf = [];
      i++;
      while (i < L.length && !L[i].startsWith(cerca)) buf.push(L[i++]);
      i++;
      if (lang === "playground") out.push(playground(buf.join("\n"), extra));
      else if (lang === "playground-react") out.push(playground(buf.join("\n"), extra, "react"));
      else out.push(blocoCodigo(buf.join("\n"), lang, extra));
      continue;
    }
    // blocos especiais :::exercicio  (com :::dica e :::solucao) ... :::fim
    m = l.match(/^:::(exercicio|desafio)\s*(.*)$/);
    if (m) {
      const partes = { enunciado: [], dica: [], solucao: [] };
      let atual = "enunciado";
      i++;
      while (i < L.length && !/^:::fim/.test(L[i])) {
        const mm = L[i].match(/^:::(dica|solucao)\s*$/);
        if (mm) atual = mm[1]; else partes[atual].push(L[i]);
        i++;
      }
      i++;
      const icone = m[1] === "desafio" ? "🚀" : "🏋️";
      const rotulo = m[1] === "desafio" ? "Desafio" : "Exercício";
      let h = `<div class="exercicio ${m[1]}"><div class="ex-titulo">${icone} ${rotulo}${m[2] ? ": " + inline(m[2]) : ""}</div>${md(partes.enunciado.join("\n"))}`;
      if (partes.dica.length) h += `<details class="dica"><summary>💡 Ver dica</summary>${md(partes.dica.join("\n"))}</details>`;
      if (partes.solucao.length) h += `<details class="solucao"><summary>✅ Ver solução</summary>${md(partes.solucao.join("\n"))}</details>`;
      out.push(h + "</div>");
      continue;
    }
    // títulos
    m = l.match(/^(#{1,4}) (.*)$/);
    if (m) { const n = m[1].length; out.push(`<h${n}>${inline(m[2])}</h${n}>`); i++; continue; }
    // destaque (> 💡 texto)
    if (l.startsWith("> ")) {
      const buf = [];
      while (i < L.length && L[i].startsWith(">")) buf.push(L[i++].replace(/^> ?/, ""));
      const txt = buf.join("\n");
      const tipo = /^⚠️/.test(txt) ? "aviso" : /^🎯/.test(txt) ? "objetivo" : "dica";
      out.push(`<div class="callout ${tipo}">${md(txt)}</div>`);
      continue;
    }
    // listas
    if (/^([-*]|\d+\.) /.test(l)) {
      const ord = /^\d+\. /.test(l);
      const itens = [];
      while (i < L.length && /^([-*]|\d+\.) /.test(L[i])) {
        let item = L[i].replace(/^([-*]|\d+\.) /, "");
        i++;
        while (i < L.length && /^\s{2,}\S/.test(L[i]) && !/^\s*([-*]|\d+\.) /.test(L[i])) item += " " + L[i++].trim();
        itens.push(`<li>${inline(item)}</li>`);
      }
      out.push(ord ? `<ol>${itens.join("")}</ol>` : `<ul>${itens.join("")}</ul>`);
      continue;
    }
    // tabela
    if (l.startsWith("|")) {
      const linhas = [];
      while (i < L.length && L[i].startsWith("|")) linhas.push(L[i++]);
      const cel = (x) => x.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const cab = cel(linhas[0]);
      const corpo = linhas.slice(2).map(cel);
      out.push(`<div class="tabela"><table><thead><tr>${cab.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${corpo.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    if (!l.trim()) { i++; continue; }
    // parágrafo
    const buf = [];
    while (i < L.length && L[i].trim() && !INICIO_BLOCO.test(L[i])) buf.push(L[i++]);
    out.push(`<p>${inline(buf.join(" "))}</p>`);
  }
  return out.join("\n");
}

// ---------- montar os módulos ----------
const modulos = [];
for (const pasta of readdirSync(pastaConteudo, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()) {
  const dir = join(pastaConteudo, pasta);
  const info = JSON.parse(readFileSync(join(dir, "modulo.json"), "utf8"));
  const aulas = readdirSync(dir)
    .filter((f) => /^\d+.*\.md$/.test(f))
    .sort()
    .map((f) => {
      const texto = readFileSync(join(dir, f), "utf8").replace(/\r/g, "");
      const [primeira, ...resto] = texto.split("\n");
      const titulo = primeira.replace(/^#\s*/, "").trim();
      const palavras = resto.join(" ").split(/\s+/).length;
      return { id: f.replace(/\.md$/, ""), titulo, minutos: Math.max(5, Math.round(palavras / 60) + 5), html: md(resto.join("\n")) };
    });
  const projetoMd = join(dir, "projeto.md");
  const projeto = info.projeto ? { ...info.projeto, html: existsSync(projetoMd) ? md(readFileSync(projetoMd, "utf8")) : "" } : null;
  modulos.push({ id: pasta.slice(0, 2), pasta, ...info, aulas, projeto });
  console.log(`✔ ${pasta}: ${aulas.length} aulas${projeto ? ", projeto" : ""}${info.quiz ? `, quiz (${info.quiz.length})` : ""}`);
}

const dados = { versao: pkg.version, repo: pkg.repository?.url?.replace(/\.git$/, "") || "", modulos };
writeFileSync(join(raiz, "assets", "js", "dados.js"), `// Arquivo GERADO por scripts/build.mjs — não edite à mão.\nwindow.CURSO = ${JSON.stringify(dados)};\n`);
console.log(`\nassets/js/dados.js gerado (versão ${pkg.version}).`);
