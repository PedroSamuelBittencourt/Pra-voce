(() => {
  const C = CONTENT, $ = (s, r = document) => r.querySelector(s);
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const app = $("#app"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.title = C.titulo;

  // foto com fallback gracioso se o arquivo ainda não existe
  const photo = (src, alt) => {
    const i = el("img"); i.src = src; i.alt = alt || ""; i.loading = "lazy";
    i.onerror = () => { i.remove(); };
    return i;
  };
  const frame = (cls, src, caption) => {
    const d = el("div", cls); d.dataset.nome = src.split("/").pop();
    d.append(photo(src, caption)); return d;
  };
  const poem = l => `<div class="poema reveal"><span class="fl">✿</span><p>${l.map(esc).join("<br>")}</p></div>`;

  // 1. HERO
  const h = C.hero, hs = el("section", "hero");
  hs.innerHTML = `<div class="hero-foto"></div>
    <div class="hero-txt"><p class="to hand">para ${esc(C.nomeDela)}</p><h1>${esc(h.frase)}</h1><p class="intro">${esc(h.intro)}</p>
    <a class="btn" href="#fotos">${esc(h.botao)} <span aria-hidden="true">↓</span></a></div>`;
  const hf = $(".hero-foto", hs); hf.append(frame("arco", h.foto, ""));
  hf.append(el("span", "selo hand", esc(h.selo)));
  app.append(hs);

  // 2. FOTOS
  const gs = el("section", "fotos"); gs.id = "fotos";
  gs.innerHTML = `<h2 class="reveal">${esc(C.fotosTitulo)}</h2><p class="sub hand reveal">${esc(C.fotosSub)}</p>`;
  const gal = el("div", "gal"), rot = [-4, 3, -2, 5, -5, 2], ys = [0, 22, -6, 28, 8, 34], tp = ["tape", "pin", "tape", "tape", "pin", "tape"];
  C.fotos.forEach((f, i) => {
    const p = el("figure", "pol reveal " + tp[i % 6] + (i % 5 === 2 ? " wide" : ""));
    p.style.setProperty("--r", rot[i % 6] + "deg"); p.style.setProperty("--y", ys[i % 6] + "px");
    p.append(frame("img", f.src, f.caption)); p.append(el("figcaption", "hand", esc(f.caption)));
    p.tabIndex = 0;
    const open = () => { if (!$("img", p)) return; const lb = $("#lightbox"); $("img", lb).src = f.src; $("figcaption", lb).textContent = f.caption; lb.hidden = false; };
    p.onclick = open; p.onkeydown = e => (e.key === "Enter") && open();
    gal.append(p);
  });
  gs.append(gal); app.append(gs);
  app.insertAdjacentHTML("beforeend", poem(C.poema1));

  // 3. RECADOS
  const rs = el("section", "recados");
  rs.innerHTML = `<h2 class="reveal">${esc(C.recadosTitulo)}</h2>`;
  const nl = el("div", "notes");
  C.recados.forEach((r, i) => {
    const n = el(r.oculto ? "button" : "div", "note reveal n" + (i % 4), esc(r.texto));
    if (r.oculto) n.onclick = () => { n.innerHTML = esc(r.oculto); n.classList.add("aberto"); burst(n, 6, "♥"); };
    nl.append(n);
  });
  rs.append(nl); app.append(rs);
  app.insertAdjacentHTML("beforeend", poem(C.poema2));

  // 4. BRINCADEIRAS
  const bs = el("section", "brinca");
  bs.innerHTML = `<h2 class="reveal">${esc(C.amoTitulo)}</h2>`;
  const chat = el("div", "chat reveal"); chat.tabIndex = 0;
  const hint = el("p", "hand dica", esc(C.amoDica) + " ↓");
  let k = 0;
  const next = () => {
    if (k >= C.amoFalas.length) return;
    const f = C.amoFalas[k++], b = el("div", "bolha " + f.quem, esc(f.texto));
    chat.append(b); if (k === 2 || k === C.amoFalas.length) burst(b, 5, "♥");
    if (k >= C.amoFalas.length) hint.textContent = "♥";
  };
  chat.onclick = next; chat.onkeydown = e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), next());
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { next(); o.disconnect(); } }, { threshold: .6 }).observe(chat);
  bs.append(chat, hint);

  const sd = el("div", "relatorio reveal", `<h3>${esc(C.saudade.titulo)}</h3><p>${esc(C.saudade.texto)}</p>`);
  bs.append(sd);
  const kb = el("button", "btn beijo reveal", esc(C.beijinho.botao)), km = el("p", "kmsg", "");
  kb.onclick = () => { km.textContent = C.beijinho.msg; km.classList.add("on"); burst(kb, 18, "💋♥♡"); };
  bs.append(kb, km); app.append(bs);
  app.insertAdjacentHTML("beforeend", poem(C.poema3));

  // 5. CARTA
  const c = C.carta, cs = el("section", "carta-s");
  cs.innerHTML = `<button class="envelope reveal" aria-expanded="false"><span class="lacre">♥</span><span class="hand">${esc(c.abrir)}</span></button>
    <article class="papel" hidden><p class="hand sau">${esc(c.saudacao)}</p>${c.paragrafos.map(p => `<p>${esc(p)}</p>`).join("")}
    <p class="fecho">${esc(c.fecho)}</p><p class="hand ass">${esc(c.assinatura)}<br><strong>${esc(C.meuNome)}</strong></p></article>`;
  const env = $(".envelope", cs), pap = $(".papel", cs);
  env.onclick = () => { pap.hidden = false; env.classList.add("aberto"); env.setAttribute("aria-expanded", "true"); requestAnimationFrame(() => pap.classList.add("on")); burst(env, 10, "♥"); setTimeout(() => pap.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 150); };
  app.append(cs);
  // 6. RECADINHO ESPECIAL +18
  const E = C.especial, es = el("section", "especial");
  es.innerHTML = `<button class="btn-hot reveal" aria-expanded="false">🔒 ${esc(E.botao)}</button>
    <div class="cofre" hidden><p class="hand">${esc(E.titulo)}</p>
      <form class="senha" autocomplete="off"><input type="password" inputmode="numeric" maxlength="12" placeholder="senha" aria-label="Senha"><button class="btn" type="submit">${esc(E.abrir)}</button></form>
      <p class="erro" role="alert"></p><p class="dica">${esc(E.dica)}</p></div>
    <article class="quente" hidden></article>`;
  const hb = $(".btn-hot", es), cofre = $(".cofre", es), form = $("form", es), inp = $("input", es), err = $(".erro", es), qt = $(".quente", es);
  hb.onclick = () => { cofre.hidden = !cofre.hidden; hb.setAttribute("aria-expanded", String(!cofre.hidden)); if (!cofre.hidden) inp.focus({ preventScroll: true }); };
  form.onsubmit = e => {
    e.preventDefault();
    if (inp.value.trim() === String(E.senha)) {
      qt.innerHTML = E.texto.map(t => `<p>${esc(t)}</p>`).join("") + `<p class="hand ass">${esc(E.assinatura)}</p>`;
      cofre.hidden = true; hb.textContent = "🔓 " + E.botao; qt.hidden = false;
      requestAnimationFrame(() => qt.classList.add("on")); burst(hb, 14, "♥♡"); 
      setTimeout(() => qt.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }), 150);
    } else {
      err.textContent = E.erro; inp.value = ""; form.classList.remove("tremer"); void form.offsetWidth; form.classList.add("tremer");
    }
  };
  app.append(es);
  app.append(el("footer", "", esc(C.rodape)));

  // lightbox + topo
  const lb = $("#lightbox"); lb.onclick = () => lb.hidden = true;
  addEventListener("keydown", e => e.key === "Escape" && (lb.hidden = true));
  const topo = $("#topo"); topo.onclick = () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  addEventListener("scroll", () => topo.classList.toggle("on", scrollY > 700), { passive: true });

  // revelar ao rolar
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach(e => io.observe(e));

  // corações que explodem
  function burst(from, n, chars) {
    if (reduce) return;
    const r = from.getBoundingClientRect(), cs = [...chars];
    for (let i = 0; i < n; i++) {
      const s = el("span", "burst", cs[i % cs.length]);
      s.style.left = r.left + r.width / 2 + "px"; s.style.top = r.top + r.height / 2 + "px";
      s.style.setProperty("--dx", (Math.random() - .5) * 260 + "px"); s.style.setProperty("--dy", -60 - Math.random() * 200 + "px");
      s.style.fontSize = 14 + Math.random() * 16 + "px";
      document.body.append(s); setTimeout(() => s.remove(), 1600);
    }
  }
  // corações discretos no fundo
  if (!reduce) {
    const fl = $("#floaters");
    for (let i = 0; i < 7; i++) {
      const s = el("span", "fl-h", i % 3 ? "♥" : "✦");
      s.style.left = Math.random() * 100 + "%"; s.style.animationDuration = 18 + Math.random() * 16 + "s"; s.style.animationDelay = -Math.random() * 30 + "s";
      s.style.fontSize = 10 + Math.random() * 12 + "px"; fl.append(s);
    }
  }
})();
