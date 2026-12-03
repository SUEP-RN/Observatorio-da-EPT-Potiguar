/* Página de notícias: monta os cartões a partir de js/noticias.js e abre cada notícia para leitura
   no próprio site, numa janela (noticias.html#id-da-noticia, que também serve de link para compartilhar).
   A notícia com "fixada: true" fica sempre em destaque; depois vêm as outras, da mais nova para a mais antiga. */
(function () {
  var todas = window.NOTICIAS || [];
  var lista = todas.slice().sort(function (a, b) {
    if (!!a.fixada !== !!b.fixada) return a.fixada ? -1 : 1;
    return a.data < b.data ? 1 : a.data > b.data ? -1 : 0;
  });
  var destaque = document.getElementById("noticia-destaque");
  var grade = document.getElementById("noticias-grade");
  var filtros = document.getElementById("noticias-filtros");
  var leitor = document.getElementById("leitor");
  if (!grade) return;
  var porId = {};
  lista.forEach(function (n) { porId[n.id] = n; });

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function meta(n) {
    var m = el("p", "noticia-meta");
    if (n.fixada) m.appendChild(el("span", "noticia-fixada", "Fixada"));
    m.appendChild(el("span", "noticia-tema", n.tema));
    var t = el("time", null, n.quando); t.dateTime = n.data; m.appendChild(t);
    return m;
  }

  function cartao(n, grande) {
    var art = el("article", "noticia" + (grande ? " grande" : ""));
    art.dataset.tema = n.tema;
    art.dataset.id = n.id;
    var foto = el("div", "noticia-foto");
    var img = el("img"); img.src = n.imagem; img.alt = n.alt || ""; img.loading = grande ? "eager" : "lazy";
    foto.appendChild(img);
    art.appendChild(foto);
    var corpo = el("div", "noticia-corpo");
    corpo.appendChild(meta(n));
    var h = el(grande ? "h2" : "h3");
    var a = el("a", "noticia-titulo", n.titulo); a.href = "#" + n.id;   // o título abre a notícia; o cartão todo é clicável por ele
    h.appendChild(a);
    corpo.appendChild(h);
    corpo.appendChild(el("p", null, n.resumo));
    var ler = el("span", "seta noticia-ler", "Ler a notícia"); ler.setAttribute("aria-hidden", "true");
    corpo.appendChild(ler);
    art.appendChild(corpo);
    return art;
  }

  // ---------- leitura da notícia ----------
  var aberta = null, voltarPara = null;
  function abrir(id, deClique) {
    var n = porId[id];
    if (!n || !leitor) return false;
    leitor.innerHTML = "";
    var caixa = el("article", "leitor-caixa");
    var fechar = el("button", "leitor-fechar"); fechar.type = "button"; fechar.setAttribute("aria-label", "Fechar a notícia");
    fechar.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    fechar.addEventListener("click", fecharLeitor);
    caixa.appendChild(fechar);
    var foto = el("img", "leitor-foto"); foto.src = n.imagem; foto.alt = n.alt || "";
    caixa.appendChild(foto);
    var corpo = el("div", "leitor-corpo");
    corpo.appendChild(meta(n));
    var h = el("h2", null, n.titulo); h.id = "leitor-titulo";
    corpo.appendChild(h);
    var ul = null;
    (n.texto || [n.resumo]).forEach(function (p) {
      if (p.indexOf("• ") === 0) {
        if (!ul) { ul = el("ul", "checagem"); corpo.appendChild(ul); }
        ul.appendChild(el("li", null, p.slice(2)));
      } else { ul = null; corpo.appendChild(el("p", null, p)); }
    });
    if (n.links && n.links.length) {
      var acoes = el("div", "leitor-links");
      n.links.forEach(function (l, i) {
        var a = el("a", i === 0 ? "botao indigo" : "botao contorno-indigo", l.texto); a.href = l.url;
        if (/^https?:/.test(l.url)) { a.target = "_blank"; a.rel = "noopener"; }
        acoes.appendChild(a);
      });
      corpo.appendChild(acoes);
    }
    if (n.fonte) {
      var f = el("p", "fonte");
      f.appendChild(document.createTextNode("Fonte: "));
      if (n.fonteUrl) { var fa = el("a", null, n.fonte); fa.href = n.fonteUrl; fa.target = "_blank"; fa.rel = "noopener"; f.appendChild(fa); }
      else f.appendChild(document.createTextNode(n.fonte));
      corpo.appendChild(f);
    }
    caixa.appendChild(corpo);
    leitor.appendChild(caixa);
    leitor.setAttribute("aria-labelledby", "leitor-titulo");
    aberta = id;
    voltarPara = deClique ? document.activeElement : null;
    if (!leitor.open) { if (leitor.showModal) leitor.showModal(); else leitor.setAttribute("open", ""); }
    document.documentElement.classList.add("leitor-aberto");
    leitor.scrollTop = 0;
    document.title = n.titulo + " · Notícias · SUEP/SEEC-RN";
    fechar.focus();
    return true;
  }
  function fecharLeitor() {
    if (!leitor || !aberta) return;
    aberta = null;
    if (leitor.open && leitor.close) leitor.close(); else leitor.removeAttribute("open");
    document.documentElement.classList.remove("leitor-aberto");
    document.title = "Notícias da EPT · SUEP/SEEC-RN";
    if (location.hash) history.pushState(null, "", location.pathname + location.search);
    if (voltarPara && voltarPara.focus) voltarPara.focus();
  }
  if (leitor) {
    leitor.addEventListener("cancel", function (e) { e.preventDefault(); fecharLeitor(); }); // tecla Esc
    leitor.addEventListener("click", function (e) { if (e.target === leitor) fecharLeitor(); });  // clique fora da caixa
  }
  function peloEndereco() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    if (id && porId[id]) { if (aberta !== id) abrir(id, false); }
    else if (aberta) fecharLeitor();
  }
  window.addEventListener("hashchange", peloEndereco);
  // o cartão inteiro abre a notícia (o link do título continua funcionando com teclado e leitores de tela)
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".noticia-titulo");
    var card = e.target.closest && e.target.closest(".noticia");
    if (!card || e.target.closest("a:not(.noticia-titulo)")) return;
    e.preventDefault();
    var id = card.dataset.id;
    if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    abrir(id, true);
    if (a) a.blur();
  });

  if (!lista.length) { grade.appendChild(el("p", "vazio-busca", "Em breve, as notícias da EPT da rede estadual aparecem aqui.")); return; }

  destaque.appendChild(cartao(lista[0], true));
  lista.slice(1).forEach(function (n) { grade.appendChild(cartao(n, false)); });

  // filtros por tema (só aparecem com dois temas ou mais); a fixada continua no topo
  var temas = [];
  lista.forEach(function (n) { if (temas.indexOf(n.tema) < 0) temas.push(n.tema); });
  if (temas.length >= 2 && filtros) {
    ["Todas"].concat(temas).forEach(function (tema, i) {
      var b = el("button", "noticias-filtro", tema);
      b.type = "button";
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        filtros.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        document.querySelectorAll(".noticia").forEach(function (c) { c.hidden = i > 0 && c.dataset.tema !== tema; });
        var algum = [].some.call(grade.querySelectorAll(".noticia"), function (c) { return !c.hidden; });
        grade.classList.toggle("so-destaque", !algum);
      });
      filtros.appendChild(b);
    });
    filtros.hidden = false;
  }
  peloEndereco();
})();
