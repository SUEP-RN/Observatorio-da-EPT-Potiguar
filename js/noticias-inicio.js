/* Página inicial: carrossel com as notícias de js/noticias.js (até 9). Primeiro as fixadas, depois as mais recentes.
   Mostra 3 por vez; as setas são do carrossel do site (js/animacoes.js, [data-carrossel]).
   Cada cartão leva à notícia aberta na página de Notícias (noticias.html#id). */
(function () {
  var alvo = document.getElementById("inicio-noticias");
  var todas = window.NOTICIAS || [];
  if (!alvo || !todas.length) { var s = document.getElementById("secao-noticias"); if (s) s.hidden = true; return; }
  var recentes = function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : 0; };
  var fixadas = todas.filter(function (n) { return n.fixada; }).sort(recentes);
  var outras = todas.filter(function (n) { return !n.fixada; }).sort(recentes);
  var escolhidas = fixadas.concat(outras).slice(0, 9);

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  escolhidas.forEach(function (n) {
    var a = el("a", "noticia noticia-link" + (n.fixada ? " fixada" : ""));
    a.href = "noticias.html#" + n.id;
    var foto = el("div", "noticia-foto");
    var img = el("img"); img.src = n.imagem; img.alt = n.alt || ""; img.loading = "lazy";
    foto.appendChild(img);
    a.appendChild(foto);
    var corpo = el("div", "noticia-corpo");
    var meta = el("p", "noticia-meta");
    if (n.fixada) meta.appendChild(el("span", "noticia-fixada", "Fixada"));
    meta.appendChild(el("span", "noticia-tema", n.tema));
    var t = el("time", null, n.quando); t.dateTime = n.data; meta.appendChild(t);
    corpo.appendChild(meta);
    corpo.appendChild(el("h3", null, n.titulo));
    corpo.appendChild(el("p", null, n.resumo));
    corpo.appendChild(el("span", "seta noticia-ler", "Ler a notícia"));
    a.appendChild(corpo);
    alvo.appendChild(a);
  });
})();
