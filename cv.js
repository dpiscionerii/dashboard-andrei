// Monta a folha do currículo a partir do config.js (usada no site e na página cv.html que gera o PDF).
(function () {
  const ICONES = {
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    tel: '<path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4"/>',
  };
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const svg = (n) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.innerHTML = ICONES[n] || ""; return s; };
  const secao = (titulo) => { const s = el("section", "cv-sec"); s.appendChild(el("h2", "", titulo)); return s; };
  const lista = (itens) => { const u = el("ul", "cv-lista"); itens.forEach((i) => u.appendChild(el("li", "", i))); return u; };

  window.renderCV = function (raiz, cfg) {
    const d = cfg.curriculo, nome = cfg.nome.split(" ");
    raiz.textContent = "";
    raiz.classList.add("cv");
    const topo = el("header", "cv-topo");
    const h1 = el("h1", "", "");
    h1.append(el("span", "", nome[0]), el("span", "", nome.slice(1).join(" ")));
    topo.append(h1, el("p", "cv-cargo", d.cargo));
    raiz.appendChild(topo);

    const corpo = el("div", "cv-corpo");
    const principal = el("div", "cv-principal"), lado = el("aside", "cv-lado");

    const r = secao("Resumo profissional"); r.appendChild(el("p", "cv-texto", d.resumo)); principal.appendChild(r);

    const ex = secao("Experiência profissional");
    d.experiencia.forEach((e) => {
      const b = el("div", "cv-item");
      const l = el("div", "cv-linha"); l.append(el("strong", "", e.empresa), el("span", "cv-data", e.periodo));
      b.append(l); if (e.cargo) b.appendChild(el("div", "cv-papel", e.cargo)); b.appendChild(lista(e.itens)); ex.appendChild(b);
    });
    principal.appendChild(ex);

    if (d.estagio && d.estagio.length) {
      const es = secao("Estágio");
      d.estagio.forEach((e) => {
        const b = el("div", "cv-item");
        const l = el("div", "cv-linha"); l.append(el("strong", "", e.empresa), el("span", "cv-data", e.periodo));
        b.append(l, lista(e.itens)); es.appendChild(b);
      });
      principal.appendChild(es);
    }

    const fo = secao("Formação");
    d.formacao.forEach((f) => { const b = el("div", "cv-form"); b.append(el("strong", "", f.titulo), el("span", "", f.detalhe)); fo.appendChild(b); });
    principal.appendChild(fo);

    const c = secao("Contato");
    d.contato.forEach((x) => { const p = el("p", "cv-contato"); p.append(svg(x.icone), el("span", "", x.texto)); c.appendChild(p); });
    lado.appendChild(c);

    const cu = secao("Cursos complementares");
    d.cursos.forEach((f) => { const b = el("div", "cv-form"); b.append(el("strong", "", f.titulo), el("span", "", f.detalhe)); cu.appendChild(b); });
    lado.appendChild(cu);

    const co = secao("Conhecimentos");
    d.conhecimentos.forEach((g) => {
      const b = el("div", "cv-grupo"); b.appendChild(el("h3", "", g.grupo));
      const t = el("div", "cv-tags"); g.itens.forEach((i) => t.appendChild(el("span", "", i))); b.appendChild(t); co.appendChild(b);
    });
    lado.appendChild(co);

    const id = secao("Idiomas");
    d.idiomas.forEach((i) => { const p = el("p", "cv-idioma"); p.append(el("span", "", i.nome), el("em", "", i.nivel)); id.appendChild(p); });
    lado.appendChild(id);

    corpo.append(principal, lado);
    raiz.appendChild(corpo);
  };
})();
