/* Gallery functions — ဒီဖိုင်ကို ပုံမှန်ပြင်စရာမလိုပါ */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  // Site info
  document.title = `${SITE.brand} — ${SITE.tagline}`;
  $("#tagline").textContent = SITE.tagline;
  $("#location").textContent = `BASED IN ${SITE.location.toUpperCase()}`;
  const mail = $("#email"); mail.href = `mailto:${SITE.email}`; mail.textContent = `${SITE.email}  ↗`;
  const ig = $("#instagram"); ig.href = SITE.instagram;
  $("#year").textContent = new Date().getFullYear();
  $("#hero-img").src = IMAGES.hero;
  $("#about-img").src = IMAGES.about;

  // Portfolio
  const gallery = $("#gallery"), filterBar = $("#filters");
  let active = "all", visible = [], current = 0;

  const cats = [...new Set(PHOTOS.map(p => p.category))];
  ["all", ...cats].forEach(c => {
    const b = el("button", c === "all" ? "active" : "", c === "all" ? "All work" : c);
    b.dataset.filter = c;
    b.addEventListener("click", () => setFilter(c));
    filterBar.append(b);
  });

  PHOTOS.forEach((p, i) => {
    const card = el("button", `photo ${p.shape || ["tall", "wide", "square"][i % 3]}`);
    card.type = "button"; card.dataset.category = p.category;
    const img = el("img"); img.src = p.image; img.alt = `${p.title} — ${p.category}`; img.loading = "lazy";
    img.addEventListener("error", () => img.classList.add("missing"));
    card.append(img, el("span", "", `${String(i + 1).padStart(2, "0")}  ${p.title.toUpperCase()} · ${p.category.toUpperCase()}`));
    card.addEventListener("click", () => openAt(visible.indexOf(p)));
    p._card = card; gallery.append(card);
  });

  function setFilter(c) {
    active = c;
    [...filterBar.children].forEach(b => b.classList.toggle("active", b.dataset.filter === c));
    PHOTOS.forEach(p => p._card.hidden = c !== "all" && p.category !== c);
    visible = PHOTOS.filter(p => !p._card.hidden);
    $("#empty").hidden = visible.length > 0;
  }
  visible = PHOTOS.slice();

  // Collections
  const colWrap = $("#collections-grid");
  COLLECTIONS.forEach(c => {
    const n = PHOTOS.filter(p => p.category === c.name).length;
    const a = el("a", "collection"); a.href = "#portfolio";
    a.append(el("h3", "", c.name), el("p", "", c.note), el("small", "", n ? `${n} PHOTO${n > 1 ? "S" : ""}` : "COMING SOON"));
    a.addEventListener("click", () => setFilter(n ? c.name : "all"));
    colWrap.append(a);
  });

  // Journal
  const jWrap = $("#journal-grid");
  JOURNAL.forEach(j => {
    const art = el("article", "entry"), img = el("img"); img.src = j.image; img.alt = ""; img.loading = "lazy";
    img.addEventListener("error", () => img.classList.add("missing"));
    art.append(img, el("small", "", j.date), el("h3", "", j.title), el("p", "", j.text));
    jWrap.append(art);
  });

  // Lightbox
  const box = $(".lightbox"), big = $("img", box), cap = $("figcaption span", box), meta = $("figcaption small", box);
  function openAt(i) {
    if (!visible.length) return;
    current = (i + visible.length) % visible.length;
    const p = visible[current];
    big.src = p.image; big.alt = p.title; cap.textContent = p.title;
    meta.textContent = [p.place, p.year].filter(Boolean).join(" · ").toUpperCase();
    box.classList.add("open"); box.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    $(".close", box).focus();
  }
  function close() { box.classList.remove("open"); box.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  $(".close", box).onclick = close;
  $(".prev", box).onclick = () => openAt(current - 1);
  $(".next", box).onclick = () => openAt(current + 1);
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") openAt(current - 1);
    if (e.key === "ArrowRight") openAt(current + 1);
  });
})();
