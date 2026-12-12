(function () {
  const C = window.CONFIG;
  const $ = (s) => document.querySelector(s);
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const NS = "http://www.w3.org/2000/svg";
  const MARCAS = {"instagram": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "github": "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"};
  const LINHA = {
    curriculo: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    ext: '<path d="M7 17L17 7M8 7h9v9"/>',
  };
  const svg = (nome, preenchido) => {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    s.innerHTML = preenchido ? '<path d="' + MARCAS[nome] + '"/>' : LINHA[nome];
    return s;
  };
  const CORES = { instagram: "#e1306c", tiktok: "#111", github: "#161b22", curriculo: "#1d4ed8" };

  let toastT;
  function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), 1800); }

  /* ---------- página ---------- */
  document.title = C.nome;
  const partes = C.nome.split(" ");
  const h1 = $("#nome"); h1.append(el("span", "", partes[0]), el("span", "", partes.slice(1).join(" ")));
  $("#marca").textContent = partes.map((p) => p[0]).slice(0, 2).join("");
  $("#titulo").textContent = C.titulo; $("#resumo").textContent = C.resumo;
  $("#assinatura").textContent = C.nome; $("#ano").textContent = new Date().getFullYear();
  C.servicos.forEach((s) => { const g = el("div"); g.append(el("dt", "", s.titulo), el("dd", "", s.texto)); $("#servicos").appendChild(g); });

  const em = $("#copiar");
  if (C.email) {
    em.append(document.createTextNode(C.email), el("small", "", "Copiar"));
    em.addEventListener("click", async () => { try { await navigator.clipboard.writeText(C.email); toast("E-mail copiado"); } catch (e) { location.href = "mailto:" + C.email; } });
  } else em.remove();

  function linha(id, titulo, sub, abrir) {
    const li = el("li"), b = el("button", "linha-rede"); b.type = "button";
    const ic = el("span", "icone i-" + id); ic.appendChild(id === "curriculo" ? svg("curriculo") : svg(id, true));
    if (id === "curriculo") ic.classList.add("linha");
    const tx = el("span", "rede-txt"); tx.append(el("strong", "", titulo), el("span", "", sub));
    const ch = svg("chevron"); ch.setAttribute("class", "chevron");
    b.append(ic, tx, ch); b.addEventListener("click", () => abrir(b)); li.appendChild(b); $("#listaRedes").appendChild(li);
  }
  C.redes.forEach((r) => linha(r.id, r.titulo, "@" + r.usuario, (b) => abrirPainel(r, b)));
  linha("curriculo", "Currículo", "Ver a folha e baixar o PDF", (b) => abrirCV(b));

  /* ---------- abrir e fechar ---------- */
  let ativo = null, retorno = null;
  const veu = $("#veu");
  function mostrar(n, comVeu) {
    n.hidden = false; if (comVeu) veu.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => { n.classList.add("on"); if (comVeu) veu.classList.add("on"); }));
    document.body.classList.add("travado"); ativo = n;
    const f = n.querySelector("[data-fechar]"); if (f) f.focus({ preventScroll: true });
  }
  function fechar() {
    if (!ativo) return; const n = ativo; ativo = null;
    n.classList.remove("on"); veu.classList.remove("on");
    setTimeout(() => { if (ativo !== n) { n.hidden = true; if (!ativo) veu.hidden = true; } }, reduzir ? 0 : 420);
    document.body.classList.remove("travado"); if (retorno) retorno.focus({ preventScroll: true });
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
  document.addEventListener("click", (e) => { if (e.target.closest("[data-fechar]")) fechar(); });
  veu.addEventListener("click", fechar);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") fechar();
    if (e.key === "Tab" && ativo) {
      const f = [...ativo.querySelectorAll("a[href],button:not([disabled])")].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const p = f[0], u = f[f.length - 1];
      if (e.shiftKey && document.activeElement === p) { e.preventDefault(); u.focus(); }
      else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); }
    }
  });

  /* ---------- painel de perfil ---------- */
  const fmt = (n) => (typeof n === "number" ? n.toLocaleString("pt-BR") : n);
  const iniciais = (n) => n.split(" ").map((p) => p[0]).slice(0, 2).join("");
  function numeros(lista) {
    const v = lista.filter((x) => x[1] !== "" && x[1] != null); if (!v.length) return null;
    const d = el("div", "numeros"); v.forEach(([r, n]) => { const c = el("div"); c.append(el("strong", "", fmt(n)), el("span", "", r)); d.appendChild(c); }); return d;
  }
  function avatar(r, url) {
    const a = el("div", "avatar"), src = url || r.avatar;
    if (src) { const i = el("img"); i.src = src; i.alt = "Foto de " + r.nome; i.onerror = () => { i.remove(); a.textContent = iniciais(r.nome); }; a.appendChild(i); }
    else a.textContent = iniciais(r.nome);
    return a;
  }
  function abrirPainel(r, origem) {
    retorno = origem; const corpo = $("#painelCorpo"); corpo.textContent = "";
    $("#painel").style.setProperty("--cor", CORES[r.id] || "#161b22"); $("#painel").style.setProperty("--capa", r.id === "instagram" ? "radial-gradient(circle at 25% 130%,#ffd200 0%,#ff6a00 26%,#ff0069 52%,#d300c5 76%,#7638fa 100%)" : r.id === "tiktok" ? "linear-gradient(100deg,#25f4ee,#000 45%,#fe2c55)" : "");
    corpo.appendChild(el("div", "capa"));
    const topo = el("div", "perfil"); topo.append(avatar(r), el("span", "selo", r.titulo)); corpo.appendChild(topo);
    const h = el("h2", "", r.nome); h.id = "painelTitulo"; corpo.append(h, el("p", "usuario", "@" + r.usuario));
    const bio = el("p", "bio", r.bio || ""); if (r.bio) corpo.appendChild(bio);
    const nums = r.id === "github" ? null : numeros([["publicações", r.posts], ["seguidores", r.seguidores], ["seguindo", r.seguindo]]);
    if (nums) corpo.appendChild(nums);
    const ab = el("a", "btn btn-azul"); ab.href = r.url; ab.target = "_blank"; ab.rel = "noopener";
    ab.append(document.createTextNode("Abrir perfil no " + r.titulo), svg("ext")); corpo.appendChild(ab);
    if (r.id === "github") github(r, corpo, topo, h, bio, ab);
    else embutir(r, corpo);
    history.replaceState(null, "", "#" + r.id);
    mostrar($("#painel"), true);
  }
  /* perfil real do Instagram e do TikTok (embed oficial; precisa de internet e perfil público) */
  function embutir(r, corpo) {
    const box = el("div", "embed"); box.appendChild(el("p", "carregando", "Carregando perfil..."));
    corpo.appendChild(box);
    if (r.id === "instagram") {
      const f = el("iframe"); f.src = "https://www.instagram.com/" + r.usuario + "/embed"; f.title = "Perfil de " + r.usuario + " no Instagram";
      f.loading = "lazy"; f.setAttribute("allowtransparency", "true"); f.scrolling = "no"; f.className = "embed-ig";
      f.addEventListener("load", () => { const c = box.querySelector(".carregando"); if (c) c.remove(); });
      box.appendChild(f);
    } else {
      const q = el("blockquote", "tiktok-embed"); q.setAttribute("cite", r.url); q.setAttribute("data-unique-id", r.usuario); q.setAttribute("data-embed-type", "creator");
      q.style.cssText = "max-width:780px;min-width:288px;margin:0";
      const sec = el("section"); const a = el("a", "", "@" + r.usuario); a.href = r.url; a.target = "_blank"; a.rel = "noopener"; sec.appendChild(a); q.appendChild(sec); box.appendChild(q);
      const old = document.getElementById("tt-embed"); if (old) old.remove();
      const sc = el("script"); sc.id = "tt-embed"; sc.async = true; sc.src = "https://www.tiktok.com/embed.js"; document.body.appendChild(sc);
      setTimeout(() => { const c = box.querySelector(".carregando"); if (c) c.remove(); }, 4000);
    }
  }
  async function github(r, corpo, topo, h, bio, ab) {
    const ld = el("p", "carregando", "Carregando dados do GitHub..."); corpo.appendChild(ld);
    try {
      const [u, rs] = await Promise.all([
        fetch("https://api.github.com/users/" + r.usuario).then((x) => { if (!x.ok) throw 0; return x.json(); }),
        fetch("https://api.github.com/users/" + r.usuario + "/repos?sort=updated&per_page=6").then((x) => (x.ok ? x.json() : [])),
      ]);
      ld.remove();
      topo.firstChild.replaceWith(avatar(r, u.avatar_url));
      if (u.name) h.textContent = u.name;
      const b = u.bio || r.bio;
      if (b) { bio.textContent = b; if (!bio.isConnected) corpo.insertBefore(bio, ab); }
      const n = numeros([["repositórios", u.public_repos], ["seguidores", u.followers], ["seguindo", u.following]]);
      if (n) corpo.insertBefore(n, ab);
      const lista = (rs || []).filter((x) => !x.fork);
      if (lista.length) {
        corpo.appendChild(el("p", "sub", "Repositórios recentes"));
        const w = el("div", "repos");
        lista.forEach((x) => {
          const a = el("a"); a.href = x.html_url; a.target = "_blank"; a.rel = "noopener";
          a.append(el("strong", "", x.name));
          if (x.description) a.appendChild(el("span", "", x.description));
          const m = [x.language, x.stargazers_count ? x.stargazers_count + " estrelas" : ""].filter(Boolean).join(", ");
          if (m) a.appendChild(el("em", "", m));
          w.appendChild(a);
        });
        corpo.appendChild(w);
      } else corpo.appendChild(el("p", "aviso", "Nenhum repositório público ainda."));
    } catch (e) { ld.textContent = "Não foi possível carregar os dados do GitHub agora. O botão acima abre o perfil."; }
  }

  /* ---------- currículo em 3D ---------- */
  const visor = $("#visor"), palco = $("#palco"), folha = $("#folha");
  let montado = false, rx = 0, ry = 0, arrasto = null;
  function ajustar() {
    const s = Math.min((innerWidth - 32) / 794, (innerHeight - 150) / 1123, 1.15);
    visor.style.setProperty("--s", Math.max(s, 0.2).toFixed(4));
  }
  function inclinar(x, y, bx) {
    folha.style.setProperty("--rx", x.toFixed(2) + "deg"); folha.style.setProperty("--ry", y.toFixed(2) + "deg");
    folha.style.setProperty("--bx", bx.toFixed(1) + "%");
  }
  function abrirCV(origem) {
    retorno = origem;
    if (!montado) { window.renderCV($("#cv"), C); $("#baixar").href = C.curriculo.pdf; montado = true; }
    ajustar(); rx = 0; ry = 0; inclinar(0, 0, 50);
    history.replaceState(null, "", "#curriculo");
    mostrar(visor, false);
  }
  addEventListener("resize", () => { if (ativo === visor) ajustar(); });
  palco.addEventListener("pointermove", (e) => {
    if (reduzir) return;
    const r = palco.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
    if (arrasto) {
      ry = Math.max(-60, Math.min(60, ry + (e.clientX - arrasto.x) * 0.35));
      rx = Math.max(-35, Math.min(35, rx - (e.clientY - arrasto.y) * 0.25));
      arrasto = { x: e.clientX, y: e.clientY }; inclinar(rx, ry, nx * 100);
    } else if (e.pointerType === "mouse") { rx = (0.5 - ny) * 14; ry = (nx - 0.5) * 22; inclinar(rx, ry, nx * 100); }
  });
  palco.addEventListener("pointerdown", (e) => { if (e.target.closest(".folha")) { arrasto = { x: e.clientX, y: e.clientY }; palco.classList.add("arrastando"); palco.setPointerCapture(e.pointerId); } });
  const solta = () => { arrasto = null; palco.classList.remove("arrastando"); };
  palco.addEventListener("pointerup", solta); palco.addEventListener("pointercancel", solta);
  palco.addEventListener("dblclick", () => { rx = 0; ry = 0; inclinar(0, 0, 50); });
  palco.addEventListener("click", (e) => { if (!e.target.closest(".folha")) fechar(); });

  /* ---------- link direto (#github, #curriculo) ---------- */
  const h0 = location.hash.slice(1);
  if (h0 === "curriculo") abrirCV($("#listaRedes li:last-child button"));
  else { const r = C.redes.find((x) => x.id === h0); if (r) abrirPainel(r, $("#listaRedes button")); }
})();
