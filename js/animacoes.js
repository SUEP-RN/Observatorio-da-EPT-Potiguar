/* Movimento das páginas de "Escola e mundo do trabalho": surgimento ao rolar, números que contam,
   barras que crescem, abas e o mapa do estágio. Sem JavaScript, tudo aparece normalmente. */
(function () {
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var temObservador = "IntersectionObserver" in window;

  /* ---------- números que contam ---------- */
  // Conta só o primeiro trecho de texto com número, para não apagar elementos internos (ex.: "11<small>centros</small>").
  function contar(el) {
    var no = null, w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    while (w.nextNode()) { if (/\d/.test(w.currentNode.nodeValue)) { no = w.currentNode; break; } }
    if (!no) return;
    var txt = no.nodeValue;
    var m = txt.match(/^(\s*[^\d\s]*\s*)(\d{1,3}(?:\.\d{3})+|\d+)(.*)$/);
    if (!m) return;
    var alvo = parseInt(m[2].replace(/\./g, ""), 10);
    if (!alvo || alvo < 2 || (alvo >= 1900 && alvo <= 2100 && m[2].indexOf(".") < 0)) return; // não conta anos
    var ini = null, dur = Math.min(1600, 700 + alvo / 4);
    function passo(t) {
      if (!ini) ini = t;
      var p = Math.min(1, (t - ini) / dur), v = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
      no.nodeValue = m[1] + v.toLocaleString("pt-BR") + m[3];
      if (p < 1) requestAnimationFrame(passo); else no.nodeValue = txt;
    }
    requestAnimationFrame(passo);
  }
  var CONTA = ".destaques strong, .cifra strong, .mais-destaques b, .rotulo b, .destaque-numero strong, .qtd, .pilula b, .barra small, .curso-numeros strong, .equipe-numero";

  /* ---------- dados que se movem ao aparecer ---------- */
  // Só se move o que mostra dado: números que contam, barras que crescem e o mapa do estágio.
  // Textos, títulos e cartões aparecem prontos.
  function preparar() {
    if (calmo || !temObservador) return;
    document.documentElement.classList.add("anima");
    var grupos = [
      ".destaques > div", ".cifra", ".indicadores li", ".mais-destaques li", ".duas-barras > div",
      ".destaque-numero", ".grafico", ".mapa-estagio", ".rede-topo", ".nivel", ".modalidade", ".curso-numeros", ".equipe-numero", ".mm-ciclos-grafico"
    ].join(", ");
    var itens = document.querySelectorAll(grupos);
    var vistos = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add("visivel");
        el.querySelectorAll(".trilho i[data-largura]").forEach(function (i) { i.style.width = i.dataset.largura; });
        var n = Array.prototype.slice.call(el.querySelectorAll(CONTA));
        if (el.matches(CONTA)) n.push(el);
        if (el.matches(".destaques > div, .cifra, .mais-destaques li, .indicadores li")) n = n.concat(Array.prototype.slice.call(el.querySelectorAll("strong, b")));
        n.forEach(function (x) { if (!x.dataset.contou) { x.dataset.contou = 1; contar(x); } });
        vistos.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    Array.prototype.forEach.call(itens, function (el) { vistos.observe(el); });
    document.querySelectorAll(".trilho i").forEach(function (i) { i.dataset.largura = i.style.width; i.style.width = "0"; });
  }

  /* ---------- abas ---------- */
  function abas() {
    document.querySelectorAll("[data-abas]").forEach(function (caixa) {
      var botoes = caixa.querySelectorAll('[role="tab"]');
      function ativar(b, foco) {
        botoes.forEach(function (x) {
          var sel = x === b;
          x.setAttribute("aria-selected", sel); x.tabIndex = sel ? 0 : -1;
          var p = document.getElementById(x.getAttribute("aria-controls"));
          if (p) { p.hidden = !sel; if (sel) { p.classList.remove("entrando"); void p.offsetWidth; p.classList.add("entrando"); } }
        });
        if (foco) b.focus();
      }
      botoes.forEach(function (b, i) {
        b.addEventListener("click", function () { ativar(b); });
        b.addEventListener("keydown", function (e) {
          var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
          if (j === null) return;
          e.preventDefault(); ativar(botoes[(j + botoes.length) % botoes.length], true);
        });
      });
    });
  }

  /* ---------- mapa do estágio (revista, p. 69) ---------- */
  function mapa() {
    var svg = document.getElementById("mapa-estagio"), m = window.MAPA_RN;
    if (!svg || !m) return;
    // 2025: revista da EPT, p. 69. 2026: unidades com estudantes estagiando no dia da visita técnica (pesquisa da SUEP).
    var anos = {
      "2025": { lista: ["Areia Branca","Mossoró","Apodi","Severiano Melo","Upanema","Pendências","Alto do Rodrigues","Afonso Bezerra","Pedro Avelino","João Câmara","Ceará-Mirim","Extremoz","São Gonçalo do Amarante","Ielmo Marinho","Macaíba","Natal","Parnamirim","São José de Mipibu","Goianinha","Canguaretama","Nova Cruz","Santa Cruz","Currais Novos","Acari","Parelhas","Caicó","Jucurutu","Serra Negra do Norte"],
        info: "28 municípios com estagiários em 2025", legenda: "Municípios com estagiários em 2025", nota: "Municípios com estagiários da rede ao longo de 2025, segundo a revista da EPT.", tem: "tem estagiários da rede em 2025" },
      "2026": { lista: ["Natal","Mossoró","Apodi","São Gonçalo do Amarante","Acari","Canguaretama","Ceará-Mirim","Currais Novos","Extremoz","Goianinha","Jardim de Piranhas","João Câmara","Parelhas","Santa Cruz","São Bento do Norte","Severiano Melo"],
        unidades: { "Natal": 10, "Mossoró": 5, "Apodi": 2, "São Gonçalo do Amarante": 2 },
        info: "16 municípios com estudantes estagiando nas visitas de 2026", legenda: "Municípios com estudantes estagiando no dia da visita técnica de 2026", nota: "31 unidades tinham estudantes estagiando no dia da visita técnica de 2026. Outras 53 foram registradas como ainda não aptas a ter estagiários.", tem: "estudantes estagiando no dia da visita" }
    };
    var info = document.getElementById("mapa-info"), nota = document.getElementById("mapa-nota"), legenda = document.getElementById("mapa-legenda");
    var ul = document.getElementById("lista-estagio"), atual = anos["2025"];
    svg.setAttribute("viewBox", "0 0 " + m.largura + " " + m.altura);
    var ns = "http://www.w3.org/2000/svg", caminhos = {};
    Object.keys(m.municipios).forEach(function (nome) {
      var p = document.createElementNS(ns, "path");
      p.setAttribute("d", m.municipios[nome]);
      var t = document.createElementNS(ns, "title"); t.textContent = nome; p.appendChild(t);
      function mostrar() {
        if (!info) return;
        var tem = atual.lista.indexOf(nome) >= 0, n = atual.unidades && atual.unidades[nome];
        info.textContent = tem ? nome + ": " + (n ? n + " unidades com " : "") + atual.tem : nome;
      }
      p.addEventListener("mouseenter", mostrar);
      p.addEventListener("click", mostrar);
      p.addEventListener("mouseleave", function () { if (info) info.textContent = atual.info; });
      caminhos[nome] = p;
      svg.appendChild(p);
    });
    function aplicar(ano) {
      atual = anos[ano];
      var ordem = 0;
      Object.keys(caminhos).forEach(function (nome) {
        var tem = atual.lista.indexOf(nome) >= 0;
        caminhos[nome].setAttribute("class", tem ? "com" : "");
        if (tem) caminhos[nome].style.setProperty("--atraso", (ordem++ * 45) + "ms");
      });
      if (info) info.textContent = atual.info;
      if (nota) nota.textContent = atual.nota;
      if (legenda) legenda.textContent = atual.legenda;
      if (ul) {
        ul.innerHTML = "";
        atual.lista.slice().sort(function (a, b) { return a.localeCompare(b, "pt"); }).forEach(function (n) { var li = document.createElement("li"); li.textContent = n; ul.appendChild(li); });
      }
    }
    // Página Estágio e trabalho: os dois anos juntos (municípios com estágio em 2025 ou em 2026)
    if (svg.dataset.modo === "juntos") {
      var a = anos["2025"].lista, b = anos["2026"].lista;
      var uniao = a.concat(b.filter(function (n) { return a.indexOf(n) < 0; }));
      anos.juntos = { lista: uniao, info: uniao.length + " municípios com estágio em 2025 ou em 2026",
        legenda: "Municípios com estagiários em 2025 ou em 2026",
        nota: "2025: municípios com estagiários ao longo do ano, segundo a revista da EPT. 2026: municípios com estudantes estagiando no dia da visita técnica." };
      aplicar("juntos");
      Object.keys(caminhos).forEach(function (nome) {
        var p = caminhos[nome];
        p.addEventListener("mouseenter", mostrarJuntos);
        p.addEventListener("click", mostrarJuntos);
        function mostrarJuntos() {
          if (!info) return;
          var em25 = a.indexOf(nome) >= 0, em26 = b.indexOf(nome) >= 0, n = anos["2026"].unidades[nome];
          if (!em25 && !em26) { info.textContent = nome; return; }
          info.textContent = nome + ": estágio " + (em25 && em26 ? "em 2025 e em 2026" : em25 ? "em 2025" : "em 2026") + (n ? " (" + n + " unidades com estagiários na visita de 2026)" : "");
        }
      });
      return;
    }
    aplicar("2025");
  }

  /* ---------- mapa do Mulheres Mil (programas.html) ---------- */
  // Dados em js/mulheres-mil.js. Os botões de curso acendem só os municípios que tiveram aquele curso.
  function mapaMulheres() {
    var svg = document.getElementById("mapa-mm"), m = window.MAPA_RN, dados = window.MULHERES_MIL;
    if (!svg || !m || !dados) return;
    var info = document.getElementById("mm-mapa-info"), legenda = document.getElementById("mm-legenda");
    var ns = "http://www.w3.org/2000/svg", caminhos = {}, curso = "", resumo = "";
    function lista(xs) { return xs.length > 1 ? xs.slice(0, -1).join(", ") + " e " + xs[xs.length - 1] : xs[0]; }
    function vagas(n) { return n.toLocaleString("pt-BR") + " vagas"; }
    svg.setAttribute("viewBox", "0 0 " + m.largura + " " + m.altura);
    Object.keys(m.municipios).forEach(function (nome) {
      var p = document.createElementNS(ns, "path");
      p.setAttribute("d", m.municipios[nome]);
      var t = document.createElementNS(ns, "title"); t.textContent = nome; p.appendChild(t);
      function mostrar() {
        var d = dados[nome];
        if (info) info.textContent = d ? nome + ": " + vagas(d.vagas) + " em " + lista(d.cursos).toLowerCase() : nome + ": sem turmas";
      }
      p.addEventListener("mouseenter", mostrar);
      p.addEventListener("click", mostrar);
      p.addEventListener("mouseleave", function () { if (info) info.textContent = resumo; });
      caminhos[nome] = p;
      svg.appendChild(p);
    });
    function aplicar() {
      var ordem = 0, n = 0;
      Object.keys(caminhos).forEach(function (nome) {
        var d = dados[nome], tem = !!d && (!curso || d.cursos.indexOf(curso) >= 0), p = caminhos[nome];
        p.setAttribute("class", tem ? "com" : "");
        if (tem) { n++; p.style.setProperty("--atraso", (ordem++ * 25) + "ms"); }
      });
      resumo = curso ? curso + ": turmas em " + n + (n === 1 ? " município" : " municípios") : n + " municípios com turmas";
      if (info) info.textContent = resumo;
      if (legenda) legenda.textContent = curso ? "Municípios com turmas de " + curso.toLowerCase() : "Municípios com turmas de 2024 a 2026";
    }
    document.querySelectorAll("#mm-cursos button").forEach(function (b) {
      b.addEventListener("click", function () {
        curso = b.getAttribute("data-curso") || "";
        document.querySelectorAll("#mm-cursos button").forEach(function (x) { x.classList.toggle("ativo", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        aplicar();
      });
    });
    aplicar();
  }

  /* ---------- barra de leitura no topo e botão de voltar ao topo ---------- */
  function leitura() {
    var barra = document.createElement("div"); barra.className = "progresso"; barra.setAttribute("aria-hidden", "true");
    var topo = document.createElement("a"); topo.className = "ao-topo"; topo.href = "#conteudo"; topo.setAttribute("aria-label", "Voltar ao topo da página");
    topo.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: calmo ? "auto" : "smooth" }); });
    document.body.appendChild(barra); document.body.appendChild(topo);
    var pedido = false;
    function atualizar() {
      pedido = false;
      var h = document.documentElement.scrollHeight - innerHeight, p = h > 0 ? scrollY / h : 0;
      barra.style.transform = "scaleX(" + p.toFixed(4) + ")";
      topo.classList.toggle("mostra", scrollY > innerHeight * 0.9);
    }
    addEventListener("scroll", function () { if (!pedido) { pedido = true; requestAnimationFrame(atualizar); } }, { passive: true });
    atualizar();
  }

  /* ---------- engrenagens coloridas, como as da logo da SUEP ---------- */
  // Uma engrenagem em anel com 12 dentes quadrados; o conjunto repete a posição e as cores da logo.
  function engrenagem(cx, cy, raio, cor, sentido) {
    var dentes = "", n = 12, larg = raio * 0.36, alt = raio * 0.3;
    for (var i = 0; i < n; i++) dentes += '<rect x="' + (-larg / 2) + '" y="' + (-raio - alt + 1) + '" width="' + larg + '" height="' + (alt + 2) + '" rx="1.2" transform="rotate(' + (i * 360 / n) + ')"/>';
    return '<g class="eng-roda ' + sentido + '" transform="translate(' + cx + ' ' + cy + ')"><g class="eng-giro" fill="' + cor + '">' + dentes +
      '<circle r="' + (raio - raio * 0.16) + '" fill="none" stroke="' + cor + '" stroke-width="' + (raio * 0.32) + '"/></g></g>';
  }
  var CONJUNTO = '<svg viewBox="0 0 210 150" aria-hidden="true" focusable="false">' +
    engrenagem(86, 80, 34, "#f39a1c", "horario") +
    engrenagem(148, 44, 27, "#6fb7e6", "anti") +
    engrenagem(142, 112, 22, "#a6ce39", "anti") +
    engrenagem(34, 116, 17, "#d8204a", "anti") + "</svg>";
  function engrenagens() {
    function por(alvo, classe, depois) {
      if (!alvo || alvo.querySelector(":scope > .engrenagens") || (depois && depois.nextElementSibling && depois.nextElementSibling.classList.contains("engrenagens"))) return;
      var d = document.createElement("span"); d.className = "engrenagens " + classe; d.innerHTML = CONJUNTO;
      if (depois) depois.insertAdjacentElement("afterend", d); else alvo.appendChild(d);
    }
    // capas: presas no canto da foto
    document.querySelectorAll(".sobre-foto, .colagem, .docs-abertura .conteiner").forEach(function (h) { por(h, "na-capa"); });
    // no máximo dois conjuntos por página: um na capa e um no rodapé
    por(document.querySelector(".rodape"), "no-rodape");
  }

  /* ---------- carrossel de fotos: só anda quando a pessoa clica nas setas ou arrasta ---------- */
  function carrosseis() {
    document.querySelectorAll("[data-carrossel]").forEach(function (c) {
      var trilho = c.querySelector(".carrossel-trilho"), itens = trilho.children, conta = c.querySelector(".carrossel-conta");
      var setas = c.querySelectorAll(".carrossel-seta");
      var gap = function () { return parseFloat(getComputedStyle(trilho).columnGap) || 0; };
      function passo() { return itens.length ? itens[0].getBoundingClientRect().width + gap() : trilho.clientWidth; }
      function porTela() { return Math.max(1, Math.round((trilho.clientWidth + gap()) / (passo() || 1))); }
      var atual = 0; // primeira foto visível
      function atualizar() {
        var ultimo = Math.min(itens.length, atual + porTela());
        if (conta) conta.textContent = (porTela() > 1 ? (atual + 1) + "–" + ultimo : ultimo) + " de " + itens.length;
        // dá a volta: no fim, "próximo" leva ao começo; no começo, "anterior" leva ao fim
        var cabe = itens.length <= porTela();
        setas[0].disabled = cabe; setas[1].disabled = cabe;
      }
      // posição pela rolagem de verdade (o fim do trilho pode ficar antes do último cartão, por causa das margens)
      function noFim() { return trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 6; }
      function noComeco() { return trilho.scrollLeft <= 6; }
      var andando = false, fimAndando;
      function ir(i) {
        var ultimoInicio = Math.max(0, itens.length - porTela()), fim = Math.max(0, trilho.scrollWidth - trilho.clientWidth);
        if (i > atual && (atual >= ultimoInicio || noFim())) i = 0;                 // no fim, "próximo" volta ao começo
        else if (i < atual && (atual <= 0 || noComeco())) i = ultimoInicio;        // no começo, "anterior" vai ao fim
        atual = Math.max(0, Math.min(i, ultimoInicio));
        // enquanto a rolagem feita pelas setas acontece, a contagem não é recalculada pela posição
        andando = true; clearTimeout(fimAndando); fimAndando = setTimeout(function () { andando = false; }, 800);
        var alvo = Math.min(fim, itens[atual].offsetLeft - itens[0].offsetLeft);
        trilho.scrollTo({ left: alvo, behavior: calmo ? "auto" : "smooth" });
        // se o navegador não fizer a rolagem suave, vai direto
        clearTimeout(c._garante); c._garante = setTimeout(function () { if (Math.abs(trilho.scrollLeft - alvo) > 4) trilho.scrollLeft = alvo; }, 550);
        atualizar();
      }
      setas.forEach(function (b) { b.addEventListener("click", function () { ir(atual + Number(b.dataset.dir) * porTela()); }); });
      trilho.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); ir(atual + (e.key === "ArrowRight" ? 1 : -1) * porTela()); }
      });
      // quando a pessoa arrasta com o dedo, a contagem acompanha
      var t; trilho.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(function () {
        if (andando) return;
        atual = noFim() ? Math.max(0, itens.length - porTela()) : Math.round(trilho.scrollLeft / (passo() || 1)); atualizar(); }, 120); });
      window.addEventListener("resize", atualizar);
      atualizar();
    });
  }

  function iniciar() { engrenagens(); mapa(); mapaMulheres(); abas(); carrosseis(); preparar(); leitura(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
