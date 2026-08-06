/* Lógica do site: monta os filtros, renderiza os cards e faz a busca. */

(function () {
  "use strict";

  const grid = document.getElementById("cardsGrid");
  const emptyState = document.getElementById("emptyState");
  const filtersEl = document.getElementById("filters");
  const searchInput = document.getElementById("searchInput");
  const themeToggle = document.getElementById("themeToggle");

  let categoriaAtiva = "Todos";
  let termoBusca = "";

  /* ---------- Tema (claro/escuro) ---------- */
  const temaSalvo = localStorage.getItem("agentesgt-tema");
  if (temaSalvo === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    themeToggle.textContent = "☀️";
  }
  themeToggle.addEventListener("click", function () {
    const claro = document.documentElement.getAttribute("data-theme") === "light";
    if (claro) {
      document.documentElement.removeAttribute("data-theme");
      themeToggle.textContent = "🌙";
      localStorage.setItem("agentesgt-tema", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      themeToggle.textContent = "☀️";
      localStorage.setItem("agentesgt-tema", "light");
    }
  });

  /* ---------- Filtros por categoria ---------- */
  function montarFiltros() {
    const categorias = ["Todos"];
    AGENTES.forEach(function (a) {
      if (categorias.indexOf(a.categoria) === -1) categorias.push(a.categoria);
    });

    filtersEl.innerHTML = "";
    categorias.forEach(function (cat) {
      const btn = document.createElement("button");
      btn.className = "filter-chip" + (cat === categoriaAtiva ? " active" : "");
      btn.textContent = cat;
      btn.addEventListener("click", function () {
        categoriaAtiva = cat;
        montarFiltros();
        renderizar();
      });
      filtersEl.appendChild(btn);
    });
  }

  /* ---------- Renderização dos cards ---------- */
  function renderizar() {
    const termo = termoBusca.trim().toLowerCase();

    const lista = AGENTES.filter(function (a) {
      const bateCategoria = categoriaAtiva === "Todos" || a.categoria === categoriaAtiva;
      const bateBusca =
        !termo ||
        a.nome.toLowerCase().indexOf(termo) !== -1 ||
        a.descricao.toLowerCase().indexOf(termo) !== -1 ||
        a.categoria.toLowerCase().indexOf(termo) !== -1;
      return bateCategoria && bateBusca;
    });

    grid.innerHTML = "";
    emptyState.hidden = lista.length !== 0;

    lista.forEach(function (a) {
      grid.appendChild(criarCard(a));
    });
  }

  function criarCard(a) {
    const temLink = a.url && a.url !== "#";

    const card = document.createElement("article");
    card.className = "card";

    const topo = document.createElement("div");
    topo.className = "card-top";

    const icone = document.createElement("div");
    icone.className = "card-icon";
    icone.textContent = a.emoji || "🤖";
    topo.appendChild(icone);

    if (a.destaque) {
      const tag = document.createElement("span");
      tag.className = "card-badge";
      tag.textContent = "★ Destaque";
      topo.appendChild(tag);
    }
    card.appendChild(topo);

    const titulo = document.createElement("h3");
    titulo.className = "card-title";
    titulo.textContent = a.nome;
    card.appendChild(titulo);

    const cat = document.createElement("span");
    cat.className = "card-cat";
    cat.textContent = a.categoria;
    card.appendChild(cat);

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = a.descricao;
    card.appendChild(desc);

    const acao = document.createElement("a");
    acao.className = "card-btn" + (temLink ? "" : " disabled");
    if (temLink) {
      acao.href = a.url;
      acao.target = "_blank";
      acao.rel = "noopener";
      acao.innerHTML = "Abrir agente <span aria-hidden='true'>→</span>";
    } else {
      acao.href = "#";
      acao.setAttribute("aria-disabled", "true");
      acao.textContent = "Em breve";
      acao.addEventListener("click", function (e) {
        e.preventDefault();
      });
    }
    card.appendChild(acao);

    return card;
  }

  /* ---------- Busca ---------- */
  searchInput.addEventListener("input", function (e) {
    termoBusca = e.target.value;
    renderizar();
  });

  /* ---------- Início ---------- */
  montarFiltros();
  renderizar();
})();
