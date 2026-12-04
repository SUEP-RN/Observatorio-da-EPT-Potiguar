/* Central de dúvidas: monta os assuntos (barra lateral) e as perguntas a partir de js/duvidas.js.
   A busca procura na pergunta e na resposta; o assunto escolhido filtra a lista; os dois valem juntos.
   duvidas.html#estagio abre direto no assunto "Estágio e trabalho". */
(function () {
  var assuntos = window.DUVIDAS || [];
  var lista = document.getElementById("duvidas-lista");
  var filtros = document.getElementById("duvidas-filtros");
  var busca = document.getElementById("duvidas-busca");
  var resultado = document.getElementById("duvidas-resultado");
  var vazio = document.getElementById("duvidas-vazio");
  var coluna = document.getElementById("duvidas-coluna");
  if (!lista) return;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function normal(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function semTags(s) { var d = document.createElement("div"); d.innerHTML = s; return d.textContent; }
  function plural(q) { return q + (q === 1 ? " pergunta" : " perguntas"); }

  // ---------- perguntas, agrupadas por assunto ----------
  assuntos.forEach(function (a) {
    var sec = el("section", "duvidas-grupo");
    sec.id = "assunto-" + a.id;
    sec.dataset.assunto = a.id;
    var h = el("h2", null, a.nome);
    h.dataset.icone = a.icone;
    sec.appendChild(h);
    var caixa = el("div", "perguntas");
    a.perguntas.forEach(function (q) {
      var d = el("details");
      d.dataset.busca = normal(q.p + " " + semTags(q.r) + " " + a.nome);
      d.appendChild(el("summary", null, q.p));
      var p = el("p"); p.innerHTML = q.r;   // texto escrito pela equipe em js/duvidas.js
      d.appendChild(p);
      caixa.appendChild(d);
    });
    sec.appendChild(caixa);
    lista.appendChild(sec);
  });

  // ---------- busca + assunto ----------
  var assuntoAtual = "";
  function aplicar() {
    var termos = normal(busca ? busca.value : "").split(/\s+/).filter(Boolean);
    var total = 0;
    lista.querySelectorAll(".duvidas-grupo").forEach(function (sec) {
      var noAssunto = !assuntoAtual || sec.dataset.assunto === assuntoAtual, nesta = 0;
      sec.querySelectorAll("details").forEach(function (d) {
        var ok = noAssunto && termos.every(function (t) { return d.dataset.busca.indexOf(t) >= 0; });
        d.hidden = !ok;
        if (ok) nesta++;
        // com busca, abre as respostas encontradas para a pessoa ler direto
        if (termos.length) d.open = ok;
      });
      sec.hidden = nesta === 0;
      total += nesta;
    });
    if (vazio) vazio.hidden = total > 0;
    if (resultado) {
      var nome = assuntoAtual && assuntos.filter(function (a) { return a.id === assuntoAtual; })[0];
      resultado.textContent = (termos.length || assuntoAtual) && total
        ? plural(total) + (nome ? " em " + nome.nome : "") + (termos.length ? " para “" + busca.value.trim() + "”" : "")
        : "";
    }
  }
  function voltarAoTopo() {
    if (coluna && coluna.getBoundingClientRect().top < 0) coluna.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function escolher(id) {
    assuntoAtual = id;
    filtros.querySelectorAll("button").forEach(function (x) {
      var sim = x.dataset.assunto === id;
      x.classList.toggle("ativa", sim);
      x.setAttribute("aria-pressed", sim ? "true" : "false");
    });
    aplicar();
  }

  if (filtros) {
    var total = assuntos.reduce(function (s, a) { return s + a.perguntas.length; }, 0);
    [{ id: "", nome: "Todos os assuntos", icone: "duv-todas", perguntas: { length: total } }].concat(assuntos).forEach(function (a, i) {
      var b = el("button", "divisoria");
      b.type = "button";
      b.dataset.assunto = a.id;
      b.dataset.cor = i === 0 ? "3" : String((i - 1) % 3);
      b.dataset.icone = a.icone;
      b.appendChild(el("span", null, a.nome));
      b.appendChild(el("small", null, plural(a.perguntas.length)));
      b.addEventListener("click", function () {
        escolher(a.id);
        history.replaceState(null, "", a.id ? "#" + a.id : location.pathname);
        voltarAoTopo();
      });
      filtros.appendChild(b);
    });
  }
  if (busca) busca.addEventListener("input", function () { aplicar(); voltarAoTopo(); });

  // endereço com #assunto (ex.: duvidas.html#estagio)
  function peloEndereco() {
    var h = decodeURIComponent((location.hash || "").slice(1));
    escolher(assuntos.some(function (a) { return a.id === h; }) ? h : "");
  }
  window.addEventListener("hashchange", peloEndereco);
  peloEndereco();
})();
