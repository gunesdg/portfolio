/* Sitenin çalışma mantığı. İçeriği değiştirmek için bu dosyaya dokunman gerekmez → content.js */
{
  const D = window.PORTFOLIO;
  const UI = window.UI;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const bind = name => $(`[data-bind="${name}"]`);
  const icons = () => { if (window.lucide) lucide.createIcons(); };

  /* ---------- Dil ---------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* yok say */ } }
  };
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = ["tr", "en"].includes(urlLang) ? urlLang : (store.get("lang") || D.site.defaultLang || "tr");
  if (!["tr", "en"].includes(lang)) lang = "tr";

  /* ---------- Yardımcılar ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = v => v == null ? "" : (typeof v === "object" && !Array.isArray(v)) ? (v[lang] || v.tr || v.en || "") : v;
  const mark = html => html.replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
  const tx = v => mark(esc(t(v)));
  const u = k => t(UI[k]);
  const upper = s => String(s).toLocaleUpperCase(lang === "tr" ? "tr-TR" : "en-US");
  const icon = name => `<i data-lucide="${esc(name)}"></i>`;
  const safeUrl = url => /^(https?:|mailto:|tel:|assets\/|\.\/|#)/i.test(url || "") ? url : "";
  const tags = list => (list && list.length) ? `<div class="tag-row">${list.map(x => `<span class="tag">${tx(x)}</span>`).join("")}</div>` : "";
  const fmtDate = s => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    if (!m) return tx(s);
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return esc(new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-US", { day: "numeric", month: "long", year: "numeric" }).format(d));
  };
  const readTime = html => Math.max(1, Math.round(String(html).replace(/<[^>]+>/g, " ").trim().split(/\s+/).length / 200));
  const markText = () => D.person.mark || t(D.person.name).split(/\s+/).map(w => w[0]).join("");
  const pad = n => String(n).padStart(2, "0");

  /* ---------- Sabit metinler ---------- */
  function renderStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => { el.textContent = u(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach(el => { el.innerHTML = u(el.dataset.i18nHtml); });
    $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", u(el.dataset.i18nAria)));
    $$(".lang-switch button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    setTitle();
    const meta = $('meta[name="description"]');
    if (meta) meta.content = t(D.person.lead);
    setMenuLabel();
  }
  const setTitle = (prefix = "") => {
    document.title = `${prefix ? prefix + " — " : ""}${t(D.person.name)} (${markText()}) — ${u("meta_title")}`;
  };

  /* ---------- Hero ---------- */
  function renderHero() {
    const P = D.person;
    ["mark", "mark2", "mark3"].forEach(k => { bind(k).textContent = markText(); });
    bind("brand").textContent = t(P.name);
    $(".brand").setAttribute("aria-label", `${t(P.name)} — ${lang === "tr" ? "ana sayfa" : "home"}`);
    bind("greeting").innerHTML = `${esc(u("greeting"))} ${mark(esc(upper(t(P.name))))}`;
    bind("lead").innerHTML = tx(P.lead);

    const st = bind("status");
    if (P.status) { st.hidden = false; st.querySelector("span").textContent = t(P.status); } else st.hidden = true;

    const cv = safeUrl(t(P.cv));
    ["cv", "cv2"].forEach(k => { const a = bind(k); if (cv) { a.href = cv; a.hidden = false; } else a.hidden = true; });

    const stats = [
      [D.projects.length, "stat_projects"],
      [D.certificates.length, "stat_certs"],
      [D.achievements.length, "stat_achievements"],
      [D.posts.length, "stat_posts"]
    ].filter(([n]) => n > 0);
    bind("stats").innerHTML = stats.map(([n, k]) => `<div class="stat"><b>${n}</b><span>${esc(u(k))}</span></div>`).join("");

    const [first, ...props] = P.code || [];
    bind("code").innerHTML = (first ? `<div class="code-line"><span class="violet">${esc(first[0])}</span> ${esc(first[1])} = ${esc(first[2])}</div>` : "") +
      props.map((p, i) => `<div class="code-line indent"><span class="rose">${esc(p[0])}:</span> <span class="blue">${esc(p[1])}</span>${i < props.length - 1 ? "," : ""}</div>`).join("") +
      `<div class="code-line">}; <span class="caret"></span></div><div class="window-foot"><i></i><i></i><i></i></div>`;

    const items = UI.ticker[lang] || UI.ticker.tr;
    bind("ticker").innerHTML = items.map(s => `<span>${esc(s)}</span><b>✦</b>`).join("").repeat(4);
  }

  /* ---------- Hakkımda ---------- */
  function renderAbout() {
    const P = D.person;
    const name = esc(t(P.name));
    bind("about").innerHTML = P.about.map(p => `<p>${mark(esc(t(p))).replace(name, `<span class="highlight">${name}</span>`)}</p>`).join("");
    bind("focus").innerHTML = tx(P.focus);
    bind("facts").innerHTML = (P.facts || []).map(f => `<li>${icon(f.icon)}<span>${tx(f.text)}</span></li>`).join("");
    const ph = bind("photo");
    ph.classList.toggle("has-photo", !!P.photo);
    ph.innerHTML = P.photo ? `<img src="${esc(P.photo)}" alt="${esc(t(P.name))}">` : `<span class="monogram">${esc(markText())}</span>`;
  }

  /* ---------- Özgeçmiş ---------- */
  const timeline = list => list.map(e => `
    <div class="timeline-item">
      <span class="timeline-date">${tx(e.date)}</span>
      <h4>${tx(e.title)}</h4>
      ${t(e.text) ? `<p>${tx(e.text)}</p>` : ""}
      ${e.points && e.points.length ? `<ul>${e.points.map(x => `<li>${tx(x)}</li>`).join("")}</ul>` : ""}
      ${tags(e.tags)}
    </div>`).join("");
  function renderResume() {
    bind("education").innerHTML = timeline(D.education);
    bind("experience").innerHTML = timeline(D.experience);
  }

  /* ---------- Yetenekler ---------- */
  /* Bir beceri etiketini proje teknolojileriyle eşleştirmek için anahtarlar:
     "SQL Server (T-SQL)" → ["sql server (t-sql)", "sql server", "t-sql"] */
  const techKeys = x => {
    const s = String(t(x) || "").toLocaleLowerCase("tr-TR").trim();
    const keys = new Set([s]);
    const m = /^(.*?)\s*\((.*)\)\s*$/.exec(s);
    if (m) { keys.add(m[1].trim()); m[2].split(/[,/]/).forEach(k => keys.add(k.trim())); }
    return [...keys].filter(Boolean);
  };
  const projectsUsing = tag => {
    const want = new Set(techKeys(tag));
    return D.projects.filter(p => (p.tech || []).some(x => techKeys(x).some(k => want.has(k))));
  };
  function renderSkills() {
    bind("skills").innerHTML = D.skills.map(s => {
      // skills[].projects verilmişse o sıra kullanılır; yoksa teknolojilerden otomatik bulunur.
      const used = [];
      if (Array.isArray(s.projects)) s.projects.forEach(slug => { const p = D.projects.find(x => x.slug === slug); if (p) used.push(p); });
      else (s.tags || []).forEach(tag => projectsUsing(tag).forEach(p => { if (!used.includes(p)) used.push(p); }));
      const usedHtml = used.length ? `<div class="skill-used"><span>${esc(u("skill_used_in"))}</span>${used.map(p => `<a href="#proje-${esc(p.slug)}">${tx(p.title)}</a>`).join("")}</div>` : "";
      return `
      <article class="skill-card"><h3>${tx(s.title)}</h3><p>${tx(s.text)}</p>${tags(s.tags)}${usedHtml}</article>`;
    }).join("");
  }

  /* ---------- Proje çizimleri ---------- */
  const graphSvg = `<svg class="graph-svg" viewBox="0 0 300 160" aria-hidden="true">
    <g stroke="#101128" stroke-width="2.5"><line x1="50" y1="40" x2="140" y2="30"/><line x1="50" y1="40" x2="90" y2="120"/><line x1="140" y1="30" x2="90" y2="120"/><line x1="140" y1="30" x2="230" y2="55"/><line x1="90" y1="120" x2="190" y2="125"/><line x1="230" y1="55" x2="190" y2="125"/><line x1="230" y1="55" x2="270" y2="120"/><line x1="190" y1="125" x2="270" y2="120"/></g>
    <g stroke="#101128" stroke-width="2.5"><circle cx="50" cy="40" r="15" fill="#f78ae9"/><circle cx="140" cy="30" r="15" fill="#9cf3d8"/><circle cx="90" cy="120" r="15" fill="#54d9f7"/><circle cx="230" cy="55" r="15" fill="#f78ae9"/><circle cx="190" cy="125" r="15" fill="#9cf3d8"/><circle cx="270" cy="120" r="15" fill="#7952e8"/></g></svg>`;
  const mocks = {
    web: `<div class="mock-screen" aria-hidden="true"><div class="mock-top"><i></i><i></i></div><div class="mock-content"><div class="mock-sidebar"></div><div class="mock-main"><strong></strong><span></span><span></span><div class="mock-tiles"><i></i><i></i><i></i></div></div></div></div>`,
    mobile: `<div class="mock-screen" aria-hidden="true"><div class="phone-top"></div><div class="phone-content"><b>Merhaba ✦</b><div class="bubble"></div><div class="bubble"></div><div class="bubble"></div></div></div>`,
    terminal: `<div class="mock-screen" aria-hidden="true"><div class="mock-top"><i></i><i></i></div><div class="term"><div><span class="p">$</span> git push origin main</div><div><span class="c">✓</span> build completed</div><div><span class="p">$</span> vercel --prod</div><div><span class="c">→</span> live ✦</div></div></div>`,
    data: `<div class="mock-screen" aria-hidden="true"><div class="mock-top"><i></i><i></i></div><div class="bars"><i style="height:45%"></i><i style="height:70%"></i><i style="height:35%"></i><i style="height:90%"></i><i style="height:60%"></i><i style="height:78%"></i></div><div class="bars-base"></div></div>`,
    graph: `<div class="mock-screen" aria-hidden="true"><div class="mock-top"><i></i><i></i></div>${graphSvg}</div>`,
    chat: `<div class="mock-screen" aria-hidden="true"><div class="mock-top"><i></i><i></i></div><div class="chat"><i></i><i></i><i></i><i></i></div></div>`
  };
  const visualOf = (p, i) => mocks[p.visual] ? p.visual : ["web", "mobile", "data", "terminal"][i % 4];
  const projectLinks = p => {
    const demo = safeUrl(p.links?.demo), code = safeUrl(p.links?.code), release = safeUrl(p.links?.release);
    if (!demo && !code && !release) return "";
    return `<div class="project-links">
      ${demo ? `<a class="link-btn" href="${esc(demo)}" target="_blank" rel="noopener">${icon("external-link")} ${esc(u("demo"))}</a>` : ""}
      ${release ? `<a class="link-btn" href="${esc(release)}" target="_blank" rel="noopener">${icon("download")} ${esc(u("release"))}</a>` : ""}
      ${code ? `<a class="link-btn code" href="${esc(code)}" target="_blank" rel="noopener">${icon("github")} ${esc(u("code"))}</a>` : ""}
    </div>`;
  };
  const catNames = p => (p.categories || []).filter(k => D.categories[k]).map(k => t(D.categories[k])).join(" · ");

  function projectCard(p, i) {
    const visual = visualOf(p, i);
    const img = safeUrl(p.image);
    const badge = t(p.badge) || (p.featured ? u("featured") : "");
    return `
      <article class="project-card${p.featured ? " featured" : ""}">
        <div class="project-preview preview-${visual}">
          ${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : mocks[visual]}
          ${badge ? `<span class="featured-badge">${p.featured ? icon("star") : ""} ${esc(badge)}</span>` : ""}
        </div>
        <div class="project-content">
          <div class="project-meta">${esc(catNames(p))} · ${tx(p.year)}</div>
          <h3><a href="#proje-${esc(p.slug)}">${tx(p.title)}</a></h3>
          <p>${tx(p.summary)}</p>
          ${tags(p.tech)}
          ${projectLinks(p)}
          <span class="view-link" aria-hidden="true">${esc(u("view_project"))} ${icon("arrow-right")}</span>
        </div>
      </article>`;
  }

  /* ---------- Projeler (liste) ---------- */
  let filter = "all";
  function renderFilters() {
    const used = Object.keys(D.categories).filter(k => D.projects.some(p => (p.categories || []).includes(k)));
    if (filter !== "all" && !used.includes(filter)) filter = "all";
    const count = k => D.projects.filter(p => k === "all" || (p.categories || []).includes(k)).length;
    const chip = (k, label) => `<button type="button" class="chip" data-filter="${esc(k)}" aria-pressed="${filter === k}">${esc(label)}<small>${count(k)}</small></button>`;
    bind("filters").innerHTML = used.length > 1 ? chip("all", u("filter_all")) + used.map(k => chip(k, t(D.categories[k]))).join("") : "";
  }
  function renderProjects() {
    const list = D.projects
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => filter === "all" || (p.categories || []).includes(filter))
      .sort((a, b) => (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0) || a.i - b.i);
    bind("projects").innerHTML = list.length ? list.map(({ p, i }) => projectCard(p, i)).join("") : `<div class="empty-card">${esc(u("no_projects"))}</div>`;
  }

  /* ---------- Proje detay sayfası ---------- */
  const home = $("#main");
  const page = $("#project-page");
  let currentProject = null;

  function galleryGrid(p, phone) {
    const items = (p.gallery || []).filter(g => safeUrl(g.src) && !!g.phone === phone);
    if (!items.length) return "";
    return `<div class="pp-gallery${phone ? " phones" : ""}">${items.map(g => `<figure><a href="${esc(g.src)}" target="_blank" rel="noopener"><img src="${esc(g.src)}" alt="${esc(t(g.caption) || t(p.title))}" loading="lazy"></a>${t(g.caption) ? `<figcaption>${tx(g.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`;
  }
  function renderProjectPage(slug) {
    const idx = D.projects.findIndex(x => x.slug === slug);
    const p = D.projects[idx];
    if (!p) {
      page.innerHTML = `<section class="pp-hero preview-web"><div class="shell"><a class="pp-back" href="#projeler">${icon("arrow-left")} ${esc(u("all_projects"))}</a><h1 id="pp-title">${esc(u("pp_not_found"))}</h1></div></section>`;
      return;
    }
    const visual = visualOf(p, idx);
    const img = safeUrl(p.image);
    const n = D.projects.length;
    const prev = D.projects[(idx - 1 + n) % n], next = D.projects[(idx + 1) % n];
    const demo = safeUrl(p.links?.demo), code = safeUrl(p.links?.code);
    const meta = [["pp_year", p.year], ["pp_role", p.role], ["pp_team", p.team], ["pp_context", p.context], ["pp_category", catNames(p)]].filter(([, v]) => t(v)).slice(0, 4);
    const block = (num, titleKey, body, cls = "") => `
      <article class="panel pp-block ${cls}">
        <div class="section-kicker">${pad(num)} / ${esc(upper(u(titleKey)))}</div>
        ${body}
      </article>`;
    let k = 0;
    const blocks = [
      block(++k, "pp_what", `<h2>${esc(u("pp_what"))}</h2><p>${tx(p.summary)}</p>`),
      t(p.contribution) ? block(++k, "pp_contribution", `<h2>${esc(u("pp_contribution"))}</h2><p>${tx(p.contribution)}</p>`) : "",
      (p.challenges || []).length ? block(++k, "pp_challenges", `<h2>${esc(u("pp_challenges"))}</h2><div class="pp-challenges">${p.challenges.map(c => `<div class="pp-challenge"><p><b>${esc(u("pp_problem"))}:</b> ${tx(c.problem)}</p><p><b>${esc(u("pp_solution"))}:</b> ${tx(c.solution)}</p></div>`).join("")}</div>`) : "",
      (p.highlights || []).length ? block(++k, "pp_highlights", `<h2>${esc(u("pp_highlights"))}</h2><ul class="pp-list">${p.highlights.map((h, j) => `<li><span class="n">${j + 1}</span><span>${tx(h)}</span></li>`).join("")}</ul>`) : "",
      (p.gallery || []).filter(g => safeUrl(g.src)).length ? block(++k, "pp_gallery", `<h2>${esc(u("pp_gallery"))}</h2>${galleryGrid(p, true)}${galleryGrid(p, false)}`) : "",
      t(p.result) ? block(++k, "pp_result", `<h2>${icon("trophy")} ${esc(u("pp_result"))}</h2><p>${tx(p.result)}</p>`, "result") : ""
    ].join("");
    const mini = (q, label) => {
      const qi = D.projects.indexOf(q);
      return `<div><span class="pp-nav-label">${esc(label)}</span>${projectCard(q, qi)}</div>`;
    };

    page.innerHTML = `
      <section class="pp-hero preview-${visual}" aria-labelledby="pp-title">
        <div class="shell pp-hero-grid">
          <div>
            <a class="pp-back" href="#projeler">${icon("arrow-left")} ${esc(u("all_projects"))}</a>
            <div class="section-kicker">${esc(u("pp_kicker"))} ${pad(idx + 1)} / ${pad(n)} · ${esc(upper(catNames(p)))}</div>
            <h1 id="pp-title">${tx(p.title)}</h1>
            ${t(p.subtitle) ? `<p class="pp-sub">${tx(p.subtitle)}</p>` : ""}
            ${(demo || code) ? `<div class="hero-actions">
              ${code ? `<a class="button dark" href="${esc(code)}" target="_blank" rel="noopener">${icon("github")} ${esc(u("code"))}</a>` : ""}
              ${demo ? `<a class="button primary" href="${esc(demo)}" target="_blank" rel="noopener">${esc(u("demo"))} ${icon("arrow-up-right")}</a>` : ""}
            </div>` : ""}
          </div>
          <div class="pp-art ${visual}">
            ${img ? `<img src="${esc(img)}" alt="${esc(t(p.title))}">` : mocks[visual]}
            ${t(p.badge) ? `<div class="art-sticker sticker-top">${esc(t(p.badge))}</div>` : ""}
          </div>
        </div>
      </section>
      <div class="ticker" aria-hidden="true"><div class="ticker-inner">${(p.tech || []).map(x => `<span>${esc(String(t(x)).toUpperCase())}</span><b>✦</b>`).join("").repeat(Math.max(3, Math.ceil(12 / Math.max(1, (p.tech || []).length))))}</div></div>
      <section class="section cream-section">
        <div class="shell">
          ${meta.length ? `<div class="pp-meta">${meta.map(([key, v]) => `<div class="stat"><span>${esc(u(key))}</span><b>${tx(v)}</b></div>`).join("")}</div>` : ""}
          <div class="pp-grid">
            <div class="pp-main">${blocks}</div>
            <aside class="pp-side">
              <div class="resume-card">
                <div class="card-heading">${icon("layers")}<h3>${esc(u("pp_stack"))}</h3></div>
                ${tags(p.tech)}
              </div>
              <div class="resume-card">
                <div class="card-heading">${icon("link")}<h3>${esc(u("pp_links"))}</h3></div>
                ${projectLinks(p) || `<p class="pp-note">${esc(u("pp_no_links"))}</p>`}
              </div>
            </aside>
          </div>
        </div>
      </section>
      ${n > 1 ? `<section class="section projects-section pp-more" aria-labelledby="pp-more-title">
        <div class="shell">
          <div class="section-head"><div><div class="section-kicker">${esc(upper(u("pp_more")))}</div><h2 id="pp-more-title">${esc(u("pp_more_title"))}</h2></div></div>
          <div class="projects-grid">${mini(prev, u("pp_prev"))}${next !== prev ? mini(next, u("pp_next")) : ""}</div>
          <div class="pp-more-actions"><a class="button secondary" href="#projeler">${icon("layout-grid")} ${esc(u("all_projects"))}</a></div>
        </div>
      </section>` : ""}`;
    setTitle(t(p.title));
  }

  function showProject(slug) {
    const changed = currentProject !== slug;
    currentProject = slug;
    renderProjectPage(slug);
    home.hidden = true;
    page.hidden = false;
    icons();
    if (changed) { window.scrollTo({ top: 0, behavior: "instant" }); page.focus({ preventScroll: true }); }
  }
  function showHome(targetId) {
    const wasProject = currentProject !== null;
    currentProject = null;
    page.hidden = true;
    page.innerHTML = "";
    home.hidden = false;
    setTitle();
    if (wasProject) {
      const el = targetId && document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: "instant" }); else window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  /* ---------- Başarılar ---------- */
  function renderAchievements() {
    bind("achievements").innerHTML = D.achievements.map(a => {
      const proj = a.project && D.projects.find(p => p.slug === a.project);
      return `
      <article class="ach-card">
        <div class="ach-icon">${icon(a.icon || "trophy")}</div>
        <div>
          <div class="ach-top"><span class="kind">${esc(t(UI.kinds[a.kind] || UI.kinds.event))}</span><span class="ach-date">${tx(a.date)}</span></div>
          <h3>${tx(a.title)}</h3>
          <p>${tx(a.text)}</p>
          ${t(a.result) ? `<span class="ach-result">${tx(a.result)}</span>` : ""}
          ${(proj || a.cert) ? `<div class="ach-links">
            ${proj ? `<a class="read-more" href="#proje-${esc(proj.slug)}">${esc(u("see_project"))}: ${tx(proj.title)} ${icon("arrow-right")}</a>` : ""}
            ${a.cert && D.certificates.some(c => c.id === a.cert) ? `<button type="button" class="read-more" data-cert="${esc(a.cert)}">${esc(u("view_cert"))} ${icon("image")}</button>` : ""}
          </div>` : ""}
        </div>
      </article>`;
    }).join("");
  }

  /* ---------- Sertifikalar ---------- */
  let certFilter = "all";
  const groups = D.certGroups || {};
  function renderCertFilters() {
    const used = Object.keys(groups).filter(k => D.certificates.some(c => c.group === k));
    if (certFilter !== "all" && !used.includes(certFilter)) certFilter = "all";
    const count = k => D.certificates.filter(c => k === "all" || c.group === k).length;
    const chip = (k, label) => `<button type="button" class="chip" data-cert-filter="${esc(k)}" aria-pressed="${certFilter === k}">${esc(label)}<small>${count(k)}</small></button>`;
    bind("cert-filters").innerHTML = used.length > 1 ? chip("all", u("filter_all")) + used.map(k => chip(k, t(groups[k]))).join("") : "";
  }
  const certMeta = c => [t(c.issuer), t(c.date)].filter(Boolean).map(x => mark(esc(x))).join(" · ");
  function renderCerts() {
    const list = D.certificates.filter(c => certFilter === "all" || c.group === certFilter);
    bind("certs").innerHTML = list.map(c => {
      const docs = (c.docs || []).filter(d => safeUrl(d.image));
      const first = docs[0];
      const url = safeUrl((c.docs || []).find(d => safeUrl(d.url))?.url || c.url);
      const meta = certMeta(c);
      return `
      <article class="cert-card${first ? " has-doc" : ""}">
        <div class="cert-top">${icon(c.icon || "award")}${first ? `<span class="cert-thumb" aria-hidden="true"><img src="${esc(first.image)}" alt="" loading="lazy"></span>` : ""}</div>
        <h3>${first ? `<button type="button" data-cert="${esc(c.id)}">${tx(c.title)}</button>` : tx(c.title)}</h3>
        ${meta ? `<p>${meta}</p>` : ""}
        <div class="cert-bottom"><span>${tx(c.topic)}</span><span class="cert-actions">
          ${first ? `<span class="cert-view" aria-hidden="true">${icon("image")} ${esc(u("view_cert"))}</span>` : ""}
          ${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(u("verify"))} ${icon("arrow-up-right")}</a>` : ""}
        </span></div>
      </article>`;
    }).join("");
  }

  /* ---------- Sertifika görüntüleyici ---------- */
  const certModal = $("#cert-modal");
  let openCert = null, openDoc = 0, certReturn = null;
  function renderCertModal() {
    const c = D.certificates.find(x => x.id === openCert);
    if (!c) return;
    const docs = (c.docs || []).filter(d => safeUrl(d.image));
    const d = docs[openDoc] || docs[0];
    bind("cert-kicker").textContent = upper(t(groups[c.group]) || u("nav_certs"));
    bind("cert-title").innerHTML = tx(c.title);
    bind("cert-tabs").innerHTML = docs.length > 1 ? docs.map((x, i) => `<button type="button" class="chip" data-doc="${i}" aria-pressed="${i === openDoc}">${tx(x.label)}</button>`).join("") : "";
    bind("cert-figure").innerHTML = d ? `<img src="${esc(d.image)}" alt="${esc(t(c.title))} — ${esc(t(d.label) || u("cert_alt"))}">` : "";
    const facts = [["cert_issuer", c.issuer], ["cert_date", c.date], ["cert_number", c.number]].filter(([, v]) => t(v));
    const url = d && safeUrl(d.url);
    bind("cert-info").innerHTML = `
      ${t(c.note) ? `<p class="cert-note">${tx(c.note)}</p>` : ""}
      <dl class="cert-facts">${facts.map(([k, v]) => `<div><dt>${esc(u(k))}</dt><dd>${tx(v)}</dd></div>`).join("")}</dl>
      ${url ? `<a class="button primary" href="${esc(url)}" target="_blank" rel="noopener">${icon("badge-check")} ${esc(u("verify_long"))} ${icon("arrow-up-right")}</a>` : `<p class="pp-note">${esc(u("no_verify"))}</p>`}`;
    icons();
  }
  function showCert(id) {
    if (!D.certificates.some(x => x.id === id && (x.docs || []).some(d => safeUrl(d.image)))) return;
    certReturn = document.activeElement;
    openCert = id; openDoc = 0;
    renderCertModal();
    certModal.hidden = false;
    document.body.style.overflow = "hidden";
    $(".cert-dialog").focus();
  }
  function hideCert() {
    if (certModal.hidden) return;
    certModal.hidden = true;
    openCert = null;
    if (reader.hidden) document.body.style.overflow = "";
    if (certReturn && certReturn.focus) certReturn.focus({ preventScroll: true });
  }

  /* ---------- Blog ---------- */
  const sortedPosts = () => [...D.posts].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  function renderPosts() {
    const posts = sortedPosts();
    bind("posts").innerHTML = posts.length ? posts.map(p => `
      <a class="post-card" href="#yazi-${esc(p.slug)}" data-slug="${esc(p.slug)}">
        <div class="post-band"></div>
        <div class="post-body">
          <div class="post-meta">${fmtDate(p.date)} · ${readTime(t(p.body))} ${esc(u("min_read"))}</div>
          <h3>${tx(p.title)}</h3>
          <p>${tx(p.excerpt)}</p>
          ${tags(p.tags)}
          <span class="read-more">${esc(u("read_more"))} ${icon("arrow-right")}</span>
        </div>
      </a>`).join("") : `<div class="empty-card">${esc(u("no_posts"))}</div>`;
  }

  const reader = $("#reader");
  let lastSlug = null;
  function openPost(slug) {
    const p = D.posts.find(x => x.slug === slug);
    lastSlug = slug;
    bind("reader").innerHTML = p ? `
      <div class="post-meta">${fmtDate(p.date)} · ${readTime(t(p.body))} ${esc(u("min_read"))}</div>
      <h1 id="reader-title">${tx(p.title)}</h1>
      <p class="lede">${tx(p.excerpt)}</p>
      <div class="prose">${t(p.body)}</div>
      <div class="reader-foot">${tags(p.tags)}</div>` : `<h1 id="reader-title">${esc(u("not_found"))}</h1>`;
    if (reader.hidden) {
      reader.hidden = false;
      document.body.style.overflow = "hidden";
      $("[data-close-reader]").focus();
    }
    reader.scrollTop = 0;
    if (p) setTitle(t(p.title));
    icons();
  }
  function closePost() {
    if (reader.hidden) return;
    reader.hidden = true;
    document.body.style.overflow = "";
    setTitle();
    const card = $(`.post-card[data-slug="${CSS.escape(lastSlug || "")}"]`);
    if (card) card.focus({ preventScroll: true });
  }

  /* ---------- Yönlendirme ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("proje-")) { closePost(); showProject(h.slice(6)); return; }
    if (h.startsWith("yazi-")) { if (currentProject) showHome(); openPost(h.slice(5)); return; }
    closePost();
    showHome(h);
  }
  $("[data-close-reader]").addEventListener("click", () => { location.hash = "blog"; });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!certModal.hidden) { hideCert(); return; }
    if (!reader.hidden) location.hash = "blog";
  });
  window.addEventListener("hashchange", route);

  /* ---------- İletişim & alt bilgi ---------- */
  function renderContact() {
    bind("contact").innerHTML = D.contact.map(c => {
      const href = safeUrl(c.href);
      const inner = `${icon(c.icon)} ${tx(c.label)}`;
      return href ? `<a class="contact-item" href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>` : `<span class="contact-item">${inner}</span>`;
    }).join("");
    bind("footer-name").textContent = upper(t(D.person.name));
    bind("footer-role").textContent = t(D.person.role);
    bind("year").textContent = new Date().getFullYear();
  }

  /* ---------- Menü ---------- */
  const menuButton = $("#menu-toggle");
  const navLinks = $("#nav-links");
  function setMenuLabel() { menuButton.setAttribute("aria-label", u(navLinks.classList.contains("open") ? "menu_close" : "menu_open")); }
  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    setMenuLabel();
  });
  navLinks.addEventListener("click", e => {
    if (!e.target.closest("a")) return;
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    setMenuLabel();
  });

  /* ---------- Etkileşimler ---------- */
  document.addEventListener("click", e => {
    const certBtn = e.target.closest("[data-cert]");
    if (certBtn) { showCert(certBtn.dataset.cert); return; }
    const card = e.target.closest(".cert-card.has-doc");
    if (card && !e.target.closest("a")) { card.querySelector("[data-cert]").click(); return; }
    if (e.target.closest("[data-close-cert]")) { hideCert(); return; }
    const docTab = e.target.closest("[data-doc]");
    if (docTab) { openDoc = +docTab.dataset.doc; renderCertModal(); return; }
    const cchip = e.target.closest("[data-cert-filter]");
    if (cchip) { certFilter = cchip.dataset.certFilter; renderCertFilters(); renderCerts(); icons(); return; }
    const chip = e.target.closest("[data-filter]");
    if (chip) { filter = chip.dataset.filter; renderFilters(); renderProjects(); icons(); return; }
    const lb = e.target.closest(".lang-switch button");
    if (lb && lb.dataset.lang !== lang) { lang = lb.dataset.lang; store.set("lang", lang); renderAll(); }
  });

  /* ---------- Başlat ---------- */
  function applyBlogVisibility() {
    const off = D.showBlog === false;
    const sec = document.getElementById("blog");
    if (sec) sec.hidden = off;
    document.querySelectorAll('a[href="#blog"]').forEach(a => { a.hidden = off; });
  }

  function renderAll() {
    applyBlogVisibility();
    renderStatic(); renderHero(); renderAbout(); renderResume(); renderSkills();
    renderFilters(); renderProjects(); renderAchievements(); renderCertFilters(); renderCerts(); renderPosts(); renderContact();
    if (currentProject) renderProjectPage(currentProject);
    if (!reader.hidden && lastSlug) openPost(lastSlug);
    if (openCert) renderCertModal();
    icons();
  }
  /* ---------- CV indirme ----------
     Kendi alan adında normal bağlantı olarak çalışır. Claude önizlemesinde
     tarayıcı indirmeye izin vermediği için platformun indirme özelliği kullanılır. */
  let downloads = null;
  if (window.claude && typeof window.claude.use === "function") {
    window.claude.use("downloads").then(x => { downloads = x; }).catch(() => {});
  }
  document.addEventListener("click", async e => {
    const a = e.target.closest('[data-bind="cv"], [data-bind="cv2"]');
    if (!a || !downloads) return;
    e.preventDefault();
    try {
      const res = await fetch(a.getAttribute("href"));
      if (!res.ok) throw new Error(res.status);
      const blob = await res.blob();
      await downloads.save({ filename: a.getAttribute("href").split("/").pop(), data: blob });
    } catch (err) {
      if (!err || err.code !== "declined") {
        a.setAttribute("title", u("cv_error"));
        a.animate?.([{ transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "none" }], { duration: 240 });
      }
    }
  });

  renderAll();
  route();
}
