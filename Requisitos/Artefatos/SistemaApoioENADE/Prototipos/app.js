/* ENADE — protótipo acadêmico. Dados e autenticação de avaliação ficam no navegador. */
(() => {
  "use strict";
  const C = window.EnadeCore,
    seed = window.EnadeSeed;
  const key = "enade.grupo2.v3",
    sessionKey = "enade.grupo2.session.v3";
  const main = document.querySelector("main");
  const paths = {
    home: "M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9",
    book: "M4 4h7a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4zM14 7a3 3 0 0 1 3-3h4v14h-3a4 4 0 0 0-4 3",
    clock:
      "M12 8v5l3 2M9 2h6M12 2v3M19 5l2 2M21 13a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
    chart: "M4 20V4M4 20h17M8 16l4-5 4 2 5-8",
    file: "M14 3H5v18h14V8zM14 3v6h5M8 13h8M8 17h6",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    shield: "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6",
    arrow: "M5 12h14M14 7l5 5-5 5",
    external: "M14 3h7v7M21 3 10 14M11 3H3v18h18v-8",
    search: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
    chevron: "m8 10 4 4 4-4",
    check: "m5 12 4 4L19 6",
    plus: "M12 4v16M4 12h16",
    edit: "m16 3 5 5-12 12-6 1 1-6zM14 5l5 5",
    archive: "M3 4h18v5H3zM5 9v12h14V9M9 13h6",
    trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7M14 10v7",
    user: "M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-3a8 8 0 0 1 16 0v3",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    lock: "M6 10h12v11H6zM8 10V6a4 4 0 0 1 8 0v4M12 14v3",
    chat: "M3 4h18v13H8l-5 4zM7 9h10M7 13h7",
    logout: "M9 3H3v18h6M9 12h12M17 8l4 4-4 4",
    leaf: "M4 20 17 7M3 14C3 5 13 2 21 3c1 10-3 17-11 17-4 0-7-2-7-6",
    info: "M12 11v6M12 7v.1M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
    star: "m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  };
  const icon = (name) =>
    `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name] || paths.file}"/></svg>`;
  const e = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const uuid = () => crypto.randomUUID();
  const fresh = () => ({
    version: 3,
    seedVersion: seed.version,
    questions: structuredClone(seed.questions),
    materials: structuredClone(seed.materials),
    accounts: [],
    exams: [],
    attempts: [],
    messages: [],
    reports: [],
  });
  let state = fresh(),
    storageError = false,
    index = 0,
    userId = "guest",
    savingMaterial = false,
    lastRoute = "",
    storedRaw;
  function loadState() {
    const raw = localStorage.getItem(key);
    if (raw === storedRaw) return;
    if (raw) {
      const loaded = JSON.parse(raw);
      if (
        loaded.version !== 3 ||
        ![
          "questions",
          "materials",
          "accounts",
          "attempts",
          "messages",
          "reports",
        ].every((k) => Array.isArray(loaded[k])) ||
        loaded.questions.some((q) => C.validateQuestion(q).length) ||
        loaded.materials.some((m) => C.validateMaterial(m).length)
      )
        throw Error("Estrutura incompatível.");
      loaded.exams ??= [];
      state = loaded;
      if ((loaded.seedVersion ?? 3) < seed.version) {
        const knownIds = new Set(loaded.questions.map((q) => q.id));
        loaded.questions.push(
          ...structuredClone(seed.questions.filter((q) => !knownIds.has(q.id))),
        );
        for (const original of seed.materials) {
          const item = loaded.materials.find(m => m.id === original.id);
          if (item?.id === "inep-2017" || item?.id === "inep-2021") item.status = original.status;
        }
        loaded.materials = loaded.materials.filter(m => m.id !== "inep-2017" && m.id !== "inep-2021");
        loaded.seedVersion = seed.version;
        save();
      }
    } else {
      state = fresh();
      const old = JSON.parse(localStorage.getItem("enade.grupo2.v2") || "null");
      if (
        old &&
        Array.isArray(old.questions) &&
        old.questions.every((q) => !C.validateQuestion(q).length)
      ) {
        for (const q of old.questions)
          if (!state.questions.some((s) => s.id === q.id))
            state.questions.push({ ...q, version: q.version || 1 });
        state.attempts = (old.attempts || []).map((a) => ({
          ...a,
          owner: "guest",
        }));
        state.messages = (old.messages || []).map((m) => ({
          ...m,
          owner: "guest",
          author: "Visitante",
        }));
        state.reports = old.reports || [];
      }
    }
    storedRaw = localStorage.getItem(key);
    if (userId !== "guest" && !state.accounts.some((a) => a.id === userId)) {
      userId = "guest";
      saveSession();
    }
  }
  function restoreSession() {
    const session = JSON.parse(sessionStorage.getItem(sessionKey) || "null");
    if (session) {
      userId = state.accounts.some((a) => a.id === session.userId)
        ? session.userId
        : "guest";
    }
  }
  let queued = Promise.resolve();
  function withState(action) {
    const run = () => {
      try {
        loadState();
      } catch {
        storageError = true;
        toast("Não foi possível ler os dados salvos. A ação foi interrompida para preservar seus registros.");
        return;
      }
      return action();
    };
    queued = queued.then(() =>
      navigator.locks && location.protocol !== "file:"
        ? navigator.locks.request(key, run)
        : run(),
    ).catch(() => {
      toast("Não foi possível concluir a ação. Tente novamente.");
    });
    return queued;
  }
  const account = () => state.accounts.find((a) => a.id === userId);
  const isManager = () => account()?.role === "gestor";
  const ownAttempts = () =>
    state.attempts.filter((a) => userId !== "guest" && a.owner === userId);
  const active = () => ownAttempts().find((a) => a.ended === null);
  const completed = () => ownAttempts().filter((a) => a.ended !== null);
  const published = () =>
    state.questions.filter((q) => q.status === "published");
  const date = (stamp) =>
    new Date(stamp).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
  const pct = (n) =>
    n === null
      ? "—"
      : n.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%";
  const shortCourse = (course) =>
    course.includes("Análise") ? "Análise e Desenv. de Sistemas" : course;
  const link = (route, text, kind = "primary", ico = "") =>
    `<a class="${kind}" href="#${route}">${text}${ico ? icon(ico) : ""}</a>`;
  const external = (url, text, kind = "text-link") =>
    `<a class="${kind}" href="${e(url)}" target="_blank" rel="noopener noreferrer">${text}${icon("external")}</a>`;
  const materialOrigin = (m) => m.attachment ? "Anexo" : e(new URL(m.url).hostname);
  const materialAction = (m, text = "Acessar material", kind = "secondary") =>
    m.attachment
      ? `<button type="button" class="${kind}" data-download-material="${e(m.id)}">Baixar anexo ${icon("file")}</button>`
      : external(m.url, text, kind);
  function save() {
    try {
      const serialized = JSON.stringify(state);
      localStorage.setItem(key, serialized);
      storedRaw = serialized;
      return true;
    } catch {
      storageError = true;
      toast(
        "Não foi possível salvar. Tente novamente para preservar as alterações.",
      );
      return false;
    }
  }
  function saveSession() {
    try {
      sessionStorage.setItem(sessionKey, JSON.stringify({ userId }));
    } catch {
      toast("A sessão ficará ativa apenas nesta página.");
    }
  }
  function noveltyItems(route) {
    if (route === "banco" || route === "admin/questoes") return route === "banco" ? published() : state.questions;
    if (route === "materiais" || route === "admin/materiais") return route === "materiais" ? state.materials.filter(m => m.status === "published") : state.materials;
    if (route === "simulado") return state.exams.filter(canTakeExam);
    if (route === "provas") return state.exams;
  }
  function noveltyCount(route, read = false) {
    const items = noveltyItems(route);
    if (!items || !account()) return 0;
    const key = "enade.read." + userId + "." + route;
    const versions = Object.fromEntries(items.map(item => [item.id, [item.version, item.updatedAt, item.status].join("/")]));
    try {
      if (read) { localStorage.setItem(key, JSON.stringify(versions)); return 0; }
      const seen = JSON.parse(localStorage.getItem(key) || "{}");
      return items.filter(item => seen[item.id] !== versions[item.id]).length;
    } catch { return 0; }
  }
  function badge(routeName) {
        if (routeName === "duvidas")
          return isManager()
            ? managerDoubts().filter(m => !m.replies?.length && !m.seenBy?.includes(userId)).length
            : state.messages.filter(m => !m.hidden && m.owner === userId && (m.replies || []).length && !(m.seenBy || []).includes(userId)).length;
        return noveltyCount(routeName);
  }
  function refreshBadges() {
    for (const link of document.querySelectorAll("#nav a")) {
      const count = badge(link.hash.slice(1));
      const previous = link.querySelector(".nav-badge");
      if (!count) { previous?.remove(); continue; }
      const element = previous || document.createElement("strong");
      element.className = "nav-badge";
      element.textContent = String(count);
      element.setAttribute("aria-label", count + " novidade(s)");
      if (!previous) link.append(element);
    }
  }
  function toast(text) {
    const box = document.querySelector("#toast");
    box.textContent = text;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => (box.textContent = ""), 6500);
  }
  function go(route) {
    if (location.hash === "#" + route) render();
    else location.hash = route;
  }
  function head(eyebrow, title, description, action = "") {
    return `<div class="page-head"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="intro">${description}</p></div>${action || `<span class="tag">${icon("leaf")} Aprendizado contínuo</span>`}</div>`;
  }
  function empty(title, text, action = "", ico = "book") {
    return `<div class="empty"><span class="empty-icon">${icon(ico)}</span><h3>${title}</h3><p>${text}</p>${action}</div>`;
  }
  function metric(label, value, detail, ico, accent = false) {
    return `<div class="metric"><div class="metric-label">${label}<span class="metric-icon ${accent ? "accent" : ""}">${icon(ico)}</span></div><strong>${value}</strong><small>${detail}</small></div>`;
  }
  function meta(q, examTitle) {
    return `<div class="question-meta"><span class="chip">${e(examTitle || (q.origin === "autoral" ? "Questão autoral" : "ENADE " + q.year))}</span><span class="chip neutral">${e(shortCourse(q.course))}</span><span class="chip accent">${e(q.theme)}</span></div>`;
  }
  const originalNumber = q => q.number && !["ORIGEM", "AUTORAL"].includes(q.number) ? q.number : "";
  const questionLabel = q => originalNumber(q) ? "Questão " + originalNumber(q) : "Questão";
  function adaptation(q) {
    return q.adapted
      ? `<div class="question-description">${icon("info")} Adaptação textual de questão real. Número e gabarito preservados. ${external(q.source, "Consultar o original")}</div>`
      : "";
  }
  function questionInfo(q) {
    const authored = q.origin === "autoral";
    return `<aside class="info-stack"><section class="info-card"><p class="overline">SOBRE A QUESTÃO</p><dl class="info-list"><div><dt>Origem</dt><dd>${authored ? "Criada pelo Gestor Acadêmico" : "ENADE " + e(q.year)}</dd></div><div><dt>Tema</dt><dd>${e(q.theme)}</dd></div>${!authored ? `<div><dt>Área</dt><dd>${e(q.course)}</dd></div>${originalNumber(q) ? `<div><dt>Questão original</dt><dd>${e(originalNumber(q))}</dd></div>` : ""}` : ""}<div><dt>Versão</dt><dd>${q.version || 1}</dd></div></dl>${!authored && C.https(q.source) ? external(q.source, "Abrir prova de origem") : ""}${!authored && C.https(q.answerSource) ? external(q.answerSource, "Abrir gabarito de origem") : ""}</section><section class="info-card"><h3>Pratique. Revise. Compreenda.</h3><p class="info-note">A correção aparece depois da resposta ou do encerramento do simulado. Aproveite o comentário para revisar o raciocínio.</p></section></aside>`;
  }
  function dialog(title, text, confirmLabel, callback, danger = false) {
    const d = document.querySelector("#dialog");
    document.querySelector("#dialog-body").innerHTML =
      `<div class="dialog-symbol">${icon(danger ? "archive" : "info")}</div><h2 id="dialog-title">${title}</h2><p>${text}</p><div class="actions"><button class="secondary" id="dialog-cancel">Cancelar</button><button class="${danger ? "danger" : "primary"}" id="dialog-ok">${confirmLabel}</button></div>`;
    const oldFocus = document.activeElement;
    document.querySelector("#dialog-cancel").onclick = () => {
      d.close();
      oldFocus?.focus();
    };
    document.querySelector("#dialog-ok").onclick = async (event) => {
      event.currentTarget.disabled = true;
      await withState(callback);
      if (d.open) d.close();
    };
    d.showModal();
  }
  function expire() {
    const a = active();
    if (a && a.deadline !== null && Date.now() >= a.deadline) {
      C.finish(a);
      save();
      return a;
    }
    return null;
  }
  function history(limit = Infinity) {
    return completed()
      .slice()
      .sort((a, b) => b.ended - a.ended)
      .slice(0, limit)
      .map((a) => {
        const s = C.score(a);
        return `<div class="history-row"><span class="history-icon">${icon(a.kind === "simulado" ? "clock" : "book")}</span><div class="history-info"><strong>${a.kind === "simulado" ? "Simulado cronometrado" : "Prática individual"}</strong><small>${date(a.ended)} · ${s.total} questão(ões)</small></div><a class="history-result text-link" href="#resultado/${a.id}">${pct(s.percent)}<small>Revisar ${icon("arrow")}</small></a></div>`;
      })
      .join("");
  }
  function home() {
    const data = C.aggregate(ownAttempts()),
      name = account()?.name.split(" ")[0];
    return (
      head(
        "SEU ESPAÇO DE APRENDIZADO",
        name
          ? (account()?.lastLoginAt
            ? `Bem-vindo de volta, ${e(name)}!`
            : `Bem-vindo ao seu espaço, ${e(name)}!`)
          : "Um bom caminho começa aqui.",
        "Pratique com propósito, compreenda as respostas e construa sua preparação para o ENADE.",
      ) +
      `<section class="hero"><div class="hero-copy"><p class="eyebrow">CONHECIMENTO QUE SE CONSTRÓI</p><h2>Seu próximo acerto<br>começa <em>aqui.</em></h2><p>Questões com origem identificada, prática no seu ritmo e um novo olhar sobre o que você aprende.</p><div class="actions">${link("banco", "Começar a praticar", "primary accent", "arrow")}${link("simulado", "Preparar um simulado", "text-link", "clock")}</div></div><div class="hero-visual" aria-hidden="true"><div class="study-sheet"><div class="sheet-head">SEU ESPAÇO DE ESTUDO<span>ENADE</span></div><div class="sheet-line"></div><div class="sheet-line"></div><div class="sheet-line short"></div><div class="sheet-option"><span></span><i></i></div><div class="sheet-option checked"><span>✓</span><i></i></div><div class="sheet-option"><span></span><i></i></div><div class="sheet-option"><span></span><i></i></div><span class="sheet-seal">↗</span></div></div></section>
      <section class="metrics" aria-label="Resumo do espaço de estudo">${metric("Questões para praticar", published().length, "Questões de origem identificada", "book")}${metric("Temas disponíveis", new Set(published().map((q) => q.theme)).size, "Escolha seu ponto de partida", "grid")}${metric("Tentativas concluídas", data.attempts, "Seu histórico na plataforma", "check")}${metric("Seu aproveitamento", pct(data.percent), data.total ? `${data.correct} acertos em ${data.total} questões` : "Disponível após a primeira tentativa", "chart", true)}</section>
      <div class="dashboard-grid"><div><section class="card"><div class="section-head"><div><h2>Seu percurso de estudo</h2><p>Pequenos passos, novas descobertas.</p></div>${link("desempenho", "Ver histórico", "text-link", "arrow")}</div>${active() ? `<div class="notice">Há uma tentativa em andamento. Seu prazo original continua valendo.</div>${link("tentativa", "Retomar tentativa", "primary", "arrow")}` : data.attempts ? history(3) : empty("Seu percurso começa na primeira questão", "Quando você concluir uma prática ou um simulado, seus resultados e temas de revisão aparecerão aqui.", link("banco", "Explorar o banco de questões", "secondary", "arrow"), "chart")}</section><div class="quick-paths"><a href="#banco" class="path-card">${icon("book")}<span class="path-arrow">↗</span><strong>Uma questão de cada vez</strong><small>Escolha um tema e descubra o raciocínio por trás da resposta.</small></a><a href="#simulado" class="path-card">${icon("clock")}<span class="path-arrow">↗</span><strong>Seu ritmo, seu desafio</strong><small>Defina o tempo e experimente um simulado com foco.</small></a></div></div><div><section class="card"><div class="section-head"><div><h2>Fontes que você pode conferir</h2><p>Origem clara para estudar com contexto.</p></div></div>${state.materials
        .filter((m) => m.status === "published")
        .slice(0, 2)
        .map(
          (m) =>
            `<article class="source-card"><span class="library-card-icon">${icon("file")}</span><div><span class="source-badge">${materialOrigin(m)}</span><h3>${e(m.title)}</h3><p>${e(m.description.slice(0, 115))}</p>${materialAction(m, "Consultar fonte", "text-link")}</div></article>`,
        )
        .join(
          "",
        )}${link("materiais", "Ver todos os materiais", "text-link", "arrow")}</section><section class="mini-guide">${icon("leaf")}<div><strong>Compreender vale mais que decorar.</strong><p>Leia os comentários, confira a fonte e retome os temas que pedem atenção. Seu resultado é um ponto de partida.</p></div></section></div></div>`
    );
  }
  function filterFields(filters = {}) {
    const questions = published();
    return [
      ["year", "Ano", "Todos os anos"],
      ["course", "Curso", "Todos os cursos"],
      ["theme", "Tema", "Selecione um tema"],
    ].map(([key, label, placeholder]) => {
      const values = [...new Set(questions.map(q => String(q[key])))].sort();
      const selected = filters[key] || "";
      const options = values.map(value =>
        `<option value="${e(value)}" ${value === selected ? "selected" : ""}>${e(value)}</option>`
      ).join("");
      return `<label>${label}<select name="${key}" aria-label="${label}"><option value="" ${key === "theme" ? "disabled hidden" : ""} ${values.includes(selected) ? "" : "selected"}>${placeholder}</option>${options}</select></label>`;
    }).join("");
  }
  function bank() {
    const params = new URLSearchParams(location.hash.split("?")[1]);
    const filters = Object.fromEntries(["year", "course", "theme"]
      .filter(key => params.has(key))
      .map(key => [key, params.get(key)]));
    const form =
      head(
        "PRÁTICA COM PROPÓSITO",
        "Banco de questões",
        "Encontre seu próximo desafio. Todas as questões da seleção inicial remetem a provas e gabaritos oficiais.",
      ) +
      `<form id="filters" class="filter-panel"><div class="filter-grid">${filterFields(filters)}</div><div class="filter-footer"><span>Combine os filtros para direcionar sua prática.</span><div class="actions"><button type="button" id="clear-bank" class="text-link">Limpar filtros</button><button class="primary">Aplicar filtros ${icon("search")}</button></div></div></form>`;
    if (Object.keys(filters).length === 0) return form;
    const list = C.filterQuestions(state.questions, filters);
    const results = list.length
        ? list
            .map(
              (q) =>
                `<article class="question-card">${meta(q)}<h2>${e(q.title || q.theme)}</h2><p>${e(q.statement.slice(0, 230))}${q.statement.length > 230 ? "…" : ""}</p><div class="question-footer"><small>${q.adapted ? "Adaptação textual de prova real" : q.origin === "autoral" ? "Questão criada pelo Gestor Acadêmico" : "Questão com fonte identificada"}</small><div class="actions">${q.origin !== "autoral" && C.https(q.source) ? external(q.source, "Ver fonte") : ""}${link("questao/" + q.id, "Responder questão", "primary", "arrow")}</div></div></article>`,
            )
            .join("")
        : empty(
            "Nenhuma questão com esses filtros",
            "Escolha outros filtros e clique em Aplicar filtros.",
            link("banco", "Limpar filtros", "secondary"),
          );
    return form + `<div id="bank-results">${results}</div>`;
  }
  function options(q, selected) {
    return `<fieldset class="fieldset"><legend>Selecione uma alternativa</legend>${q.options.map((text, i) => `<label class="option"><input type="radio" name="alternative" value="${C.letters[i]}" ${selected === C.letters[i] ? "checked" : ""}><span class="option-letter">${C.letters[i]}</span><span>${e(text)}</span></label>`).join("")}</fieldset>`;
  }
  function practice(id) {
    const q = published().find((q) => q.id === id);
    if (!q) return missing();
    return (
      head(
        "PRÁTICA INDIVIDUAL",
        e(q.title || "Uma questão, um novo olhar."),
        "Pense no raciocínio antes de confirmar. Você poderá consultar a correção depois do envio.",
      ) +
      `<div class="two-column"><section class="card question-detail">${meta(q)}<h2>${e(questionLabel(q))}</h2><p class="question-text">${e(q.statement)}</p>${adaptation(q)}<form id="practice" data-id="${q.id}">${options(q)}<p id="form-error" class="form-error notice error" role="alert"></p><div class="form-actions">${link("banco", "Voltar ao banco", "text-link")}<button class="primary">Confirmar resposta ${icon("arrow")}</button></div></form></section>${questionInfo(q)}</div>`
    );
  }
  function canTakeExam(exam) {
    return exam.questions.length ? exam.questions.every(q => q.status === "published" && !C.validateQuestion(q).length)
      : Boolean(exam.examPdf && exam.answerPdf);
  }
  function publishedExams(manager = false) {
    const visible = manager ? state.exams : state.exams.filter(canTakeExam);
    if (!visible.length) return "";
    const newestFirst = visible.slice().reverse().sort((a, b) => (b.publishedAt || 0) - (a.publishedAt || 0));
    return `<section class="card spaced published-exams"><h2>Simulados publicados</h2>${newestFirst.map(exam =>
      `<article class="published-exam"><div class="exam-summary"><h3>${e(exam.title)}</h3><p>${exam.questions.length ? (exam.questions.length === 1 ? "1 questão" : exam.questions.length + " questões") : "Prova em PDF"} · ${exam.minutes} min</p><small>${exam.publishedAt ? "Publicado em " + date(exam.publishedAt) : "Data de publicação não registrada"}</small><div class="exam-files">${!manager && !exam.questions.length && !exam.finishedBy?.includes(userId) ? `<button class="secondary" data-finish-pdf="${e(exam.id)}">Concluir leitura da prova</button>` : ""}${["examPdf", "answerPdf"].map(key => exam[key] && (key === "examPdf" || manager || exam.finishedBy?.includes(userId) || completed().some(a => a.examId === exam.id)) ? `<button type="button" class="secondary" data-exam-file="${e(exam.id)}" data-part="${key}">${key === "examPdf" ? "Baixar prova" : "Consultar gabarito"}</button>` : "").join("")}</div></div>
      ${manager ? `<span class="exam-controls"><button type="button" class="secondary" data-edit-exam="${e(exam.id)}">Editar</button><button type="button" class="danger" data-delete-exam="${e(exam.id)}">Excluir</button></span>` : !exam.questions.length ? "" : `<button class="secondary" data-exam="${e(exam.id)}">Iniciar simulado</button>`}</article>`
    ).join("")}</section>`;
  }
  function manualFields(number) {
    return `<fieldset class="fieldset"><legend>Questão ${number}</legend><label>Título da questão<input name="questionTitle" maxlength="150" required></label><label>Tema<input name="theme" maxlength="120" required></label><label>Enunciado<textarea required name="statement" maxlength="20000"></textarea></label>${C.letters.map(l => `<label>Alternativa ${l}<input name="option" maxlength="5000" required></label>`).join("")}<label>Gabarito<select name="correct" required><option value="">Selecione</option>${C.letters.map(l => `<option>${l}</option>`).join("")}</select></label><label>Observações sobre o gabarito<textarea name="comment" required maxlength="10000"></textarea></label></fieldset>`;
  }
  function examEditor() {
    if (location.hash === "#provas/novo") return head("GESTÃO DE SIMULADOS", "Novo simulado", "Defina a duração e a quantidade de questões para começar.") +
      `<form id="manual-setup" class="card form-grid">
        <label>Quantidade de questões<input required type="number" name="quantity" min="1" max="200"></label>
        <label>Duração em minutos<input required type="number" name="minutes" min="1" max="240"></label>
        <div class="form-actions full">${link("provas","Cancelar","secondary")}<button class="primary">Continuar</button></div></form>`;
    const questions = published();
    return head("GESTOR ACADÊMICO", "Gestão de simulados", "Selecione as questões do banco e defina o tempo de realização.") +
      `<form id="publish-exam" class="card form-grid"><label>Título do simulado<input name="title" required maxlength="150"></label>
      <label>Duração em minutos<input name="minutes" type="number" min="1" max="240" required value="30"></label><label>Anexar PDF do simulado<input name="examPdf" type="file" accept="application/pdf"></label><label>Anexar PDF do gabarito<input name="answerPdf" type="file" accept="application/pdf"></label>
      <fieldset class="fieldset full"><legend>Questões do banco</legend>${questions.map(q =>
        `<label class="check-label"><input type="checkbox" name="question" value="${e(q.id)}"><span>${e(q.title || q.theme)} · ${q.origin === "autoral" ? "Autoral" : q.year}${originalNumber(q) ? " · " + e(questionLabel(q)) : ""}</span></label>`
      ).join("")}</fieldset><p id="form-error" class="form-error full" role="alert"></p><div class="form-actions full"><button type="button" class="secondary" data-new-exam id="new-exam-button">Criar novo simulado ${icon("plus")}</button><button class="primary">Publicar simulado</button></div></form>`
      + publishedExams(true);
  }
  function setup() {
    if (active())
      return (
        head(
          "SIMULADOS",
          "Seu desafio está em andamento.",
          "Retome a tentativa atual antes de começar outra.",
        ) +
        `<section class="card">${link("tentativa", "Retomar tentativa", "primary", "arrow")}</section>`
      );
    return (
      head(
        "FOCO NO SEU TEMPO",
        "Prepare seu próximo desafio.",
        "Escolha o conteúdo e defina um ritmo. O prazo não reinicia ao sair ou atualizar a página.",
      ) +
      publishedExams() + `<section class="card reduced"><form id="setup"><div class="form-section"><div class="form-section-title"><span class="step-badge">1</span> O que você quer praticar?</div><div class="filter-grid">${filterFields()}</div><div class="filter-footer"><span id="setup-filter-status" role="status"></span><div class="actions"><button type="button" class="text-link" id="clear-setup">Limpar filtros</button><button type="button" class="primary" id="apply-setup">Aplicar filtros ${icon("search")}</button></div></div></div><div class="form-section"><div class="form-section-title"><span class="step-badge">2</span> Como será seu desafio?</div><div class="form-grid"><label>Quantidade de questões<input name="quantity" type="number" min="1" max="${published().length}" step="1" value="${Math.min(5, published().length)}" required><span class="form-help" id="quantity-help">Até ${published().length} questões disponíveis.</span></label><label>Duração em minutos<input name="minutes" type="number" min="1" max="240" step="1" value="30" required><span class="duration-options"><button type="button" data-minutes="15">15 min</button><button type="button" data-minutes="30">30 min</button><button type="button" data-minutes="60">60 min</button></span></label></div></div><div class="notice">${icon("clock")} Depois de iniciar, o tempo continua contando. Questões sem resposta são consideradas omissões, e a correção é liberada ao encerrar.</div><p class="form-error notice error" id="form-error" role="alert"></p><div class="form-actions"><span class="form-help">O desafio usa somente as questões dos filtros escolhidos.</span><button class="primary" id="start-exam">Iniciar simulado ${icon("arrow")}</button></div></form></section>`
    );
  }
  function updateSetup() {
    const form = document.querySelector("#setup");
    if (!form) return;
    const filters = Object.fromEntries(new FormData(form));
    const qs = C.filterQuestions(state.questions, filters);
    form.dataset.pendingFilters = "false";
    form.querySelector("#setup-filter-status").textContent = "";
    const quantity = form.elements.quantity;
    quantity.max = String(qs.length);
    if (Number(quantity.value) > qs.length)
      quantity.value = String(Math.max(1, qs.length));
    document.querySelector("#quantity-help").textContent =
      `Até ${qs.length} questões disponíveis.`;
    document.querySelector("#start-exam").disabled = qs.length === 0;
  }
  function running() {
    const a = active();
    if (!a)
      return (
        head(
          "SIMULADOS",
          "Tudo pronto para um novo começo.",
          "Nenhuma tentativa está em andamento.",
        ) + link("simulado", "Preparar simulado", "primary", "arrow")
      );
    index = Math.max(0, Math.min(index, a.questions.length - 1));
    const q = a.questions[index],
      answered = Object.keys(a.answers).length;
    return (
      head(
        "SIMULADO EM ANDAMENTO",
        "Agora é o seu momento.",
        "As respostas são salvas ao selecionar. Você pode revisar as alternativas até encerrar.",
      ) +
      `<div class="two-column"><section class="card"><div class="exam-header"><div><p class="overline">QUESTÃO ${index + 1} DE ${a.questions.length}</p><h2 class="no-margin">${e(q.title || q.theme)}</h2></div><span class="timer" id="timer" aria-label="Tempo restante"></span></div><div class="exam-progress" aria-hidden="true"><span id="exam-bar" style="width:${(answered / a.questions.length) * 100}%"></span></div>${meta(q)}<p class="question-text">${e(q.statement)}</p>${q.adapted ? '<p class="question-description">Adaptação textual de questão real. Referências disponíveis na correção.</p>' : ""}<form id="running" data-id="${q.id}">${options(q, a.answers[q.id])}</form><div class="form-actions exam-actions"><button class="secondary" data-step="${index - 1}" ${index === 0 ? "disabled" : ""}>Anterior</button><button class="danger" id="finish">Encerrar simulado ${icon("check")}</button><button class="primary" data-step="${index + 1}" ${index === a.questions.length - 1 ? "disabled" : ""}>Próxima questão ${icon("arrow")}</button></div></section><aside class="info-stack"><section class="info-card"><p class="overline">SEU ANDAMENTO</p><h3 id="answered-count">${answered} de ${a.questions.length} respondida(s)</h3><div class="progress-nav" aria-label="Navegar entre questões">${a.questions.map((q, i) => `<button data-step="${i}" class="${a.answers[q.id] ? "answered " : ""}${i === index ? "current" : ""}" ${i === index ? 'aria-current="step"' : ""} aria-label="Questão ${i + 1}${a.answers[q.id] ? ", respondida" : ""}">${i + 1}</button>`).join("")}</div><div class="progress-legend"><span><i class="legend-box"></i>Respondida</span><span><i class="legend-box active"></i>Atual</span></div><p class="data-note">Após a confirmação, as respostas não poderão ser alteradas.</p></section><section class="info-card"><h3>Concentre-se no raciocínio.</h3><p class="info-note">Use os números para voltar às questões que quiser revisar. O prazo continua valendo se você sair desta tela.</p></section></aside></div>`
    );
  }
  function result(id) {
    const a = completed().find((a) => a.id === id);
    if (!a) return missing();
    const s = C.score(a),
      arc = 339.3;
    return (
      head(
        "CORREÇÃO E APRENDIZADO",
        "Cada resposta abre um caminho.",
        `Tentativa concluída em ${date(a.ended)} · Encerramento ${a.reason === "prazo" ? "por prazo" : "manual"}.`,
        link("simulado", "Praticar novamente", "secondary", "arrow"),
      ) +
      `<section class="result-hero"><div class="score-ring" aria-label="${pct(s.percent)} de acertos"><svg viewBox="0 0 125 125" aria-hidden="true"><circle cx="62.5" cy="62.5" r="54" fill="none" stroke="#E4F2FE" stroke-width="8"/><circle cx="62.5" cy="62.5" r="54" fill="none" stroke="#004AF7" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(arc * s.percent) / 100} ${arc}"/></svg><div><strong>${pct(s.percent)}</strong><small>APROVEITAMENTO</small></div></div><div class="result-summary"><h2>Revisar também é avançar.</h2><p>Observe as alternativas e leia os comentários. O percentual é um indicador de estudo, não a nota oficial do ENADE.</p><div class="score-breakdown"><div><strong>${s.correct}</strong><small>Acertos</small></div><div><strong>${s.wrong}</strong><small>Erros</small></div><div><strong>${s.blank}</strong><small>Omissões</small></div><div><strong>${s.total}</strong><small>Questões</small></div></div></div></section><div class="section-head"><h2>Confira o raciocínio de cada questão</h2>${link("desempenho", "Ver desempenho", "text-link", "chart")}</div>` +
      a.questions
        .map((q, i) => {
          const selected = a.answers[q.id],
            ok = selected === q.correct;
          const observation = q.comment?.trim() || "Nenhum comentário registrado para esta questão.";
          const official = q.origin !== "autoral" && C.https(q.source) && C.https(q.answerSource);
          const sources = official ? external(q.source, "Prova original") + external(q.answerSource, "Gabarito oficial") : "";
          return `<details class="card review-card" ${i === 0 ? "open" : ""}><summary><span><i class="review-status ${ok ? "" : "wrong"}">${ok ? "✓" : selected ? "×" : "–"}</i><strong>${i + 1}. ${e(q.title || q.theme)}</strong></span><span class="muted">${ok ? "Acerto" : selected ? "Revisar" : "Não respondida"} ${icon("chevron")}</span></summary><div class="review-inner">${meta(q)}<p class="question-text">${e(q.statement)}</p>${q.options.map((t, j) => `<div class="option ${q.correct === C.letters[j] ? "correct" : selected === C.letters[j] ? "wrong" : ""}"><span class="option-letter">${C.letters[j]}</span><span>${e(t)}${q.correct === C.letters[j] ? '<strong class="option-annotation">Gabarito</strong>' : ""}${selected === C.letters[j] ? '<strong class="option-annotation">Sua resposta</strong>' : ""}</span></div>`).join("")}<section class="review-comment"><h3>${official ? "Comentário para sua revisão" : "Observações sobre o gabarito"}</h3><p class="question-text">${e(observation)}</p>${official && q.commentAttribution ? `<small>${e(q.commentAttribution)}</small>` : ""}</section>${official ? adaptation(q) : ""}<div class="actions">${sources}${link("discussao/" + q.id + "?tentativa=" + encodeURIComponent(a.id), "Discutir a questão", "text-link", "chat")}</div></div></details>`;
        })
        .join("")
    );
  }
  function performance() {
    const attempts = completed();
    const heading = `<div class="page-head"><h1>Meu desempenho</h1></div>`;
    if (!attempts.length) {
      return heading + empty("Ainda não há estatísticas",
        "Os resultados aparecem após uma resposta no banco de questões ou a conclusão de um simulado.", "", "chart");
    }
    const s = C.aggregate(attempts);
    const sections = [["pratica", "Banco de questões"], ["simulado", "Simulados"]]
      .map(([kind, title]) => {
        const records = attempts.filter(a => a.kind === kind);
        if (!records.length) return "";
        const stats = C.aggregate(records);
        const rows = [
          ...(kind === "simulado" ? [["Simulados concluídos", stats.attempts]] : []),
          [kind === "simulado" ? "Questões avaliadas" : "Questões respondidas", stats.total],
          ["Acertos", stats.correct], ["Erros", stats.wrong],
          ...(kind === "simulado" ? [["Em branco", stats.blank]] : []),
          ["Aproveitamento", pct(stats.percent)],
        ];
        return `<section class="card"><h2>${title}</h2>${rows.map(([label, value]) =>
          `<div class="account-row"><span>${label}</span><strong>${value}</strong></div>`
        ).join("")}</section>`;
      }).join("");
    return heading + `<div class="account-grid">${sections}</div><section class="card spaced"><h2>Seu desempenho por tema</h2>${Object.entries(
            s.themes,
          )
            .map(
              ([t, v]) =>
                `<div class="chart-row" aria-hidden="true"><span>${e(t)}</span><div class="bar"><span style="width:${(v.correct / v.total) * 100}%"></span></div><strong>${pct(Math.round((v.correct * 1000) / v.total) / 10)}</strong></div>`,
            )
            .join(
              "",
            )}<div class="table-wrap"><table><caption>Indicadores por tema, com denominador explícito</caption><thead><tr><th>TEMA</th><th>ACERTOS</th><th>ERROS</th><th>EM BRANCO</th><th>QUESTÕES</th><th>APROVEITAMENTO</th></tr></thead><tbody>${Object.entries(
            s.themes,
          )
            .map(
              ([t, v]) =>
                `<tr><td>${e(t)}</td><td>${v.correct}</td><td>${v.wrong}</td><td>${v.blank}</td><td>${v.total}</td><td>${pct(Math.round((v.correct * 1000) / v.total) / 10)}</td></tr>`,
            )
            .join(
              "",
            )}</tbody></table></div></section>`;
  }
  function materials() {
    const theme = new URLSearchParams(location.hash.split("?")[1]).get("theme") || "";
    return head("BIBLIOTECA DE ESTUDO", "Materiais de estudo",
      "Digite um tema ou escolha uma sugestão para consultar os materiais publicados.") +
      `<form id="material-filters" class="filter-panel">
        <label for="material-theme">Tema</label>
        <input id="material-theme" name="theme" list="material-themes" value="${e(theme)}" placeholder="Digite ou escolha um tema" autocomplete="off" required>
        <datalist id="material-themes"></datalist>
        <div class="actions spaced"><button class="primary">Aplicar filtro ${icon("search")}</button>
        <button type="button" class="text-link" id="clear-material-theme">Limpar filtro</button></div>
      </form><div id="material-results" aria-live="polite"></div>`;
  }
  function refreshMaterials() {
    const input = document.querySelector("#material-theme");
    if (!input) return;
    const publishedMaterials = state.materials.filter(m => m.status === "published");
    const suggestedThemes = ["Referências oficiais", "Requisitos de software", "Modelagem UML", "Gestão de conteúdos", "Banco de questões", "Simulados"];
    const themes = [...new Set([...suggestedThemes, ...publishedMaterials.map(m => m.theme)])].sort((a, b) => a.localeCompare(b, "pt-BR"));
    document.querySelector("#material-themes").innerHTML = themes.map(t => `<option value="${e(t)}"></option>`).join("");
    const results = document.querySelector("#material-results");
    const applied = new URLSearchParams(location.hash.split("?")[1]).get("theme")?.trim();
    if (!applied || input.value.trim() !== applied) {
      results.replaceChildren();
      return;
    }
    const normalize = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR").trim();
    const query = normalize(applied);
    const exact = themes.some(t => normalize(t) === query);
    const matches = publishedMaterials.filter(m => exact ? normalize(m.theme) === query : normalize(m.theme).includes(query));
    results.innerHTML = matches.length ? `<div class="library-grid">${matches.map(m =>
      `<article class="card library-card"><div class="question-meta"><span class="chip">${e(m.theme)}</span><span class="chip neutral">${materialOrigin(m)}</span></div>
      <h2>${e(m.title)}</h2><p>${e(m.description)}</p>
      ${m.attachment ? `<p class="material-filename">${e(m.attachment.name)}</p>` : ""}
      <div class="actions">${materialAction(m)}</div></article>`
    ).join("")}</div>` : empty("Nenhum material encontrado", "Tente outro tema ou escolha uma das sugestões disponíveis.", "", "file");
  }
  function academicData() {
    const students = new Set(state.accounts.filter(a => a.role !== "gestor").map(a => a.id));
    const attempts = state.attempts.filter(a => students.has(a.owner) && a.ended != null);
    const participants = new Set(attempts.map(a => a.owner)).size;
    const summary = C.aggregate(attempts);
    const themes = Object.entries(summary.themes).sort(([first, a], [second, b]) =>
      a.correct / a.total - b.correct / b.total || b.total - a.total || first.localeCompare(second, "pt-BR"));
    return { attempts, participants, summary, themes };
  }
  function exportAcademicPanel() {
    if (!isManager()) return;
    const url = URL.createObjectURL(academicWorkbook(academicData(), date(Date.now())));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "painel-academico-" + new Date().toISOString().slice(0, 10) + ".xlsx";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function managerPanel() {
    const { attempts, participants, summary, themes } = academicData();
    const rows = themes.map(([theme, { correct, total }]) => {
      const percent = correct * 100 / total;
      return `<li><div><strong>${e(theme)}</strong><span>${correct} de ${total} · ${pct(percent)}</span></div><div class="bar" aria-hidden="true"><span style="width:${percent}%"></span></div></li>`;
    }).join("");
    const greeting = account()?.lastLoginAt ? `Bem-vindo de volta, ${e(account().name)}!` : `Bem-vindo ao painel, ${e(account().name)}!`;
    return `<div class="page-head"><div><h1>Painel acadêmico</h1><p>${greeting}</p></div><button type="button" id="export-academic-panel" class="secondary">Exportar Excel ${icon("file")}</button></div>
      <div class="metrics academic-metrics">${metric("Alunos participantes", participants, "", "user")}
      ${metric("Atividades concluídas", attempts.length, "", "clock")}
      ${metric("Aproveitamento geral", summary.total ? pct(summary.percent) : "—", "Acertos sobre questões avaliadas", "chart", true)}</div>
      <section class="card"><h2>Aproveitamento por tema</h2>${rows
        ? `<ul class="manager-themes">${rows}</ul>`
        : "<p>Aguardando a primeira atividade concluída.</p>"}</section>`;
  }
  function courseField() {
    return `<div id="student-course-field"><label for="student-course">Curso<input type="text" id="student-course" name="course" autocomplete="off" maxlength="150" placeholder="Digite o nome do seu curso" required></label></div>`;
  }
  function auth(signup = false, profile) {
    const role = profile === "aluno" ? "estudante" : profile === "gestor" ? "gestor" : null;
    const choosingProfile = signup && !role;
    const roleLabel = role === "estudante" ? "Aluno" : "Gestor Acadêmico";
    const title = choosingProfile ? "Qual é o seu perfil?" : signup ? `Crie sua conta de ${roleLabel}.` : "Entre para continuar.";
    const intro = choosingProfile ? "Escolha seu perfil para abrir o formulário de cadastro."
      : signup ? "Preencha seus dados para começar a usar seu espaço." : "Acesse a conta que você cadastrou na plataforma.";
    const content = choosingProfile ? `<nav class="profile-choice" aria-label="Escolha seu perfil">
      <a class="profile-option" href="#cadastro/aluno"><span class="profile-option-icon">${icon("book")}</span><span><strong>Sou Aluno</strong><small>Pratique questões, faça simulados e acompanhe seu desempenho.</small></span>${icon("arrow")}</a>
      <a class="profile-option" href="#cadastro/gestor"><span class="profile-option-icon">${icon("chart")}</span><span><strong>Sou Gestor Acadêmico</strong><small>Publique conteúdos, crie simulados e acompanhe os Alunos.</small></span>${icon("arrow")}</a>
      </nav>` : `<form id="auth-form" data-mode="${signup ? "signup" : "login"}">
      ${signup ? `<input type="hidden" name="role" value="${role}"><label>Seu nome<input name="name" autocomplete="name" required maxlength="80" placeholder="Como você gostaria de ser chamado?"></label>` : ""}
      ${signup && role === "estudante" ? courseField() : ""}
      <label>E-mail<input type="email" name="email" autocomplete="email" required maxlength="200" placeholder="Seu endereço de e-mail"></label>
      <div class="password-field"><label for="password">Senha<input type="password" name="password" id="password" autocomplete="${signup ? "new-password" : "current-password"}" required minlength="8" maxlength="128" placeholder="${signup ? "Pelo menos 8 caracteres" : "Sua senha"}"></label><button type="button" class="password-toggle" data-password="password" aria-controls="password">${icon("eye")}<span>Mostrar senha</span></button></div>
      ${signup ? '<div class="password-field"><label for="confirmation">Confirme sua senha<input type="password" name="confirmation" id="confirmation" autocomplete="new-password" required minlength="8" maxlength="128" placeholder="Digite a senha novamente"></label><button type="button" class="password-toggle" data-password="confirmation" aria-controls="confirmation">' + icon("eye") + '<span>Mostrar senha</span></button></div>' : ""}
      <p id="form-error" class="form-error notice error" role="alert"></p>
      <button type="submit" class="primary" id="auth-submit">${signup ? "Criar uma conta" : "Entrar no meu espaço"} ${icon("arrow")}</button></form>`;
    return `<div class="auth-layout"><section class="auth-story"><div><p class="eyebrow">APRENDER É CONSTRUIR CAMINHOS</p><h2>Seu próximo passo<br>merece <em>atenção.</em></h2><p>Um espaço para praticar, compreender suas respostas e voltar ao que realmente importa: aprender.</p><div class="auth-points"><div>${icon("book")} Questões com origem identificada</div><div>${icon("clock")} Desafios com tempo definido</div><div>${icon("chart")} Um histórico que acompanha seu ritmo</div></div></div><small class="auth-credits"><strong>Projeto Acadêmico</strong><br />Mário Gonçalves<br />Ana Gabriella<br />Samir Figueiredo<br />Maria Fabielen</small></section>
      <section class="auth-form-panel">
      ${signup && !choosingProfile ? '<a class="auth-back" href="#cadastro">← Alterar perfil</a>' : ""}
      <p class="eyebrow">${signup ? choosingProfile ? "ETAPA 1 DE 2 · ESCOLHA DO PERFIL" : "ETAPA 2 DE 2 · SEUS DADOS" : "ACESSE SEU ESPAÇO"}</p>
      <h1>${title}</h1><p class="intro">${intro}</p>${content}
      <p class="auth-bottom">${signup ? 'Já criou sua conta? <a href="#entrar">Entrar</a>' : 'Ainda não tem conta? <a href="#cadastro">Criar uma conta</a>.'}</p></section></div>`;
  }
  function passwordChangeForm() {
    return `<section class="card reduced account-password-card"><div class="section-head"><div><p class="overline">SEGURANÇA DA CONTA</p><h2>Criar uma nova senha</h2><p>Atualize a senha usada para entrar nesta conta.</p></div></div><form id="password-form" class="form-grid"><div class="password-field full"><label for="account-current-password">Senha atual<input type="password" id="account-current-password" name="currentPassword" required minlength="8" maxlength="128" autocomplete="current-password"></label><button type="button" class="password-toggle" data-password="account-current-password" aria-controls="account-current-password">${icon("eye")}<span>Mostrar senha</span></button></div><div class="password-field"><label for="account-new-password">Nova senha<input type="password" id="account-new-password" name="newPassword" required minlength="8" maxlength="128" autocomplete="new-password"></label><button type="button" class="password-toggle" data-password="account-new-password" aria-controls="account-new-password">${icon("eye")}<span>Mostrar senha</span></button></div><div class="password-field"><label for="account-password-confirmation">Confirmar nova senha<input type="password" id="account-password-confirmation" name="confirmation" required minlength="8" maxlength="128" autocomplete="new-password"></label><button type="button" class="password-toggle" data-password="account-password-confirmation" aria-controls="account-password-confirmation">${icon("eye")}<span>Mostrar senha</span></button></div><p id="form-error" class="form-error notice error full" role="alert"></p><div class="form-actions full"><button class="primary">Salvar nova senha ${icon("check")}</button></div></form></section>`;
  }
  function accountPage() {
    const a = account();
    if (isManager()) {
      return head("GESTOR ACADÊMICO", "Minha conta", "Perfil de acompanhamento acadêmico.") +
        `<section class="card reduced"><div class="account-profile"><span class="avatar large">${e(initials(a.name))}</span><div><h2>${e(a.name)}</h2><p>${e(a.email)}</p></div></div><div class="account-row"><span>Perfil</span><strong>Gestor Acadêmico</strong></div><div class="actions spaced account-actions"><button class="secondary account-action" id="logout">${icon("logout")}Sair da conta</button><button class="danger account-action" id="delete-account">${icon("trash")}Excluir conta</button></div></section>${passwordChangeForm()}`;
    }
    return (
      head(
        "CONTA E PRIVACIDADE",
        "Seu espaço, suas escolhas.",
        "Gerencie sua sessão e entenda como seus dados de estudo são usados neste protótipo.",
      ) +
      `<div><section class="card reduced"><div class="account-profile"><span class="avatar large">${a ? e(initials(a.name)) : icon("user")}</span><div><h2>${a ? e(a.name) : "Visitante"}</h2><p>${a ? e(a.email) : "Você está explorando sem uma conta."}</p></div></div><div class="account-row"><span>Perfil</span><strong>${a ? "Aluno" : "Visitante"}</strong></div><div class="account-row"><span>Curso</span><strong>${e(a?.course || "Não informado")}</strong></div><div class="actions spaced account-actions">${a ? `<button class="secondary account-action" id="logout">${icon("logout")}Sair da conta</button><button class="danger account-action" id="delete-account">${icon("trash")}Excluir conta</button>` : link("entrar", "Entrar", "primary", "arrow")}${!a ? link("cadastro", "Criar conta", "secondary") : ""}</div></section>${a ? passwordChangeForm() : ""}</div>`
    );
  }
  function initials(name) {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toLocaleUpperCase("pt-BR");
  }
  function admin(kind = "questoes") {
    const isQ = kind !== "materiais",
      items = isQ ? state.questions : state.materials;
    return (
      head(
        isQ ? "BANCO DE QUESTÕES" : "MATERIAIS DE ESTUDO",
        isQ ? "Banco de questões." : "Materiais de estudo.",
        isQ ? "Cadastre, revise e mantenha as questões do banco." : "Cadastre, revise e mantenha os materiais de estudo.",
        link(
          isQ ? "editar-questao?mode=escolher" : "editar-material",
          isQ ? "Cadastrar questão" : "Novo material",
          "primary",
          "plus",
        ),
      ) +
      `<nav class="tabs" aria-label="Tipo de conteúdo"><a class="active" href="#${isQ ? "admin/questoes" : "admin/materiais"}">${isQ ? "Questões" : "Materiais"} <small>${isQ ? state.questions.length : state.materials.length}</small></a></nav><section class="card"><div class="section-head"><div><h2>${isQ ? "Banco de questões" : "Biblioteca de materiais"}</h2><p>${isQ ? "Questões disponíveis no banco." : "Materiais de estudo publicados."}</p></div><span class="tag">Gestão acadêmica</span></div><div class="table-wrap"><table><thead><tr><th>CONTEÚDO</th><th>${isQ ? "EDIÇÃO" : "TEMA"}</th><th>SITUAÇÃO</th><th>AÇÕES</th></tr></thead><tbody>${items.map((item) => `<tr><td><strong>${e(item.title || item.theme)}</strong><small>${isQ ? `${e(shortCourse(item.course))}${originalNumber(item) ? " · " + e(questionLabel(item)) : ""} · v${item.version || 1}` : e(item.description.slice(0, 85))}</small></td><td>${isQ ? item.year : e(item.theme)}</td><td><span class="status-pill ${item.status}">${item.status === "published" ? "Publicado" : item.status === "draft" ? "Rascunho" : "Arquivado"}</span>${!isQ && item.status === "archived" && item.archivedAt ? `<small>Arquivado em ${e(date(item.archivedAt))}</small>` : ""}</td><td><div class="table-actions"><a class="icon-button" href="#${isQ ? "editar-questao" : "editar-material"}/${item.id}" aria-label="Editar ${e(item.title || item.theme)}">${icon("edit")}</a>${item.status !== "archived" ? `<button class="icon-button" data-archive="${e(item.id)}" data-kind="${isQ ? "question" : "material"}" aria-label="Arquivar ${e(item.title || item.theme)}">${icon("archive")}</button>` : ""}${isQ ? "" : `<button type="button" class="icon-button delete-material" data-delete-material="${e(item.id)}" aria-label="Excluir ${e(item.title)}" title="Excluir material">${icon("trash")}</button>`}</div></td></tr>`).join("")}</tbody></table></div></section>`
    );
  }
  function questionCreationChoice() {
    return head("CADASTRO DE QUESTÕES", "Como o Gestor Acadêmico quer começar?", "Escolha o tipo de questão antes de preencher o formulário.") +
      `<section class="choice-grid"><a class="choice-card" href="#editar-questao?mode=manual"><span class="choice-icon">${icon("edit")}</span><strong>Criar questão manualmente</strong><p>Escreva o enunciado, as alternativas, o gabarito e as observações.</p><span class="text-link">Começar cadastro ${icon("arrow")}</span></a><a class="choice-card" href="#editar-questao?mode=origem"><span class="choice-icon">${icon("book")}</span><strong>Copiar questão com identificação e origem</strong><p>Registre a edição, o curso e os links da prova e do gabarito.</p><span class="text-link">Informar origem ${icon("arrow")}</span></a></section>`;
  }
  function questionEditor(id) {
    const existing = state.questions.find((q) => q.id === id);
    if (id && !existing) return missing();
    const mode = new URLSearchParams(location.hash.split("?")[1] || "").get("mode");
    if (!id && !["manual", "origem"].includes(mode)) return questionCreationChoice();
    const q = existing || {
      title: "",
      year: "",
      course: "",
      component: "Componente específico",
      theme: "",
      number: "",
      source: "",
      answerSource: "",
      statement: "",
      options: ["", "", "", "", ""],
      correct: "A",
      comment: "",
    };
    const manual = existing ? existing.origin === "autoral" : mode === "manual";
    const originFields = manual
      ? `<label>Tema<input name="theme" required maxlength="120" value="${e(q.theme)}"></label>`
      : `<label>Ano da prova<input type="number" name="year" required min="2004" max="${new Date().getFullYear()}" value="${q.year}"></label><label>Curso<input name="course" required maxlength="150" value="${e(q.course)}"></label><label>Tema<input name="theme" required maxlength="120" value="${e(q.theme)}"></label><label class="full">URL HTTPS da prova<input type="url" name="source" required value="${e(q.source)}"></label><label class="full">URL HTTPS do gabarito<input type="url" name="answerSource" required value="${e(q.answerSource)}"></label>`;
    return (
      head(
        "CADASTRO DE QUESTÕES",
        id
          ? "Revise o conteúdo com cuidado."
          : "Uma nova oportunidade de aprender.",
        manual ? "Escreva o conteúdo da questão, defina o gabarito e confira antes de publicar." : "Registre a identificação da questão, suas fontes e confira o gabarito antes de publicar.",
      ) +
      `<section class="card reduced"><form id="question-form" data-mode="${manual ? "manual" : "origem"}" data-id="${e(id || "")}" data-revision="${q.version || 1}-${e(q.status || "")}"><div class="form-section"><div class="form-section-title"><span class="step-badge">1</span> ${manual ? "Conteúdo da questão" : "Identificação e origem"}</div><div class="form-grid"><label class="full">Título da questão<input name="title" required maxlength="150" value="${e(q.title)}"></label>${originFields}</div></div><div class="form-section"><div class="form-section-title"><span class="step-badge">2</span> Questão e alternativas</div><div class="form-grid"><label class="full">Enunciado<textarea name="statement" required maxlength="20000">${e(q.statement)}</textarea></label>${C.letters.map((l, i) => `<label class="full">Alternativa ${l}<textarea name="option${l}" required maxlength="5000">${e(q.options[i])}</textarea></label>`).join("")}<label>Gabarito<select name="correct">${C.letters.map((l) => `<option ${q.correct === l ? "selected" : ""}>${l}</option>`).join("")}</select></label><label class="full">Observações sobre o gabarito<textarea name="comment" required maxlength="10000">${e(q.comment)}</textarea></label></div></div><div class="form-section"><div class="form-section-title"><span class="step-badge">3</span> Conferência e publicação</div><label class="check-label"><input type="checkbox" name="reviewed" ${q.reviewed ? "checked" : ""}><span>Conferi os campos${manual ? "" : ", as fontes"}, o gabarito e o comentário desta versão e quero publicá-la. Sem esta confirmação, a questão ficará em rascunho.</span></label>${q.adapted ? '<p class="data-note">Esta questão é uma adaptação de prova oficial. Preserve a identificação da adaptação e as referências.</p>' : ""}<p id="form-error" class="form-error notice error" role="alert"></p><div class="form-actions">${link("admin/questoes", "Cancelar", "text-link")}<button class="primary">Salvar questão ${icon("check")}</button></div></div></form></section>`
    );
  }
  function materialEditor(id) {
    const existing = state.materials.find((m) => m.id === id);
    if (id && !existing) return missing();
    const m = existing || {
      title: "",
      theme: "",
      description: "",
      status: "published",
    };
    return (
      head(
        "MATERIAIS DE ESTUDO",
        id ? "Editar material" : "Novo material",
        "Identifique o conteúdo, anexe um arquivo e escolha quando ele aparece na biblioteca.",
      ) +
      `<section class="card reduced"><form id="material-form" data-id="${e(id || "")}" data-revision="${m.updatedAt || 0}" class="form-grid"><label class="full">Título<input name="title" required maxlength="150" value="${e(m.title)}"></label><label>Tema<input name="theme" required maxlength="120" value="${e(m.theme)}"></label><label>Situação<select name="status"><option value="published" ${m.status === "published" ? "selected" : ""}>Publicado</option><option value="archived" ${m.status === "archived" ? "selected" : ""}>Arquivado</option></select></label><label class="full">Descrição<textarea name="description" required maxlength="2000">${e(m.description)}</textarea></label>${m.attachment || m.url ? `<p class="full data-note material-filename">Origem atual: ${m.attachment ? e(m.attachment.name) : materialOrigin(m)}</p>` : ""}<label class="full attachment-field"><span>${m.attachment || m.url ? "Substituir por um arquivo" : "Anexar arquivo"}</span><span class="attachment-picker"><input type="file" name="attachment" accept="${Object.keys(C.attachmentTypes).map((ext) => "." + ext).join(",")}" aria-describedby="attachment-help" ${id ? "" : "required"}><span class="attachment-button" aria-hidden="true">Selecionar arquivo</span><span class="attachment-name" aria-hidden="true">Nenhum arquivo selecionado</span></span></label><p class="full data-note" id="attachment-help">PDF, PNG, JPG, WebP, GIF, DOCX, PPTX ou XLSX. Até 15 MB por arquivo. O anexo fica disponível somente na plataforma.</p><p id="form-error" class="form-error notice error full" role="alert"></p><div class="form-actions full">${link("admin/materiais", "Cancelar", "text-link")}<button class="primary">Salvar material ${icon("check")}</button></div></form></section>`
    );
  }
  function discussion(id) {
    const attemptId = new URLSearchParams(location.hash.split("?")[1]).get("tentativa");
    const attempt = completed().find(a => a.id === attemptId);
    const q = attempt?.questions.find(item => item.id === id) || state.questions.find(item => item.id === id);
    if (!q) return missing();
    const messages = state.messages.filter(
      (m) => m.question === id && m.owner === userId && !m.hidden,
    );
    return (
      head(
        "DISCUSSÃO DA QUESTÃO",
        e(q.title || q.theme),
        "Publique sua dúvida sobre a questão. As respostas do Gestor Acadêmico aparecem junto à mensagem.",
      ) +
      `<div class="two-column"><section class="card">${messages.length ? messages.map((m) => `<article class="discussion-message">${m.replies?.length ? '<div class="notice">Resposta do Gestor Acadêmico.</div>' : ""}<div class="message-head"><span class="avatar">${e(initials(m.author || "Visitante"))}</span><div><strong>${e(m.author || "Visitante")}</strong><br><small>${date(m.created)} · Registro</small></div></div><p class="question-text">${e(m.text)}</p>${replies(m)}</article>`).join("") : empty("Uma dúvida pode abrir um novo caminho", "Ainda não há mensagens nesta questão. Registre uma observação para sua revisão.", "", "chat")}<form id="message-form" data-attempt="${e(attempt?.id || "")}" data-id="${id}" class="spaced"><label>Sua mensagem<textarea name="text" required maxlength="2000" placeholder="Que ponto você gostaria de compreender melhor?"></textarea></label><button class="primary spaced">Publicar mensagem ${icon("chat")}</button></form></section>${questionInfo(q)}</div>`
    );
  }
  function replies(message) {
    return (message.replies || []).map(reply =>
      `<div class="review-comment"><strong>Gestor Acadêmico · ${e(reply.author)}</strong><small>${date(reply.created)}</small><p>${e(reply.text)}</p></div>`
    ).join("");
  }
  function doubtContext(message) {
    if (!message.question) return {};
    const candidates = state.attempts.filter(a => a.owner === message.owner &&
      a.ended != null && a.questions.some(q => q.id === message.question));
    const previous = candidates.filter(a => a.ended <= message.created);
    const history = previous.map(a => ({ ended: a.ended, marked: a.answers?.[message.question] ?? null }));
    const sameAnswer = new Set(history.map(item => item.marked)).size === 1;
    const attempt = message.attemptId ? candidates.find(a => a.id === message.attemptId)
      : sameAnswer ? previous[0] : undefined;
    const question = attempt?.questions.find(q => q.id === message.question)
      || state.questions.find(q => q.id === message.question) || previous[0]?.questions.find(q => q.id === message.question);
    const marked = Object.hasOwn(message, "selectedAnswer") ? message.selectedAnswer : attempt?.answers?.[message.question];
    const titles = new Set(previous.map(a => a.title).filter(Boolean));
    const examTitle = message.attemptId ? attempt?.title : titles.size === 1 ? [...titles][0] : "";
    return { question, examTitle, marked, attempt, history: !message.attemptId && !sameAnswer ? history : [] };
  }
  function managerDoubts() {
    return state.messages.filter(m => !m.hidden && !m.clearedBy?.includes(userId)).slice().reverse();
  }
  function exportDoubts() {
    const messages = managerDoubts();
    if (!messages.length) return;
    const exported = new Map(messages.map(m => [m.id, m.replies?.length || 0]));
    const rows = [["Aluno", "Data", "Dúvida", "Enunciado", ...C.letters.map(l => "Alternativa " + l), "Gabarito", "Resposta do Aluno", "Histórico de marcações", "Situação", "Gestor Acadêmico", "Data da resposta", "Resposta do Gestor Acadêmico"]];
    for (const m of messages) {
      const { question, marked, attempt, history } = doubtContext(m);
      const base = [m.author, date(m.created), m.text, question?.statement, ...C.letters.map((_, i) => question?.options[i]),
        question?.correct, marked || (attempt ? "Em branco" : question ? "Tentativa não identificada" : ""),
        history?.map(item => date(item.ended) + " — " + (item.marked || "Em branco")).join("\n")];
      if (!m.replies?.length) rows.push([...base, "Aguardando resposta"]);
      else for (const reply of m.replies) rows.push([...base, "Respondida", reply.author, date(reply.created), reply.text]);
    }
    const url = URL.createObjectURL(doubtsWorkbook(rows));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "duvidas-dos-alunos-" + new Date().toISOString().slice(0, 10) + ".xlsx";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    const manager = userId;
    dialog("Limpar dúvidas do painel?", "Confira o arquivo baixado. Ao confirmar, as dúvidas exportadas serão arquivadas no seu painel.", "Limpar painel", () => {
      if (!isManager() || userId !== manager) return;
      const previous = state.messages;
      state.messages = previous.map(m => exported.get(m.id) === (m.replies?.length || 0)
        ? { ...m, clearedBy: [...new Set([...(m.clearedBy || []), manager])] } : m);
      if (!save()) state.messages = previous;
      render();
    });
  }
  function studentQuestions() {
    const messages = managerDoubts();
    const action = `<button type="button" id="export-doubts" class="secondary" ${messages.length ? "" : "disabled"}>Limpar e gerar relatório</button>`;
    return head("GESTOR ACADÊMICO", "Dúvidas dos alunos", "Consulte as perguntas e responda aos alunos.", action) +
      (messages.length ? messages.map(m => {
        const { question, examTitle, marked, attempt, history } = doubtContext(m);
        const context = question ? `${meta(question, examTitle)}<p class="question-text">${e(question.statement)}</p>${marked ? "" : `<p>${attempt ? "Questão deixada em branco." : history?.length ? "Marcações em tentativas anteriores (dúvida sem vínculo exato)." : "Resposta da tentativa indisponível."}</p>`}<div class="options">${question.options.map((option, index) => { const letter = C.letters[index]; return `<div class="option ${question.correct === letter ? "correct" : marked === letter ? "wrong" : ""}"><span class="option-letter">${letter}</span><span>${e(option)}${(history || []).filter(item => item.marked === letter).map(item => `<strong class="option-annotation">Marcada em ${date(item.ended)}</strong>`).join("")}${question.correct === letter ? '<strong class="option-annotation">Gabarito</strong>' : ""}${marked === letter ? '<strong class="option-annotation">Aluno marcou</strong>' : ""}</span></div>`; }).join("")}</div>` : "";
        return `<section class="card spaced"><h2>${e(question?.title || question?.theme || "Dúvida geral")}</h2>
          ${context}<strong>${e(m.author)}</strong> · <small>${date(m.created)}</small><p class="question-text">${e(m.text)}</p>${replies(m)}
          <form class="reply-form" data-id="${e(m.id)}"><label>Sua resposta<textarea required name="text" maxlength="2000"></textarea></label>
          <button class="primary spaced">Enviar resposta</button></form></section>`;
      }).join("") : empty("Nenhuma dúvida publicada", "As mensagens dos alunos aparecerão aqui.", "", "chat"));
  }
  function studentDoubts() {
    const messages = state.messages.filter(m => !m.hidden && m.owner === userId).slice().reverse();
    return head("ESPAÇO DE ESTUDO", "Minhas dúvidas", "Envie uma pergunta ao Gestor Acadêmico e acompanhe as respostas.") +
      `<section class="card spaced"><h2>Enviar uma dúvida</h2><form id="student-doubt-form" class="spaced"><label>Sua dúvida<textarea name="text" required maxlength="2000" placeholder="Escreva sua dúvida para o Gestor Acadêmico"></textarea></label><button class="primary">Enviar dúvida ${icon("chat")}</button></form></section>` +
      (messages.length ? messages.map(m => {
        const { question, examTitle, marked, attempt, history } = doubtContext(m);
        const context = question ? `<div class="question-context">${meta(question, examTitle)}<p class="question-text">${e(question.statement)}</p>${marked ? "" : `<p>${attempt ? "Questão deixada em branco." : history?.length ? "Marcações em tentativas anteriores (dúvida sem vínculo exato)." : "Resposta da tentativa indisponível."}</p>`}<div class="options">${question.options.map((option, index) => { const letter = C.letters[index]; return `<div class="option ${question.correct === letter ? "correct" : marked === letter ? "wrong" : ""}"><span class="option-letter">${letter}</span><span>${e(option)}${(history || []).filter(item => item.marked === letter).map(item => `<strong class="option-annotation">Marcada em ${date(item.ended)}</strong>`).join("")}${question.correct === letter ? '<strong class="option-annotation">Gabarito</strong>' : ""}${marked === letter ? '<strong class="option-annotation">Minha resposta</strong>' : ""}</span></div>`; }).join("")}</div></div>` : "";
        return `<section class="card spaced"><div class="section-head"><div><p class="overline">DÚVIDA ENVIADA</p><h2>${e(question?.title || question?.theme || "Dúvida geral")}</h2></div>${m.replies?.length ? '<span class="status-pill published">Respondida</span>' : '<span class="status-pill draft">Aguardando resposta</span>'}</div>${context}<p class="question-text">${e(m.text)}</p>${replies(m)}</section>`;
      }).join("") : "");
  }
  function missing() {
    return (
      head(
        "NAVEGAÇÃO",
        "Não encontramos esse conteúdo.",
        "O item pode ter sido arquivado ou removido da plataforma.",
      ) + link("inicio", "Voltar ao início", "primary", "arrow")
    );
  }
  function render() {
    const route = location.hash.slice(1).split("?")[0] || "inicio",
      [name, id] = route.split("/");
    const management = ["duvidas", "provas", "gestor", "admin", "catalogo", "editar-questao", "editar-material"];
    const common = ["conta", "acesso"];
    if (!account() && !["entrar", "cadastro"].includes(name)) {
      location.replace("#entrar");
      return;
    }
    if (!isManager() && management.includes(name) && name !== "duvidas") {
      location.replace(account() ? "#inicio" : "#entrar");
      return;
    }
    if (isManager() && !management.includes(name) && !common.includes(name)) {
      location.replace("#gestor");
      return;
    }
    if (account() && ["entrar", "cadastro"].includes(name)) {
      location.replace("#inicio");
      return;
    }
    const pages = {
      inicio: home,
      banco: bank,
      questao: () => practice(id),
      provas: examEditor,
      simulado: setup,
      tentativa: running,
      resultado: () => result(id),
      desempenho: performance,
      gestor: () => managerPanel(id),
      materiais: materials,
      entrar: () => auth(false),
      cadastro: () => auth(true, id),
      conta: accountPage,
      acesso: accountPage,
      admin: () => admin(id),
      catalogo: () => admin("questoes"),
      "editar-questao": () => questionEditor(id),
      "editar-material": () => materialEditor(id),
      discussao: () => discussion(id),
      duvidas: () => isManager() ? studentQuestions() : studentDoubts(),
    };
    const labels = {
      inicio: "Visão geral",
      banco: "Banco de questões",
      questao: "Prática individual",
      provas: "Gestão de simulados",
      simulado: "Simulados",
      tentativa: "Simulado em andamento",
      resultado: "Correção comentada",
      desempenho: "Meu desempenho",
      gestor: "Painel acadêmico",
      materiais: "Materiais de estudo",
      entrar: "Entrar",
      cadastro: id === "aluno" ? "Criar conta de Aluno" : id === "gestor" ? "Criar conta de Gestor Acadêmico" : "Escolher perfil",
      conta: "Minha conta",
      acesso: "Minha conta",
      admin: id === "materiais" ? "Materiais de estudo" : "Banco de questões",
      catalogo: "Banco de questões",
      "editar-questao": id ? "Editar questão" : "Cadastrar questão",
      "editar-material": id ? "Editar material" : "Novo material",
      discussao: "Discussão",
      duvidas: isManager() ? "Dúvidas dos alunos" : "Minhas dúvidas",
    };
    document.body.classList.toggle(
      "auth-mode",
      ["entrar", "cadastro"].includes(name),
    );
    main.innerHTML =
      (storageError
        ? '<div class="notice warning">O armazenamento não pôde ser usado normalmente. Confira seus dados na tela de conta e mantenha a página aberta.</div>'
        : "") + (pages[name] || missing)();
    main.dataset.route = route;

    noveltyCount(route, true);
    if (["duvidas", "discussao"].includes(name) && account()) {
      const visible = isManager() ? managerDoubts() : state.messages.filter(m => !m.hidden && m.owner === userId && (name !== "discussao" || m.question === id));
      visible.forEach((message) => {
        const hasUpdate = isManager() ? !(message.replies || []).length : message.owner === userId && (message.replies || []).length;
        if (hasUpdate) {
          message.seenBy ??= [];
          if (!message.seenBy.includes(userId)) message.seenBy.push(userId);
        }
      });
      save();
    }
    if (name === "materiais") refreshMaterials();
    const navigation = [
      ["inicio", "Visão geral", "home"],
      ["banco", "Banco de questões", "book"],
      ["simulado", "Simulados", "clock"],
      ["desempenho", "Meu desempenho", "chart"],
      ["materiais", "Materiais de estudo", "file"],
      ["duvidas", "Dúvidas", "chat"],
      ["conta", "Minha conta", "user"],
    ];
    const adminNavigation = [
      ["gestor", "Painel acadêmico", "chart"],
      ["provas", "Gestão de simulados", "clock"],
      ["admin/questoes", "Banco de questões", "grid"],
      ["admin/materiais", "Materiais de estudo", "file"],
      ["duvidas", "Dúvidas dos alunos", "chat"],
      ["conta", "Minha conta", "user"],
    ];
    const resultAttempt = name === "resultado" ? completed().find(a => a.id === id) : null;
    const parentRoute = {
      questao: "banco", tentativa: "simulado", discussao: "duvidas",
      resultado: resultAttempt?.kind === "pratica" ? "banco" : "simulado",
      "editar-questao": "admin/questoes", "editar-material": "admin/materiais",
      catalogo: "admin/questoes", acesso: "conta",
    }[name] || (name === "provas" && id ? "provas" : "");
    const activeRoute = parentRoute || route;
    function navHtml(items) {
      return items.map(([r, t, i]) => {
        const count = badge(r), selected = activeRoute === r;
        return `<a href="#${r}" class="${selected ? "active" : ""}" ${selected ? 'aria-current="page"' : ""}>${icon(i)}<span>${t}</span>${count ? `<strong class="nav-badge" aria-label="${count} novidade(s)">${count}</strong>` : ""}</a>`;
      }).join("");
    }
    document.body.classList.toggle("manager-mode", isManager());
    document.querySelector(".brand").href = isManager() ? "#gestor" : "#inicio";
    document.querySelector("#nav").innerHTML = navHtml(isManager() ? adminNavigation : navigation);
    if (matchMedia("(max-width: 700px)").matches) {
      const nav = document.querySelector("#nav"), selected = nav.querySelector("a.active");
      if (selected) nav.scrollLeft = selected.offsetLeft - nav.offsetLeft - (nav.clientWidth - selected.offsetWidth) / 2;
    }
    document.querySelector(".sidebar-label").textContent = isManager() ? "GESTÃO ACADÊMICA" : "APRENDA NO SEU RITMO";
    const breadcrumb = document.querySelector(".breadcrumb");
    const parentLabel = [...navigation, ...adminNavigation].find(item => item[0] === parentRoute)?.[1];
    const questionMode = new URLSearchParams(location.hash.split("?")[1]).get("mode");
    const pageLabel = name === "provas" && id === "novo" ? "Novo simulado"
      : name === "editar-questao" && !id && questionMode === "manual" ? "Criar questão manualmente"
      : name === "editar-questao" && !id && questionMode === "origem" ? "Questão com identificação e origem"
      : labels[name] || "Espaço de estudo";
    breadcrumb.setAttribute("role", "navigation");
    breadcrumb.setAttribute("aria-label", "Caminho de navegação");
    const rootRoute = isManager() ? "gestor" : "inicio";
    const rootLabel = isManager() ? "Painel acadêmico" : "Visão geral";
    const rootCrumb = name === rootRoute ? "" : `<li><a id="breadcrumb-parent" href="#${rootRoute}">${icon("home")}<span>${rootLabel}</span></a></li>`;
    const sectionCrumb = parentLabel ? `<li><a href="#${parentRoute}">${parentLabel}</a></li>` : "";
    const choiceCrumb = name === "editar-questao" && !id && ["manual", "origem"].includes(questionMode) ? '<li><a href="#editar-questao?mode=escolher">Cadastrar questão</a></li>' : "";
    breadcrumb.innerHTML = `<ol class="breadcrumb-list">${rootCrumb}${sectionCrumb}${choiceCrumb}<li><strong id="breadcrumb" aria-current="page">${pageLabel}</strong></li></ol>`;
    const a = account();
    document.querySelector("#profile-action").innerHTML =
      `<a href="#${a ? "conta" : "entrar"}" class="profile"><span class="avatar">${a ? e(initials(a.name)) : icon("user")}</span><span class="profile-meta">${a ? e(a.name.split(" ")[0]) : "Entrar no meu espaço"}<small>${a ? (isManager() ? "Gestor Acadêmico" : "Aluno") : "Acessar conta"}</small></span></a>`;
    document.title = pageLabel + " · ENADE";
    if (location.hash !== lastRoute) {
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
      lastRoute = location.hash;
    }
    updateSetup();
    tick();
  }
  function formError(text) {
    const box = document.querySelector("#form-error");
    if (box) {
      box.textContent = text;
      box.scrollIntoView({ block: "nearest" });
    } else toast(text);
  }
  function base64(bytes) {
    return btoa(String.fromCharCode(...bytes));
  }
  async function derive(password, salt) {
    const source = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    const value = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: new Uint8Array(salt),
        iterations: 120000,
        hash: "SHA-256",
      },
      source,
      256,
    );
    return base64(new Uint8Array(value));
  }
  async function authSubmit(form, data) {
    const registrationRoute = location.hash;
    const signup = form.dataset.mode === "signup",
      email = String(data.get("email")).trim().toLocaleLowerCase("pt-BR"),
      password = String(data.get("password"));
    const submit =
      form.querySelector("[type=submit]") ||
      document.querySelector("#auth-submit");
    const oldHtml = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = signup ? "Criando seu espaço…" : "Conferindo acesso…";
    try {
      if (!crypto.subtle)
        throw Error(
          "O acesso requer HTTPS ou localhost. Abra o endereço publicado do protótipo.",
        );
      if (signup) {
        const name = String(data.get("name")).trim();
        if (!name) throw Error("Informe seu nome.");
        if (state.accounts.some((a) => a.email === email))
          throw Error(
            "Este e-mail já foi cadastrado na plataforma. Entre na sua conta.",
          );
        if (password.length < 8)
          throw Error("Use uma senha com pelo menos 8 caracteres.");
        if (password !== data.get("confirmation"))
          throw Error("A confirmação deve ser igual à senha.");
        const salt = Array.from(crypto.getRandomValues(new Uint8Array(16))),
          hash = await derive(password, salt);
        const role = data.get("role");
        if (!["estudante", "gestor"].includes(role))
          throw Error("Escolha o perfil da sua conta.");
        const course = role === "estudante" ? String(data.get("course") || "").trim() : "";
        if (role === "estudante" && (!course || course.length > 150)) throw Error("Informe seu curso, com até 150 caracteres.");
        const a = { id: uuid(), name, email, role, salt, hash, created: Date.now(), ...(role === "estudante" ? { course } : {}) };
        if (location.hash !== registrationRoute || !form.isConnected) return;
        dialog("Confirme seu e-mail", `E-mail de confirmação simulado para <strong>${e(email)}</strong>. Clique em OK para verificar o endereço e liberar seu cadastro.`, "OK", () => {
          if (location.hash !== registrationRoute || !form.isConnected || account()) return;
          if (state.accounts.some(item => item.email === email)) return formError("Este endereço já está cadastrado.");
          a.emailVerifiedAt = Date.now();
          state.accounts.push(a);
          if (!save()) { state.accounts.pop(); return; }
          userId = a.id;
          saveSession();
          go(isManager() ? "gestor" : "inicio");
          toast("E-mail confirmado. Cadastro liberado.");
        });
        return;
      } else {
        const a = state.accounts.find((a) => a.email === email);
        if (!a || (await derive(password, a.salt)) !== a.hash)
          throw Error(
            "E-mail ou senha não conferem com uma conta cadastrada.",
          );
        a.lastLoginAt = Date.now();
        userId = a.id;
      }
      save();
      saveSession();
      form.reset();
      go(isManager() ? "gestor" : "inicio");
      toast(
        signup
          ? "Seu espaço foi criado. Vamos começar?"
          : `Bem-vindo de volta, ${account()?.name || ""}!`,
      );
    } catch (error) {
      formError(error.message);
    } finally {
      if (submit.isConnected) {
        submit.disabled = false;
        submit.innerHTML = oldHtml;
      }
    }
  }
  async function attachmentRequest(mode, operation) {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("enade.grupo2.attachments", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("files");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    try {
      return await new Promise((resolve, reject) => {
        const transaction = db.transaction("files", mode);
        const request = operation(transaction.objectStore("files"));
        transaction.oncomplete = () => resolve(request.result);
        transaction.onabort = () => reject(transaction.error);
      });
    } finally {
      db.close();
    }
  }

  async function readAttachmentMetadata(file) {
    const type = C.attachmentType(file.name);
    if (!type || file.size === 0 || file.size > C.attachmentLimit)
      throw Error("Escolha um arquivo compatível de até 15 MB.");
    if (type.startsWith("image/")) {
      const header = String.fromCharCode(...new Uint8Array(await file.slice(0, 12).arrayBuffer()));
      const signatures = {
        "image/png": header.startsWith("\x89PNG\r\n\x1a\n"),
        "image/jpeg": header.startsWith("\xff\xd8\xff"),
        "image/webp": header.startsWith("RIFF") && header.slice(8, 12) === "WEBP",
        "image/gif": header.startsWith("GIF87a") || header.startsWith("GIF89a"),
      };
      if (!signatures[type]) throw Error("O conteúdo do arquivo não corresponde ao formato informado.");
      try {
        const image = await createImageBitmap(file);
        image.close();
      } catch {
        throw Error("O arquivo de imagem está incompleto ou não pode ser aberto.");
      }
    } else {
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (!C.validDocument(bytes, type))
        throw Error("O arquivo está incompleto ou não corresponde ao formato informado.");
    }
    return { id: uuid(), name: file.name, type, size: file.size };
  }

  async function saveMaterial(form, data) {
    if (!isManager() || savingMaterial) return;
    const prior = state.materials.find((m) => m.id === form.dataset.id);
    if (form.dataset.id && (!prior || (prior.updatedAt || 0) !== Number(form.dataset.revision))) {
      formError("O material foi alterado em outra aba. Abra-o novamente para editar.");
      return;
    }
    const file = form.elements.attachment.files[0];
    const material = {
      id: prior?.id || uuid(),
      title: String(data.get("title")).trim(),
      theme: String(data.get("theme")).trim(),
      description: String(data.get("description")).trim(),
      status: data.get("status"),
      updatedAt: Date.now(),
    };
    if (material.status === "archived") material.archivedAt = prior?.archivedAt || material.updatedAt;
    if (!file && !prior) {
      formError("Selecione um arquivo para anexar.");
      return;
    }
    const submit = form.querySelector('button[type="submit"], button:not([type])');
    savingMaterial = true;
    submit.disabled = true;
    let staged;
    try {
      if (file) material.attachment = await readAttachmentMetadata(file);
      else if (prior.attachment) material.attachment = prior.attachment;
      else material.url = prior.url;

      if (C.validateMaterial(material).length)
        throw Error("Confira o título, o tema, a descrição e o arquivo.");
      if (file) {
        await attachmentRequest("readwrite", (store) => store.put(file, material.attachment.id));
        staged = material.attachment.id;
      }
      if (!form.isConnected || !isManager()) return;

      const index = prior ? state.materials.indexOf(prior) : state.materials.length;
      state.materials[index] = material;
      if (!save()) {
        if (prior) state.materials[index] = prior;
        else state.materials.pop();
        throw Error("O material não foi salvo. Libere espaço ou tente novamente.");
      }
      staged = null;
      if (file && prior?.attachment) await removeAttachment(prior.attachment.id).catch(() => {});
      go("admin/materiais");
      toast("Material salvo na biblioteca.");
    } catch (error) {
      if (form.isConnected)
        formError(error instanceof Error && error.name === "Error"
          ? error.message
          : "Não foi possível armazenar o arquivo na plataforma.");
    } finally {
      if (staged) {
        await removeAttachment(staged).catch(() => {});
      }
      savingMaterial = false;
      submit.disabled = false;
    }
  }

  const removeAttachment = (id) =>
    attachmentRequest("readwrite", (store) => store.delete(id));

  function confirmMaterialDeletion(id) {
    if (!isManager() || savingMaterial) return;
    const material = state.materials.find((item) => item.id === id);
    if (!material) return;
    dialog(
      "Excluir material de estudo?",
      "O item sairá do catálogo e, se houver anexo, o arquivo será removido.",
      "Excluir material",
      async () => {
        if (savingMaterial || !isManager()) return;
        const current = state.materials.find((item) => item.id === id);
        if (!current || (current.updatedAt || 0) !== (material.updatedAt || 0)) {
          render();
          toast("O material mudou em outra aba. Confira a lista atual.");
          return;
        }
        savingMaterial = true;
        const index = state.materials.indexOf(current);
        try {
          if (index < 0) return;
          state.materials.splice(index, 1);
          if (!save()) {
            state.materials.splice(index, 0, current);
            return;
          }
          if (current.attachment) await removeAttachment(current.attachment.id);
        } catch {
          state.materials.splice(index, 0, current);
          save();
          render();
          toast("Não foi possível remover o arquivo. Tente excluir o material novamente.");
          return;
        } finally {
          savingMaterial = false;
        }
        render();
        main.querySelector(".delete-material, .tabs a")?.focus();
        toast("Material excluído.");
      },
      true,
    );
  }

  async function downloadMaterial(id) {
    const material = state.materials.find((m) => m.id === id && m.status === "published");
    if (!material?.attachment) return;
    return downloadAttachment(material.attachment);
  }
  async function downloadAttachment(attachment) {
    try {
      const file = await attachmentRequest("readonly", (store) => store.get(attachment.id));
      if (!(file instanceof Blob)) throw Error("Anexo indisponível.");
      const url = URL.createObjectURL(new Blob([file], { type: attachment.type }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = attachment.name;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      toast("Não foi possível abrir o anexo na plataforma.");
    }
  }
  main.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const route = location.hash;
    void withState(() => {
      if (location.hash === route) return submitForm(form, data);
    });
  });
  async function submitForm(form, data) {
    if (!form.isConnected || (!account() && form.id !== "auth-form")) return;
    if (form.id === "manual-setup" && isManager()) {
      if (!form.reportValidity()) return;
      const minutes = Number(data.get("minutes"));
      const quantity = Number(data.get("quantity"));
      if (!Number.isInteger(minutes) || minutes < 1 || minutes > 240 || !Number.isInteger(quantity) || quantity < 1 || quantity > 200) return;
      form.id = "publish-exam";
      form.innerHTML = `<p class="full">${minutes} min · ${quantity} ${quantity === 1 ? "questão" : "questões"}</p>
        <input type="hidden" name="minutes" value="${minutes}">
        <label class="full">Título do simulado<input name="title" required maxlength="150"></label>
        <div id="manual-list" class="full">${Array.from({ length: quantity }, (_, i) => manualFields(i + 1)).join("")}</div>
        <p id="form-error" role="alert"></p><div class="form-actions full">${link("provas","Cancelar","secondary")}<button class="primary">Publicar simulado</button></div>`;
      form.elements.title.focus();
      return;
    }
    if (form.id === "publish-exam") {
      if (!isManager()) return;
      if (!form.reportValidity()) return;
      const title = String(data.get("title")).trim(), minutes = Number(data.get("minutes"));
      const ids = data.getAll("question");
      const examPdf = data.get("examPdf"), answerPdf = data.get("answerPdf");
      const editing = state.exams.find(exam => exam.id === form.dataset.editingExam);
      if (form.dataset.editingExam && (!editing || String(editing.updatedAt || 0) !== form.dataset.examRevision)) return formError("O simulado foi alterado. Abra-o novamente para editar.");
      const questions = ids.map(id => editing?.questions.find(q => q.id === id) || published().find(q => q.id === id));
      if (questions.some(q => !q)) return formError("Uma questão deixou de estar publicada. Revise a seleção.");
      for (const field of form.querySelectorAll("#manual-list fieldset")) {
        const value = name => field.querySelector('[name="' + name + '"]').value.trim();
        const options = Array.from(field.querySelectorAll('[name="option"]'), input => input.value.trim());
        if (!value("questionTitle") || !value("statement") || !value("theme") || options.includes("") || new Set(options).size !== 5 || !C.letters.includes(value("correct"))) return formError("Confira o título, o tema, o enunciado, as alternativas e o gabarito.");
        if (!value("comment")) return formError("Preencha as observações sobre o gabarito de cada questão.");
        const snapshot = field.questionSnapshot;
        if (snapshot && questions.some(q => q.id === snapshot.id)) return formError("Esta questão já está no simulado. Desmarque a duplicata no banco.");
        questions.push({ ...(snapshot || { id: uuid(), number: String(questions.length + 1), course: "Questão autoral", component: "", origin: "autoral", year: new Date().getFullYear() }), title: value("questionTitle"), theme: value("theme"), statement: value("statement"), options, correct: value("correct"), reviewed: true, comment: value("comment"), status: "published" });
      }
      if (questions.some(q => C.validateQuestion(q).length)) return formError("Confira as questões antes de publicar.");
      if (!title || !Number.isInteger(minutes) || minutes < 1 || minutes > 240) return formError("Confira o título e a duração.");
      const record = { ...editing, id: editing?.id || uuid(), updatedAt: Date.now(), title, minutes, questions: structuredClone(questions) };
      if (!editing) record.publishedAt = Date.now();
      if (!questions.length && (!(examPdf?.size || record.examPdf) || !(answerPdf?.size || record.answerPdf)))
        return formError("Selecione questões ou anexe os PDFs da prova e do gabarito.");
      const added = [];
      try {
        for (const [key, file] of [["examPdf", examPdf], ["answerPdf", answerPdf]]) {
          if (!file?.size) continue;
          if (file.size > 15 * 1024 * 1024) throw Error("Cada PDF deve ter até 15 MB.");
          if (await file.slice(0, 5).text() !== "%PDF-") throw Error("Selecione um arquivo PDF válido.");
          const id = uuid();
          await attachmentRequest("readwrite", store => store.put(file, id));
          added.push(id);
          record[key] = { id, name: file.name, type: "application/pdf" };
        }
        const previous = state.exams;
        state.exams = editing ? previous.map(item => item === editing ? record : item) : [...previous, record];
        if (!save()) { state.exams = previous; throw Error("Não foi possível salvar o simulado."); }
      } catch (error) {
        for (const id of added) await attachmentRequest("readwrite", store => store.delete(id));
        return formError(error.message);
      }
      for (const key of ["examPdf", "answerPdf"]) {
        if (editing?.[key] && editing[key].id !== record[key]?.id) await removeAttachment(editing[key].id).catch(() => {});
      }
      if (location.hash === "#provas/novo") go("provas");
      render();
      toast("Simulado publicado.");
      return;
    }
    if (form.id === "auth-form") {
      await authSubmit(form, data);
      return;
    }
    if (form.id === "password-form") {
      const current = String(data.get("currentPassword") || "");
      const next = String(data.get("newPassword") || "");
      const confirmation = String(data.get("confirmation") || "");
      const a = account();
      if (!a) return;
      formError("");
      if ((await derive(current, a.salt)) !== a.hash) return formError("A senha atual não confere.");
      if (next.length < 8 || next.length > 128) return formError("Use uma senha entre 8 e 128 caracteres.");
      if (next !== confirmation) return formError("A confirmação deve ser igual à nova senha.");
      const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
      const hash = await derive(next, salt);
      const previous = { salt: a.salt, hash: a.hash };
      a.salt = salt;
      a.hash = hash;
      if (!save()) {
        Object.assign(a, previous);
        return formError("Não foi possível salvar a nova senha. Sua senha anterior foi mantida.");
      }
      form.reset();
      for (const input of form.querySelectorAll("input")) input.type = "password";
      for (const toggle of form.querySelectorAll(".password-toggle")) {
        toggle.setAttribute("aria-pressed", "false");
        toggle.querySelector("span").textContent = "Mostrar senha";
      }
      toast("Nova senha salva com sucesso.");
      return;
    }
    if (form.id === "filters") {
      go("banco?" + new URLSearchParams(data));
      return;
    }
    if (form.id === "material-filters") {
      const theme = String(data.get("theme") || "").trim();
      if (!theme) {
        form.elements.theme.value = "";
        form.elements.theme.reportValidity();
        return;
      }
      go("materiais?" + new URLSearchParams({ theme }));
      return;
    }
    if (form.id === "practice") {
      if (active()) {
        formError(
          "Conclua ou retome o simulado em andamento antes de iniciar uma prática.",
        );
        return;
      }
      if (!data.get("alternative")) {
        formError("Selecione uma alternativa para confirmar a resposta.");
        return;
      }
      const q = published().find((q) => q.id === form.dataset.id);
      if (!q) return;
      const a = C.createAttempt([q], 1, 1, "pratica", Date.now(), uuid());
      a.owner = userId;
      C.answer(a, q.id, data.get("alternative"));
      C.finish(a);
      state.attempts.push(a);
      save();
      go("resultado/" + a.id);
      return;
    }
    if (form.id === "setup") {
      if (form.dataset.pendingFilters === "true") {
        form.querySelector("#apply-setup").focus();
        return;
      }
      if (active()) {
        go("tentativa");
        return;
      }
      try {
        const filters = Object.fromEntries(data),
          qs = C.filterQuestions(state.questions, filters),
          a = C.createAttempt(
            qs,
            Number(data.get("quantity")),
            Number(data.get("minutes")),
            "simulado",
            Date.now(),
            uuid(),
          );
        a.owner = userId;
        a.filters = filters;
        state.attempts.push(a);
        index = 0;
        save();
        go("tentativa");
      } catch (error) {
        formError(error.message);
      }
      return;
    }
    if (form.id === "question-form") {
      if (!isManager()) return;
      const prior = state.questions.find((q) => q.id === form.dataset.id);
      if (form.dataset.id && (!prior || form.dataset.revision !== (prior.version || 1) + "-" + prior.status)) {
        formError("A questão foi alterada em outra aba. Abra-a novamente para editar.");
        return;
      }
      const
        reviewed = data.has("reviewed"),
        manual = prior ? prior.origin === "autoral" : form.dataset.mode === "manual";
      const fields = {
        title: String(data.get("title")).trim(),
        year: manual ? (prior?.year || new Date().getFullYear()) : Number(data.get("year")),
        course: manual ? (prior?.course || "Questão autoral") : String(data.get("course") || "").trim(),
        component: prior?.component || "",
        theme: String(data.get("theme")).trim(),
        number: prior ? originalNumber(prior) : "",
        source: manual ? "" : String(data.get("source") || "").trim(),
        answerSource: manual ? "" : String(data.get("answerSource") || "").trim(),
        statement: String(data.get("statement")).trim(),
        options: C.letters.map((l) => String(data.get("option" + l)).trim()),
        correct: data.get("correct"),
        comment: String(data.get("comment")).trim(),
        origin: manual ? "autoral" : (prior?.origin || "referenciada"),
        reviewed,
        status: reviewed ? "published" : "draft",
        reviewedAt: reviewed ? Date.now() : null,
      };
      try {
        const q = prior
          ? C.reviseQuestion(prior, fields)
          : { ...fields, id: uuid(), version: 1 };
        if (!fields.title || C.validateQuestion(q).length)
          throw Error(
            manual ? "Confira o título, o tema, o enunciado, as cinco alternativas distintas e o gabarito comentado." : "Confira os campos, as URLs HTTPS e as cinco alternativas distintas.",
          );
        if (prior) state.questions[state.questions.indexOf(prior)] = q;
        else state.questions.push(q);
        if (!save()) {
          if (prior) state.questions[state.questions.indexOf(q)] = prior;
          else state.questions.pop();
          return formError("Não foi possível salvar a questão. Tente novamente.");
        }
        go("admin/questoes");
        toast(
          reviewed
            ? "Questão salva e publicada. Tentativas anteriores permanecem intactas."
            : "Questão salva em rascunho, aguardando conferência.",
        );
      } catch (error) {
        formError(error.message);
      }
      return;
    }
    if (form.id === "material-form") {
      await saveMaterial(form, data);
      return;
    }
    if (form.classList.contains("reply-form")) {
      if (!isManager()) return;
      const message = state.messages.find(m => m.id === form.dataset.id && !m.hidden);
      if (!message) { render(); toast("Esta mensagem já não está disponível."); return; }
      const text = String(data.get("text") || "").trim();
      if (!text || text.length > 2000) { toast("Escreva uma resposta de 1 a 2000 caracteres."); return; }
      message.replies ??= [];
      message.replies.push({ owner: userId, author: account().name, created: Date.now(), text });
      message.seenBy = (message.seenBy || []).filter(id => id !== message.owner);
      if (!save()) { message.replies.pop(); return; }
      render();
      toast("Resposta publicada na discussão.");
      return;
    }
    if (form.id === "student-doubt-form") {
      if (isManager()) return;
      const text = String(data.get("text") || "").trim();
      if (!text || text.length > 2000) { toast("Escreva uma dúvida de 1 a 2000 caracteres."); return; }
      state.messages.push({ id: uuid(), question: null, owner: userId, author: account()?.name || "Aluno", text, created: Date.now(), hidden: false });
      if (!save()) { state.messages.pop(); return; }
      render();
      toast("Dúvida enviada ao Gestor Acadêmico.");
      return;
    }
    if (form.id === "message-form") {
      const text = String(data.get("text")).trim();
      if (!text || text.length > 2000) {
        toast("Escreva uma mensagem de 1 a 2000 caracteres.");
        return;
      }
      state.messages.push({
        id: uuid(),
        question: form.dataset.id,
        attemptId: form.dataset.attempt || null,
        ...(form.dataset.attempt ? { selectedAnswer: completed().find(a => a.id === form.dataset.attempt)?.answers?.[form.dataset.id] ?? null } : {}),
        owner: userId,
        author: account()?.name || "Visitante",
        text,
        created: Date.now(),
        hidden: false,
      });
      if (!save()) { state.messages.pop(); return; }
      render();
      toast("Mensagem registrada.");
      return;
    }
  }
  main.addEventListener("input", (event) => {
    if (event.target.id === "material-theme") document.querySelector("#material-results").replaceChildren();
    if (event.target.closest("#filters")) document.querySelector("#bank-results")?.remove();
  });
  main.addEventListener("change", (event) => {
    if (event.target.matches("#material-form [name=attachment]"))
      event.target.parentElement.querySelector(".attachment-name").textContent =
        event.target.files[0]?.name || "Nenhum arquivo selecionado";
    if (event.target.matches("#setup .filter-grid select")) {
      const form = event.target.form;
      form.dataset.pendingFilters = "true";
      form.querySelector("#setup-filter-status").textContent = "Aplique os filtros para usar esta seleção.";
    }
    if (
      event.target.closest("#running") &&
      event.target.name === "alternative"
    ) {
      const target = event.target;
      const questionId = target.closest("form").dataset.id;
      const selected = target.value;
      void withState(() => {
        const a = active();
        if (!a || !target.isConnected) return;
        if (
          !C.answer(
            a,
            questionId,
            selected,
          )
        ) {
          const ex = expire();
          if (ex) go("resultado/" + ex.id);
          return;
        }
        save();
        document.querySelector("#answered-count").textContent =
          `${Object.keys(a.answers).length} de ${a.questions.length} respondida(s)`;
        document.querySelector("#exam-bar").style.width =
          (Object.keys(a.answers).length / a.questions.length) * 100 + "%";
        document
          .querySelectorAll(".progress-nav [data-step]")
          .forEach((b) =>
            b.classList.toggle(
              "answered",
              !!a.answers[a.questions[Number(b.dataset.step)].id],
            ),
          );
      });
    }
  });
  main.addEventListener("click", (event) => {
    const b = event.target.closest("button");
    if (!b || b.disabled) return;
    if (b.type === "submit" && b.form) return;
    void withState(() => {
      if (b.isConnected && !b.disabled) return handleButton(b);
    });
  });
  async function handleButton(b) {
    if (!account() && !b.dataset.password) return;
    if (b.id === "export-doubts" && isManager()) return exportDoubts();
    if (b.id === "export-academic-panel" && isManager()) return exportAcademicPanel();
    if (b.hasAttribute("data-new-exam") && isManager()) return go("provas/novo");
    if (b.dataset.examFile) {
      const exam = state.exams.find(item => item.id === b.dataset.examFile);
      if (!exam || !["examPdf", "answerPdf"].includes(b.dataset.part)) return;
      if (!isManager() && (!canTakeExam(exam) || (b.dataset.part === "answerPdf" && !exam.finishedBy?.includes(userId) && !completed().some(a => a.examId === exam.id)))) return;
      const attachment = exam?.[b.dataset.part];
      if (attachment?.id) return downloadAttachment(attachment);
    }
    if (b.dataset.finishPdf && !isManager()) {
      const exam = state.exams.find(item => item.id === b.dataset.finishPdf && !item.questions.length);
      if (!exam) return;
      exam.finishedBy = [...new Set([...(exam.finishedBy || []), userId])];
      if (save()) render();
      return;
    }
    if (b.dataset.deleteExam) {
      if (!isManager()) return;
      const exam = state.exams.find(item => item.id === b.dataset.deleteExam);
      if (!exam) return;
      if (!confirm(`Excluir o simulado “${exam.title}”?`)) return;
      const previous = state.exams;
      state.exams = previous.filter(item => item.id !== exam.id);
      if (!save()) { state.exams = previous; return; }
      for (const key of ["examPdf", "answerPdf"]) if (exam[key]) await removeAttachment(exam[key].id).catch(() => {});
      render();
      toast("Simulado excluído.");
      return;
    }
    if (b.dataset.editExam) {
      if (!isManager()) return;
      const exam = state.exams.find(item => item.id === b.dataset.editExam), form = document.querySelector("#publish-exam");
      if (!exam || !form) return;
      form.reset();
      formError("");
      form.hidden = false;
      form.elements.title.value = exam.title;
      form.elements.minutes.value = exam.minutes;
      form.querySelectorAll('input[name="question"]').forEach(input => { input.checked = exam.questions.some(q => q.id === input.value); });
      form.querySelector("#manual-list")?.remove();
      const bankIds = new Set(Array.from(form.querySelectorAll('input[name="question"]'), input => input.value));
      const standalone = exam.questions.filter(q => !bankIds.has(q.id));
      if (standalone.length) {
        const list = document.createElement("div");
        list.id = "manual-list";
        list.className = "full";
        list.innerHTML = standalone.map((_, i) => manualFields(i + 1)).join("");
        standalone.forEach((q, i) => {
          const field = list.children[i];
          field.questionSnapshot = structuredClone(q);
          field.querySelector('[name="questionTitle"]').value = q.title || q.theme;
          for (const name of ["theme", "statement", "correct", "comment"]) field.querySelector('[name="' + name + '"]').value = q[name];
          field.querySelectorAll('[name="option"]').forEach((input, j) => { input.value = q.options[j]; });
          field.insertAdjacentHTML("beforeend", '<button type="button" class="danger spaced" data-remove-exam-question>Remover questão deste simulado</button>');
        });
        form.querySelector("#form-error").before(list);
      }
      form.querySelector("button.primary").textContent = "Salvar alterações";
      form.dataset.editingExam = exam.id;
      form.dataset.examRevision = String(exam.updatedAt || 0);
      form.querySelector("#exam-edit-info")?.remove();
      form.insertAdjacentHTML("afterbegin", `<div class="full notice" id="exam-edit-info"><strong>Editando: ${e(exam.title)}</strong>${["examPdf", "answerPdf"].map(key => exam[key] ? `<p>${key === "examPdf" ? "Prova" : "Gabarito"}: ${e(exam[key].name)}. Anexe outro PDF somente para substituir.</p>` : "").join("")}<button type="button" class="text-link" id="cancel-edit-exam">Cancelar edição</button></div>`);
      form.querySelector('input[name="title"]').focus();
      return;
    }
    if (b.id === "cancel-edit-exam" && isManager()) return render();
    if (b.hasAttribute("data-remove-exam-question") && isManager()) return b.closest("fieldset")?.remove();
    if (b.dataset.exam) {
      if (isManager()) return;
      if (active()) return go("tentativa");
      const exam = state.exams.find(item => item.id === b.dataset.exam);
      if (!exam) return render();
      if (exam.questions.some(q => q.status !== "published" || C.validateQuestion(q).length)) {
        toast("Este simulado precisa ser revisado pelo Gestor Acadêmico antes de ser iniciado.");
        return;
      }
      const attempt = C.createAttempt(exam.questions, exam.questions.length, exam.minutes, "simulado", Date.now(), uuid());
      Object.assign(attempt, { owner: userId, examId: exam.id, title: exam.title });
      state.attempts.push(attempt);
      if (!save()) { state.attempts.pop(); return; }
      index = 0;
      go("tentativa");
      return;
    }
    if (b.id === "clear-material-theme") {
      go("materiais");
      return;
    }
    if (b.id === "apply-setup") {
      updateSetup();
      b.form.querySelector("#setup-filter-status").textContent =
        b.form.elements.quantity.max === "0" ? "Nenhuma questão corresponde aos filtros." : "Filtros aplicados.";
      return;
    }
    if (b.id === "clear-setup") {
      for (const select of b.form.querySelectorAll(".filter-grid select")) select.value = "";
      updateSetup();
      return;
    }
    if (b.id === "clear-bank") {
      go("banco");
      return;
    }
    if (b.dataset.deleteMaterial) {
      confirmMaterialDeletion(b.dataset.deleteMaterial);
      return;
    }
    if (b.dataset.downloadMaterial) {
      return downloadMaterial(b.dataset.downloadMaterial);
    }
    if (b.dataset.password) {
      const field = document.getElementById(b.dataset.password),
        show = field.type === "password";
      field.type = show ? "text" : "password";
      b.setAttribute("aria-pressed", String(show));
      b.querySelector("span").textContent = show ? "Ocultar senha" : "Mostrar senha";
      return;
    }
    if (b.dataset.minutes) {
      const f = document.querySelector("#setup");
      f.elements.minutes.value = b.dataset.minutes;
      return;
    }
    if (b.hasAttribute("data-step")) {
      index = Number(b.dataset.step);
      render();
      return;
    }
    if (b.id === "finish") {
      const a = active();
      if (a)
        dialog(
          "Encerrar este desafio?",
          `${a.questions.length - Object.keys(a.answers).length} questão(ões) sem resposta. Após encerrar, sua correção será liberada e as respostas não poderão ser alteradas.`,
          "Encerrar simulado",
          () => {
            const current = state.attempts.find((item) => item.id === a.id && item.owner === userId);
            if (!current) return;
            C.finish(current);
            save();
            go("resultado/" + current.id);
          },
        );
      return;
    }
    if (b.id === "logout") {
      const a = active();
      dialog(
        "Sair da conta?",
        a
          ? "Seu simulado continua contando o prazo. Entre novamente nesta conta para retomá-lo."
          : "O histórico continuará guardado na plataforma para seu próximo acesso.",
        "Sair da conta",
        () => {
          userId = "guest";
          saveSession();
          go("entrar");
          toast("Você saiu da conta.");
        },
      );
      return;
    }
    if (b.id === "erase" && isManager()) {
      if (savingMaterial) return;
      dialog(
        "Apagar dados?",
        "Esta ação remove todas as contas, respostas, mensagens e conteúdos cadastrados. A seleção original de questões e materiais será restaurada.",
        "Apagar dados",
        async () => {
          if (savingMaterial || !isManager()) return;
          savingMaterial = true;
          state = fresh();
          userId = "guest";
          storageError = false;
          try {
            localStorage.removeItem(key);
            storedRaw = null;
            localStorage.removeItem("enade.grupo2.v2");
            sessionStorage.removeItem(sessionKey);
            await attachmentRequest("readwrite", (store) => store.clear());
          } catch {
            storageError = true;
          } finally {
            savingMaterial = false;
          }
          go("entrar");
          toast(storageError ? "Não foi possível apagar todos os dados. Tente novamente." : "Dados locais apagados. A seleção original foi restaurada.");
        },
        true,
      );
      return;
    }
    if (b.id === "delete-account") {
      const id = userId;
      dialog(
        "Excluir conta?",
        "A conta e seu histórico serão removidos. As mensagens serão removidas junto com as sinalizações correspondentes.",
        "Excluir conta",
        () => {
          if (!account() || userId !== id) return;
          const previous = structuredClone(state);
          const messages = state.messages
            .filter((m) => m.owner === id)
            .map((m) => m.id);
          state.accounts = state.accounts.filter((a) => a.id !== id);
          state.attempts = state.attempts.filter((a) => a.owner !== id);
          state.messages = state.messages.filter((m) => m.owner !== id);
          for (const message of state.messages) {
            if (message.replies) message.replies = message.replies.filter(r => r.owner !== id);
          }
          state.reports = state.reports.filter(
            (r) => !messages.includes(r.message),
          );
          for (const exam of state.exams) if (exam.finishedBy) exam.finishedBy = exam.finishedBy.filter(owner => owner !== id);
          if (!save()) { state = previous; return; }
          userId = "guest";
          saveSession();
          go("entrar");
          toast("Conta excluída.");
        },
        true,
      );
      return;
    }
    if (b.dataset.archive && isManager()) {
      if (b.dataset.kind === "material" && savingMaterial) return;
      const isMaterial = b.dataset.kind === "material";
      const list = isMaterial ? state.materials : state.questions,
        item = list.find((i) => i.id === b.dataset.archive);
      if (!item) return;
      dialog(
        isMaterial ? "Arquivar material de estudo?" : "Arquivar esta questão?",
        isMaterial
          ? "O material sai da biblioteca do Aluno. O cadastro e o anexo ficam disponíveis em Materiais de estudo."
          : "A questão sai das novas consultas e tentativas. Resultados anteriores serão preservados.",
        "Arquivar",
        () => {
          if (!isManager()) return;
          const current = (isMaterial ? state.materials : state.questions).find((record) => record.id === item.id);
          if (!current) {
            render();
            return;
          }
          const previous = { ...current };
          current.status = "archived";
          if (isMaterial) {
            current.archivedAt = Date.now();
            current.updatedAt = current.archivedAt;
          }
          if (!save()) {
            Object.assign(current, previous);
            if (!previous.archivedAt) delete current.archivedAt;
            if (!previous.updatedAt) delete current.updatedAt;
            return;
          }
          render();
          toast(isMaterial ? "Material arquivado no histórico." : "Questão arquivada.");
        },
      );
      return;
    }
  }
  function tick() {
    const a = active();
    if (a && a.deadline !== null && Date.now() >= a.deadline) {
      void withState(() => {
        const ended = expire();
        if (ended) go("resultado/" + ended.id);
        else if (!active() && main.dataset.route === "tentativa") render();
      });
      return;
    }
    const timer = document.querySelector("#timer");
    if (a && timer) {
      const seconds = Math.max(0, Math.ceil((a.deadline - Date.now()) / 1000));
      timer.innerHTML =
        icon("clock") +
        `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
      timer.classList.toggle("low", seconds <= 60);
    }
  }
  document.querySelector(".skip").addEventListener("click", (event) => {
    event.preventDefault();
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  });
  window.addEventListener("hashchange", () => void withState(render));
  window.addEventListener("storage", (event) => {
    if (event.key?.startsWith("enade.read." + userId + ".")) { refreshBadges(); return; }
    if (event.key !== key && event.key !== null) return;
    void withState(() => {
      refreshBadges();
      if ((!account() && !["entrar", "cadastro"].includes(main.dataset.route)) ||
          (document.body.classList.contains("manager-mode") && !isManager())) {
        document.querySelector("dialog[open]")?.close();
        render();
        return;
      }
      if (main.dataset.route === "materiais") refreshMaterials();
      else if ((main.dataset.route === "duvidas" || main.dataset.route.startsWith("discussao/")) &&
        !Array.from(main.querySelectorAll("textarea")).some(input => input.value || input === document.activeElement) &&
        !document.querySelector("dialog").open) render();
      else if (!main.querySelector("form") && !document.querySelector("dialog").open) render();
    });
  });
  document.addEventListener("visibilitychange", tick);
  setInterval(tick, 1000);
  void withState(() => {
    try {
      restoreSession();
    } catch {
      storageError = true;
    }
    const expired = expire();
    if (expired) go("resultado/" + expired.id);
    else render();
  });
})();
