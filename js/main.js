/* ============================================================
   Portfólio — Leandro Luiz de Oliveira
   JavaScript sem dependências.
   ============================================================ */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const DICT = window.I18N || {};
  const PROJECTS = window.PROJECTS || [];
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = store.get("lo-lang") === "en" ? "en" : "pt";
  const t = (key) => (DICT[lang] && DICT[lang][key]) ?? (DICT.pt && DICT.pt[key]) ?? key;

  /* ---------- Ícones ---------- */
  const ICON = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>'
  };

  /* ---------- Redes sociais (só aparecem se configuradas) ---------- */
  function renderSocials() {
    const items = [];
    if (CFG.github) items.push(`<li><a class="chip" href="${esc(CFG.github)}" target="_blank" rel="noopener">${ICON.github}GitHub</a></li>`);
    if (CFG.linkedin) items.push(`<li><a class="chip" href="${esc(CFG.linkedin)}" target="_blank" rel="noopener">${ICON.linkedin}LinkedIn</a></li>`);
    const pro = items.slice();
    items.push(`<li><a class="chip" href="mailto:${esc(CFG.email)}">${ICON.mail}Email</a></li>`);
    items.push(`<li><a class="chip" href="https://wa.me/${esc(CFG.whatsapp)}" target="_blank" rel="noopener" data-whatsapp>${ICON.wa}WhatsApp</a></li>`);
    $$("[data-socials]").forEach((ul) => {
      const list = ul.dataset.socials === "pro" ? pro : items;
      ul.innerHTML = list.join("");
      ul.hidden = list.length === 0;
    });
  }

  /* ---------- Projetos ---------- */
  function visual(p, i) {
    if (p.image) {
      return `<div class="pcard__media"><img src="${esc(p.image)}" alt="${esc(t("projects.preview"))}: ${esc(p.title[lang])}" loading="lazy" /></div>`;
    }
    if (p.visual === "rag") {
      return `
      <div class="pcard__media pcard__media--rag" aria-hidden="true">
        <div class="rag">
          <div class="rag__docs"><span class="rag__pdf">PDF</span><span class="rag__pdf">PDF</span><span class="rag__pdf">PDF</span></div>
          <div class="flow"><span>Chunks</span><i></i><span>Embeddings</span><i></i><span>LLM</span></div>
          <div class="rag__q"><span class="ln" style="width:62%"></span></div>
          <div class="rag__a">
            <span class="ln" style="width:90%"></span><span class="ln" style="width:76%"></span><span class="ln" style="width:52%"></span>
            <span class="rag__src"><svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/></svg>${esc(t("projects.source"))}: documento.pdf — p. 4</span>
          </div>
        </div>
      </div>`;
    }
    if (p.featured) {
      return `
      <div class="pcard__media pcard__media--chat" aria-hidden="true">
        <div class="chat">
          <div class="chat__head"><span class="chat__avatar">${ICON.wa}</span><span><b>WhatsApp</b><small>Node.js · AI</small></span></div>
          <div class="chat__body">
            <div class="bubble bubble--in"><span class="ln" style="width:70%"></span><span class="ln" style="width:45%"></span><em>${esc(t("projects.chatIn"))}</em></div>
            <div class="flow"><span>WhatsApp</span><i></i><span>Node.js</span><i></i><span>AI</span></div>
            <div class="bubble bubble--out"><span class="ln" style="width:82%"></span><span class="ln" style="width:64%"></span><span class="ln" style="width:38%"></span><em>${esc(t("projects.chatOut"))}</em></div>
            <div class="typing"><i></i><i></i><i></i></div>
          </div>
        </div>
      </div>`;
    }
    let host = "";
    try { host = p.demo ? new URL(p.demo).host : ""; } catch (e) {}
    return `
      <div class="pcard__media pcard__media--mock v${(i % 3) + 1}" aria-hidden="true">
        <div class="mock">
          <div class="mock__bar"><i></i><i></i><i></i><span>${esc(host || p.id + ".html")}</span></div>
          <div class="mock__page">
            <div class="mock__nav"><b></b><span></span><span></span><span></span></div>
            <div class="mock__hero"><span class="mock__h"></span><span class="mock__h mock__h--s"></span><span class="mock__btn"></span></div>
            <div class="mock__grid"><span></span><span></span><span></span></div>
          </div>
        </div>
        <span class="mock__num">${String(i).padStart(2, "0")}</span>
      </div>`;
  }

  function renderProjects() {
    const wrap = $("[data-projects]");
    if (!wrap) return;
    let n = 0;
    let f = 0;
    wrap.innerHTML = PROJECTS.map((p) => {
      n += 1;
      const flip = p.featured && (f++ % 2 === 1);
      const goal = p.goal && p.goal[lang];
      const feats = (p.features && p.features[lang]) || [];
      const links = [
        p.demo ? `<a class="pill pill--solid pill--sm" href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(t("projects.view"))}<span class="pill__arrow" aria-hidden="true">${ICON.ext}</span></a>` : "",
        p.code ? `<a class="pill pill--sm" href="${esc(p.code)}" target="_blank" rel="noopener">${ICON.code}${esc(t("projects.code"))}</a>` : ""
      ].join("");
      return `
      <article class="pcard ${p.featured ? "pcard--featured" : ""} ${flip ? "pcard--flip" : ""} reveal" data-glow>
        ${visual(p, n)}
        <div class="pcard__body">
          <p class="pcard__type mono">${p.featured ? `<span class="badge">★ ${esc(t("projects.featured"))}</span>` : ""}${esc(p.type[lang])}</p>
          <h3 class="pcard__title">${esc(p.title[lang])}</h3>
          <p class="pcard__desc">${esc(p.description[lang])}</p>
          ${goal ? `<div class="pcard__block"><h4>${esc(t("projects.goal"))}</h4><p>${esc(goal)}</p></div>` : ""}
          ${feats.length ? `<div class="pcard__block"><h4>${esc(t("projects.features"))}</h4><ul class="pcard__feats">${feats.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>` : ""}
          <div class="pcard__block"><h4 class="sr-only">${esc(t("projects.tech"))}</h4><ul class="tags">${p.tech.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          ${links ? `<div class="pcard__links">${links}</div>` : ""}
        </div>
      </article>`;
    }).join("");
    observeReveal($$(".reveal", wrap));
    bindGlow($$("[data-glow]", wrap));
  }

  /* ---------- Idioma ---------- */
  function applyLang(next) {
    lang = next;
    root.lang = lang === "en" ? "en" : "pt-PT";
    store.set("lo-lang", lang);

    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
    document.title = t("meta.title");
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.description"));

    $$(".lang__btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    // Mensagem pré-preenchida no WhatsApp
    const wa = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(t("contact.waText"))}`;
    $$("[data-whatsapp]").forEach((a) => (a.href = wa));

    renderProjects();
  }

  /* ---------- Tema ---------- */
  function initTheme() {
    const btn = $(".theme-toggle");
    btn && btn.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      store.set("lo-theme", next);
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", next === "light" ? "#f3f2ee" : "#0a0a0c");
    });
  }

  /* ---------- Navegação ---------- */
  function initNav() {
    const header = $(".nav");
    const burger = $(".nav__burger");
    const menu = $("#nav-menu");

    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const close = () => {
      document.body.classList.remove("menu-open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", t("menu"));
    };
    burger.addEventListener("click", () => {
      const open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? t("menuClose") : t("menu"));
    });
    $$("a", menu).forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => e.key === "Escape" && close());

    // Link ativo conforme a secção visível
    const links = $$("a[href^='#']", menu);
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.removeAttribute("aria-current"));
          const a = map.get(en.target.id);
          a && a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); s && io.observe(s); });

    $$(".lang__btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  }

  /* ---------- Animações de entrada ---------- */
  const revealIO = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;
  function observeReveal(els) {
    els.forEach((el) => (revealIO ? revealIO.observe(el) : el.classList.add("is-in")));
  }

  /* ---------- Brilho que segue o cursor nos cartões ---------- */
  function bindGlow(els) {
    if (!window.matchMedia("(hover: hover)").matches) return;
    els.forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- CV ---------- */
  function initCV() {
    $$("[data-cv]").forEach((a) => {
      a.href = CFG.cvUrl || "#";
      if (!CFG.cvUrl) a.hidden = true;
    });
  }

  /* ---------- Formulário de contacto ---------- */
  function initForm() {
    const form = $("[data-contact-form]");
    if (!form) return;
    const status = $(".form__status", form);
    const btn = $("button[type=submit]", form);
    const btnLabel = $("[data-i18n]", btn);
    const setStatus = (msg, type) => { status.textContent = msg; status.dataset.type = type || ""; };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (data._gotcha) return; // spam
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "");
      $$("input[required], textarea[required]", form).forEach((f) => {
        const bad = !f.value.trim() || (f.type === "email" && !emailOk);
        f.setAttribute("aria-invalid", String(bad));
      });
      if (!data.name?.trim() || !emailOk || !data.message?.trim()) {
        setStatus(t("form.invalid"), "error");
        return;
      }
      const subject = data.subject?.trim() || t("form.defaultSubject");

      // Sem endpoint configurado: abre o email do visitante já preenchido
      if (!CFG.formEndpoint) {
        const body = `${data.message}\n\n— ${data.name} (${data.email})`;
        setStatus(t("form.mailto"), "ok");
        window.location.href = `mailto:${CFG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return;
      }

      btn.disabled = true;
      btnLabel.textContent = t("form.sending");
      try {
        const res = await fetch(CFG.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ name: data.name, email: data.email, subject, message: data.message, _subject: subject })
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        setStatus(t("form.ok"), "ok");
      } catch (err) {
        setStatus(t("form.err"), "error");
      } finally {
        btn.disabled = false;
        btnLabel.textContent = t("form.send");
      }
    });
  }

  /* ---------- Arranque ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    renderSocials();
    initCV();
    initTheme();
    initNav();
    initForm();
    applyLang(lang);
    observeReveal($$(".reveal"));
    bindGlow($$(".skill"));
    root.classList.add("js-ready");
  });
})();
