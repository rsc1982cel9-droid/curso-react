// ==========================================================
// Curso React — lógica do site (JavaScript puro, sem bibliotecas)
// Rotas (no "#" da URL):
//   #/                    página inicial
//   #/m/01                página do módulo 01
//   #/m/01/a/2            aula 2 do módulo 01
//   #/m/01/quiz           quiz do módulo
//   #/m/01/projeto        projeto do módulo
// ==========================================================
(() => {
  const C = window.CURSO;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const principal = $("#principal");
  const lateral = $("#lateral");

  // ---------- progresso salvo no navegador ----------
  const CHAVE = "cr-progresso";
  const prog = Object.assign({ aulas: {}, quiz: {}, projetos: {}, req: {}, ultima: "" }, JSON.parse(localStorage.getItem(CHAVE) || "{}"));
  const salvar = () => localStorage.setItem(CHAVE, JSON.stringify(prog));

  const chaveAula = (m, a) => `${m.id}/${a.id}`;
  const modulo = (id) => C.modulos.find((m) => m.id === id);
  const temConteudo = (m) => m.aulas.length > 0;

  function contagem(m) {
    const total = m.aulas.length + (m.quiz?.length ? 1 : 0) + (m.projeto && temConteudo(m) ? 1 : 0);
    let feitos = m.aulas.filter((a) => prog.aulas[chaveAula(m, a)]).length;
    if (m.quiz?.length && prog.quiz[m.id] != null) feitos++;
    if (m.projeto && prog.projetos[m.id]) feitos++;
    return { total, feitos, pct: total ? Math.round((feitos / total) * 100) : 0 };
  }
  function contagemGeral() {
    let total = 0, feitos = 0;
    C.modulos.filter(temConteudo).forEach((m) => { const c = contagem(m); total += c.total; feitos += c.feitos; });
    return { total, feitos, pct: total ? Math.round((feitos / total) * 100) : 0 };
  }

  // ---------- utilidades ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("ver");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("ver"), 2200);
  }
  const rodape = () => `<footer class="rodape">Curso React · versão ${esc(C.versao)} · <a href="${esc(C.repo)}" target="_blank" rel="noopener">código no GitHub</a><br>Feito para estudar no seu ritmo — seu progresso fica salvo neste navegador.</footer>`;
  const statusChip = (c) => c.pct === 100 ? `<span class="chip ok">✓ Concluído</span>` : c.feitos ? `<span class="chip andamento">● Em andamento</span>` : `<span class="chip">Não iniciado</span>`;
  const minutosModulo = (m) => m.aulas.reduce((s, a) => s + a.minutos, 0);
  const fmtTempo = (min) => (min >= 60 ? `~${Math.round(min / 6) / 10}h`.replace(".", ",") : `~${min} min`);

  function atualizarTopo() {
    const g = contagemGeral();
    $("#barra-global").style.width = g.pct + "%";
    $("#pct-global").textContent = g.pct + "%";
    $("#link-repo").href = C.repo;
  }

  // ---------- menu lateral ----------
  function desenharLateral(atual) {
    lateral.innerHTML = C.modulos.map((m) => {
      const c = contagem(m);
      const aberto = atual && atual.m === m.id;
      const bloq = !temConteudo(m);
      const link = (href, rotulo, feito, eAtual) =>
        `<li><a href="${href}" class="${eAtual ? "atual" : ""}"><span class="marca ${feito ? "ok" : ""}"></span>${rotulo}</a></li>`;
      return `<details class="lat-modulo ${bloq ? "bloqueado" : ""}" style="--cor:${m.cor}" ${aberto ? "open" : ""}>
        <summary><span class="lat-num">${m.icone}</span><span class="lat-titulo">${esc(m.titulo)}<small>Módulo ${m.id} · ${bloq ? "em breve" : c.pct + "%"}</small></span></summary>
        ${bloq ? "" : `<ul class="lat-lista">
          ${link(`#/m/${m.id}`, "Visão geral", false, aberto && atual.tipo === "modulo")}
          ${m.aulas.map((a, i) => link(`#/m/${m.id}/a/${i + 1}`, `${i + 1}. ${esc(a.titulo)}`, prog.aulas[chaveAula(m, a)], aberto && atual.tipo === "aula" && atual.i === i)).join("")}
          ${m.quiz?.length ? link(`#/m/${m.id}/quiz`, "🧠 Quiz", prog.quiz[m.id] != null, aberto && atual.tipo === "quiz") : ""}
          ${m.projeto ? link(`#/m/${m.id}/projeto`, "🚀 Projeto: " + esc(m.projeto.titulo), prog.projetos[m.id], aberto && atual.tipo === "projeto") : ""}
        </ul>`}
      </details>`;
    }).join("");
    const ativo = $(".atual", lateral);
    if (ativo) ativo.scrollIntoView({ block: "center" });
  }

  // ---------- páginas ----------
  function paginaInicial() {
    const g = contagemGeral();
    const aulasFeitas = Object.values(prog.aulas).filter(Boolean).length;
    const totalAulas = C.modulos.reduce((s, m) => s + m.aulas.length, 0);
    const projFeitos = Object.values(prog.projetos).filter(Boolean).length;
    const totalProj = C.modulos.filter((m) => m.projeto && temConteudo(m)).length;
    const continuar = prog.ultima || (C.modulos.find(temConteudo) ? `#/m/${C.modulos.find(temConteudo).id}/a/1` : "#/");
    return `
    <section class="hero"><div class="container hero-grade">
      <div>
        <span class="chip">🎓 Do zero ao avançado · focado em projetos</span>
        <h1>Aprenda <span class="grad">React</span> construindo projetos de verdade</h1>
        <p class="sub">Aulas curtas, prática no próprio navegador e um projeto no fim de cada módulo. Você começa no HTML e termina publicando um app full stack com TypeScript, Node.js e Next.js.</p>
        <div class="hero-acoes">
          <a class="btn btn-primario" href="${continuar}">${prog.ultima ? "▶ Continuar de onde parei" : "▶ Começar agora"}</a>
          <a class="btn" href="#trilha" data-rolar="trilha">Ver a trilha</a>
        </div>
        <div class="techs">${["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "Next.js"].map((t) => `<span class="chip">${t}</span>`).join("")}</div>
      </div>
      <div class="cartao card-progresso">
        <strong>Seu progresso</strong>
        <div class="anel" style="--p:${g.pct}"><span>${g.pct}%</span></div>
        <div class="stats">
          <div><b>${aulasFeitas}/${totalAulas}</b><small>aulas</small></div>
          <div><b>${projFeitos}/${totalProj}</b><small>projetos</small></div>
          <div><b>${Object.keys(prog.quiz).length}</b><small>quizzes</small></div>
        </div>
      </div>
    </div></section>

    <section class="secao"><div class="container">
      <div class="secao-titulo"><div><h2>Como funciona</h2><p>Cada aula cabe em uma tela. O foco é fazer.</p></div></div>
      <div class="passos">
        <div class="cartao passo"><div class="ic">📖</div><h3>Aula curta</h3><p>O conceito em poucas linhas e um exemplo direto.</p></div>
        <div class="cartao passo"><div class="ic">▶️</div><h3>Pratique aqui</h3><p>Edite o código no playground e veja o resultado na hora.</p></div>
        <div class="cartao passo"><div class="ic">🏋️</div><h3>Exercícios</h3><p>Com dica e solução escondidas para você conferir.</p></div>
        <div class="cartao passo"><div class="ic">🚀</div><h3>Projeto</h3><p>Todo módulo termina com algo real para o seu portfólio.</p></div>
      </div>
    </div></section>

    <section class="secao" id="trilha"><div class="container">
      <div class="secao-titulo"><div><h2>A trilha</h2><p>${C.modulos.length} módulos, do primeiro HTML ao deploy.</p></div></div>
      <div class="trilha">${C.modulos.map(cardModulo).join("")}</div>
    </div></section>
    ${rodape()}`;
  }

  function cardModulo(m) {
    const c = contagem(m);
    const vazio = !temConteudo(m);
    return `<a class="card-mod ${vazio ? "embreve" : ""}" href="#/m/${m.id}" style="--cor:${m.cor}">
      <div class="cab"><span class="num">MÓDULO ${m.id}</span>${vazio ? `<span class="chip">Em breve</span>` : statusChip(c)}</div>
      <div style="display:flex;gap:.9rem;align-items:center"><span class="ic">${m.icone}</span><h3>${esc(m.titulo)}</h3></div>
      <p>${esc(m.resumo)}</p>
      ${m.projeto ? `<div class="proj">🚀 <b>Projeto:</b> ${esc(m.projeto.titulo)}</div>` : ""}
      <div class="meta">${vazio ? "" : `<span>📖 ${m.aulas.length} aulas</span><span>·</span><span>⏱ ${fmtTempo(minutosModulo(m))}</span>`}</div>
      ${vazio ? "" : `<div class="barra"><span style="width:${c.pct}%"></span></div>`}
    </a>`;
  }

  function paginaModulo(m) {
    const c = contagem(m);
    const primeiraPendente = m.aulas.findIndex((a) => !prog.aulas[chaveAula(m, a)]);
    const destino = primeiraPendente === -1 ? (m.projeto ? `#/m/${m.id}/projeto` : `#/m/${m.id}/a/1`) : `#/m/${m.id}/a/${primeiraPendente + 1}`;
    return `<div class="pagina" style="--cor:${m.cor}">
      <div class="banner" style="--cor:${m.cor}">
        <div class="ic">${m.icone}</div>
        <div class="num">MÓDULO ${m.id}</div>
        <h1>${esc(m.titulo)}</h1>
        <p>${esc(m.resumo)}</p>
        <div style="display:flex;gap:.75rem;align-items:center;flex-wrap:wrap">
          <a class="btn btn-primario" href="${destino}">${c.feitos ? "▶ Continuar" : "▶ Começar módulo"}</a>
          ${statusChip(c)}<span class="chip">📖 ${m.aulas.length} aulas</span><span class="chip">⏱ ${fmtTempo(minutosModulo(m))}</span>
        </div>
        <div class="barra" style="margin-top:1.2rem"><span style="width:${c.pct}%"></span></div>
      </div>
      ${m.objetivos?.length ? `<div class="callout objetivo"><p><strong>🎯 Ao final deste módulo você vai saber:</strong></p><ul>${m.objetivos.map((o) => `<li>${esc(o)}</li>`).join("")}</ul></div>` : ""}
      <h2>Aulas</h2>
      <div class="lista-itens">
        ${m.aulas.map((a, i) => `<a class="item ${prog.aulas[chaveAula(m, a)] ? "feito" : ""}" href="#/m/${m.id}/a/${i + 1}">
          <span class="n">${prog.aulas[chaveAula(m, a)] ? "✓" : i + 1}</span><span class="t">${esc(a.titulo)}<small>⏱ ${a.minutos} min</small></span><span>→</span></a>`).join("")}
        ${m.quiz?.length ? `<a class="item especial ${prog.quiz[m.id] != null ? "feito" : ""}" href="#/m/${m.id}/quiz"><span class="n">🧠</span><span class="t">Quiz do módulo<small>${m.quiz.length} perguntas${prog.quiz[m.id] != null ? ` · melhor nota: ${prog.quiz[m.id]}%` : ""}</small></span><span>→</span></a>` : ""}
        ${m.projeto ? `<a class="item especial ${prog.projetos[m.id] ? "feito" : ""}" href="#/m/${m.id}/projeto"><span class="n">🚀</span><span class="t">Projeto: ${esc(m.projeto.titulo)}<small>${esc(m.projeto.subtitulo || "Coloque em prática tudo do módulo")}</small></span><span>→</span></a>` : ""}
      </div>
      ${rodape()}
    </div>`;
  }

  function navegacao(m, i) {
    // lista linear: aulas, quiz, projeto
    const seq = [...m.aulas.map((a, k) => ({ href: `#/m/${m.id}/a/${k + 1}`, rot: a.titulo })),
      ...(m.quiz?.length ? [{ href: `#/m/${m.id}/quiz`, rot: "Quiz do módulo" }] : []),
      ...(m.projeto ? [{ href: `#/m/${m.id}/projeto`, rot: "Projeto do módulo" }] : [])];
    const idx = typeof i === "number" ? i : seq.findIndex((s) => s.href.endsWith("/" + i));
    const prox = seq[idx + 1] || (() => {
      const k = C.modulos.indexOf(m);
      const p = C.modulos.slice(k + 1).find(temConteudo);
      return p ? { href: `#/m/${p.id}`, rot: `Módulo ${p.id}: ${p.titulo}` } : null;
    })();
    return { ant: seq[idx - 1], prox };
  }

  function paginaAula(m, i) {
    const a = m.aulas[i];
    const feita = !!prog.aulas[chaveAula(m, a)];
    const { ant, prox } = navegacao(m, i);
    return `<div class="pagina" style="--cor:${m.cor}">
      <div class="aula-cab">
        <div class="migalhas"><a href="#/">Início</a> › <a href="#/m/${m.id}">${m.icone} Módulo ${m.id} · ${esc(m.titulo)}</a></div>
        <h1>${esc(a.titulo)}</h1>
        <div class="aula-meta"><span class="chip">Aula ${i + 1} de ${m.aulas.length}</span><span class="chip">⏱ ${a.minutos} min</span>${feita ? `<span class="chip ok">✓ Concluída</span>` : ""}</div>
      </div>
      <article class="conteudo">${a.html}</article>
      <div class="aula-nav">
        ${ant ? `<a class="btn" href="${ant.href}">← ${esc(ant.rot)}</a>` : "<span></span>"}
        <div style="display:flex;gap:.6rem;flex-wrap:wrap">
          ${feita ? `<button class="btn" data-acao="desmarcar">Marcar como não concluída</button>` : ""}
          <button class="btn ${feita ? "" : "btn-ok"}" data-acao="concluir" data-prox="${prox ? prox.href : "#/"}">${feita ? "Próxima →" : "✓ Concluir e avançar"}</button>
        </div>
      </div>
      ${rodape()}
    </div>`;
  }

  function paginaQuiz(m) {
    const { ant, prox } = navegacao(m, "quiz");
    return `<div class="pagina" style="--cor:${m.cor}">
      <div class="aula-cab">
        <div class="migalhas"><a href="#/">Início</a> › <a href="#/m/${m.id}">${m.icone} Módulo ${m.id} · ${esc(m.titulo)}</a></div>
        <h1>🧠 Quiz do módulo</h1>
        <div class="aula-meta"><span class="chip">${m.quiz.length} perguntas</span>${prog.quiz[m.id] != null ? `<span class="chip ok">Melhor nota: ${prog.quiz[m.id]}%</span>` : ""}</div>
      </div>
      <div id="quiz">${m.quiz.map((q, k) => `<div class="cartao quiz-q" data-q="${k}">
        <h3>${k + 1}. ${esc(q.p)}</h3>
        <div class="opcoes">${q.o.map((o, j) => `<button class="opcao" data-j="${j}">${esc(o)}</button>`).join("")}</div>
        <div class="explicacao" hidden>${esc(q.e || "")}</div>
      </div>`).join("")}</div>
      <div id="quiz-resultado"></div>
      <div class="aula-nav">${ant ? `<a class="btn" href="${ant.href}">← ${esc(ant.rot)}</a>` : "<span></span>"}${prox ? `<a class="btn" href="${prox.href}">${esc(prox.rot)} →</a>` : ""}</div>
      ${rodape()}
    </div>`;
  }

  function paginaProjeto(m) {
    const p = m.projeto;
    const feito = !!prog.projetos[m.id];
    const marcados = prog.req[m.id] || [];
    const { ant, prox } = navegacao(m, "projeto");
    const urlPasta = p.pasta ? `${C.repo}/tree/main/${p.pasta}` : "";
    return `<div class="pagina" style="--cor:${m.cor}">
      <div class="banner" style="--cor:${m.cor}">
        <div class="migalhas"><a href="#/">Início</a> › <a href="#/m/${m.id}">Módulo ${m.id}</a></div>
        <div class="ic" style="margin-top:.6rem">🚀</div>
        <div class="num">PROJETO DO MÓDULO ${m.id}</div>
        <h1>${esc(p.titulo)}</h1>
        ${p.subtitulo ? `<p>${esc(p.subtitulo)}</p>` : ""}
        <div style="display:flex;gap:.5rem;flex-wrap:wrap">${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}${feito ? `<span class="chip ok">✓ Concluído</span>` : ""}</div>
      </div>
      <article class="conteudo">${p.html}</article>
      ${p.requisitos?.length ? `<h2>✅ Checklist de requisitos</h2><p style="color:var(--texto-2)">Marque conforme for terminando. Fica salvo no navegador.</p>
      <ul class="requisitos">${p.requisitos.map((r, k) => `<li><label><input type="checkbox" data-req="${k}" ${marcados[k] ? "checked" : ""}><span>${esc(r)}</span></label></li>`).join("")}</ul>` : ""}
      ${p.pasta ? `<h2>📁 Código do projeto</h2><div class="cartao caixa-pasta"><div>Código inicial e solução em <code>${esc(p.pasta)}/</code><br><small style="color:var(--texto-2)">Tente fazer sozinho antes de abrir a pasta <code>solucao</code>.</small></div><a class="btn" href="${urlPasta}" target="_blank" rel="noopener">Abrir no GitHub ↗</a></div>` : ""}
      <div class="aula-nav">
        ${ant ? `<a class="btn" href="${ant.href}">← ${esc(ant.rot)}</a>` : "<span></span>"}
        <div style="display:flex;gap:.6rem;flex-wrap:wrap">
          <button class="btn ${feito ? "" : "btn-ok"}" data-acao="projeto">${feito ? "Desmarcar projeto" : "🎉 Marcar projeto como concluído"}</button>
          ${prox ? `<a class="btn" href="${prox.href}">${esc(prox.rot)} →</a>` : ""}
        </div>
      </div>
      ${rodape()}
    </div>`;
  }

  // ---------- interações dentro do conteúdo ----------
  function ligarCodigo() {
    $$(".copiar", principal).forEach((b) => b.addEventListener("click", async () => {
      const texto = b.closest(".codigo").querySelector("code").innerText;
      try { await navigator.clipboard.writeText(texto); } catch {
        const t = document.createElement("textarea"); t.value = texto; document.body.append(t); t.select(); document.execCommand("copy"); t.remove();
      }
      b.textContent = "Copiado ✓"; setTimeout(() => (b.textContent = "Copiar"), 1500);
    }));
  }

  // console falso dentro do iframe: repassa console.log para a página
  const SHIM = (id) => `<script>(function(){var s=function(t,a){try{parent.postMessage({pg:${id},t:t,a:[].map.call(a,function(x){if(typeof x==="object"&&x!==null){try{return JSON.stringify(x)}catch(e){return String(x)}}return String(x)})},"*")}catch(e){}};["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){s(k,arguments);o.apply(console,arguments)}});addEventListener("error",function(e){s("error",["Erro: "+e.message])});})();<\/script><style>body{font-family:system-ui,sans-serif}</style>`;
  // Playground React: compila JSX/TSX no navegador com Babel e carrega o React via esm.sh (precisa de internet)
  const REACT = (codigo) => `<div id="root"></div>
<style>#root{font-family:system-ui,sans-serif}</style>
<script type="importmap">{"imports":{"react":"https://esm.sh/react@19","react/jsx-runtime":"https://esm.sh/react@19/jsx-runtime","react-dom/client":"https://esm.sh/react-dom@19/client?deps=react@19"}}<\/script>
<script src="https://unpkg.com/@babel/standalone@7/babel.min.js"><\/script>
<textarea id="fonte" hidden>${esc(codigo)}</textarea>
<script>
  if (!window.Babel) { document.getElementById("root").textContent = "Sem internet: o playground React precisa baixar o React e o Babel."; }
  else {
    try {
      var fonte = document.getElementById("fonte").value + '\\nimport { createRoot as __cr } from "react-dom/client";\\n__cr(document.getElementById("root")).render(<App />);';
      var js = Babel.transform(fonte, { filename: "App.tsx", presets: [["typescript", { isTSX: true, allExtensions: true }], ["react", { runtime: "automatic" }]] }).code;
      var s = document.createElement("script"); s.type = "module"; s.textContent = js; document.body.appendChild(s);
    } catch (e) { console.error(e.message.split("\\n")[0]); }
  }
<\/script>`;

  let pgId = 0;
  function ligarPlaygrounds() {
    $$(".playground", principal).forEach((pg) => {
      const id = ++pgId;
      const ed = $(".pg-editor", pg), fr = $(".pg-frame", pg), cons = $(".pg-console", pg);
      pg.dataset.id = id;
      const montar = pg.dataset.modo === "react" ? REACT : (c) => c;
      const rodar = () => { cons.innerHTML = ""; cons.hidden = true; fr.srcdoc = SHIM(id) + montar(ed.value); };
      let t;
      ed.addEventListener("input", () => { clearTimeout(t); t = setTimeout(rodar, 400); });
      ed.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const { selectionStart: s, selectionEnd: f } = ed;
          ed.setRangeText("  ", s, f, "end");
          ed.dispatchEvent(new Event("input"));
        }
      });
      $(".pg-reset", pg).addEventListener("click", () => { ed.value = ed.dataset.original; rodar(); });
      rodar();
    });
  }
  window.addEventListener("message", (e) => {
    if (!e.data || typeof e.data.pg !== "number") return;
    const pg = $(`.playground[data-id="${e.data.pg}"]`);
    if (!pg) return;
    const cons = $(".pg-console", pg);
    cons.hidden = false;
    const linha = document.createElement("div");
    linha.className = e.data.t;
    linha.textContent = e.data.a.join(" ");
    cons.append(linha);
    cons.scrollTop = cons.scrollHeight;
  });

  function ligarQuiz(m) {
    const respostas = [];
    $$(".quiz-q", principal).forEach((card) => {
      const k = +card.dataset.q, q = m.quiz[k];
      $$(".opcao", card).forEach((b) => b.addEventListener("click", () => {
        const j = +b.dataset.j;
        respostas[k] = j === q.c;
        $$(".opcao", card).forEach((x) => { x.disabled = true; if (+x.dataset.j === q.c) x.classList.add("certa"); });
        if (j !== q.c) b.classList.add("errada");
        $(".explicacao", card).hidden = !q.e;
        if (respostas.filter((r) => r !== undefined).length === m.quiz.length) {
          const nota = Math.round((respostas.filter(Boolean).length / m.quiz.length) * 100);
          prog.quiz[m.id] = Math.max(nota, prog.quiz[m.id] ?? 0);
          salvar(); atualizarTopo(); desenharLateral({ m: m.id, tipo: "quiz" });
          $("#quiz-resultado").innerHTML = `<div class="cartao resultado"><div class="big">${nota >= 80 ? "🏆" : nota >= 50 ? "👍" : "📚"} ${nota}%</div>
            <p>${nota >= 80 ? "Mandou bem! Você dominou o módulo." : nota >= 50 ? "Bom! Revise as aulas das questões que errou." : "Vale revisar as aulas antes de seguir."}</p>
            <button class="btn" id="refazer">↻ Refazer quiz</button></div>`;
          $("#refazer").addEventListener("click", rota);
          $("#quiz-resultado").scrollIntoView({ behavior: "smooth" });
        }
      }));
    });
  }

  // ---------- roteador ----------
  function rota() {
    const partes = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    document.body.classList.remove("menu-aberto");
    let html, atual = null, m = null;
    if (partes[0] === "m" && (m = modulo(partes[1])) && temConteudo(m)) {
      if (partes[2] === "a" && m.aulas[+partes[3] - 1]) { atual = { m: m.id, tipo: "aula", i: +partes[3] - 1 }; html = paginaAula(m, atual.i); }
      else if (partes[2] === "quiz" && m.quiz?.length) { atual = { m: m.id, tipo: "quiz" }; html = paginaQuiz(m); }
      else if (partes[2] === "projeto" && m.projeto) { atual = { m: m.id, tipo: "projeto" }; html = paginaProjeto(m); }
      else { atual = { m: m.id, tipo: "modulo" }; html = paginaModulo(m); }
    } else {
      if (location.hash && location.hash !== "#/" && !location.hash.startsWith("#/")) return; // âncora comum
      html = paginaInicial();
    }
    document.body.classList.toggle("home", !atual);
    principal.innerHTML = html;
    if (atual) {
      prog.ultima = location.hash; salvar();
      const titulo = atual.tipo === "aula" ? m.aulas[atual.i].titulo : atual.tipo === "quiz" ? "Quiz" : atual.tipo === "projeto" ? m.projeto.titulo : m.titulo;
      document.title = `${titulo} · Curso React`;
    } else document.title = "Curso React — do zero ao avançado";
    desenharLateral(atual);
    atualizarTopo();
    ligarCodigo();
    ligarPlaygrounds();
    if (atual?.tipo === "quiz") ligarQuiz(m);
    window.scrollTo(0, 0);
  }

  // ---------- eventos globais ----------
  principal.addEventListener("click", (e) => {
    const rolar = e.target.closest("[data-rolar]");
    if (rolar) { e.preventDefault(); document.getElementById(rolar.dataset.rolar)?.scrollIntoView({ behavior: "smooth" }); return; }
    const b = e.target.closest("[data-acao]");
    if (!b) return;
    const [, , mid, , n] = location.hash.split("/");
    const m = modulo(mid);
    if (b.dataset.acao === "concluir") {
      const a = m.aulas[+n - 1];
      if (!prog.aulas[chaveAula(m, a)]) { prog.aulas[chaveAula(m, a)] = true; salvar(); toast("✓ Aula concluída!"); }
      location.hash = b.dataset.prox;
    } else if (b.dataset.acao === "desmarcar") {
      delete prog.aulas[chaveAula(m, m.aulas[+n - 1])]; salvar(); rota();
    } else if (b.dataset.acao === "projeto") {
      prog.projetos[m.id] = !prog.projetos[m.id]; salvar();
      if (prog.projetos[m.id]) toast("🎉 Projeto concluído! Parabéns!");
      rota();
    }
  });
  principal.addEventListener("change", (e) => {
    if (!e.target.matches("[data-req]")) return;
    const mid = location.hash.split("/")[2];
    (prog.req[mid] ||= [])[+e.target.dataset.req] = e.target.checked;
    salvar();
  });
  $("#btn-tema").addEventListener("click", () => {
    const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    localStorage.setItem("cr-tema", novo);
    $("#btn-tema").textContent = novo === "escuro" ? "🌙" : "☀️";
  });
  $("#btn-tema").textContent = document.documentElement.dataset.tema === "escuro" ? "🌙" : "☀️";
  $("#btn-menu").addEventListener("click", () => document.body.classList.toggle("menu-aberto"));
  $("#fundo-menu").addEventListener("click", () => document.body.classList.remove("menu-aberto"));
  window.addEventListener("hashchange", rota);
  rota();
})();
