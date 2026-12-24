/* =============================================================
   Genestate e-Sports — 共有スクリプト
   ・Hero のパーティクル背景（両ページ）
   ・チームページのデータ描画（要素が無いページでは自動スキップ）
   ・ヘッダー/ナビ/スクロール出現アニメ
   ============================================================= */

(function () {
  "use strict";

  const D = window.SITE_DATA || {};
  const $ = (sel) => document.querySelector(sel);

  /* ---------- SVG アイコン ---------- */
  const ICONS = {
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.4 8.5L23 22h-6.9l-5.4-7-6.2 7H1.4l7.9-9L1 2h7.1l4.9 6.4L18.9 2Zm-2.4 18h1.9L7.6 4H5.6l10.9 16Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.4-.4-5c-.2-.9-.9-1.6-1.8-1.8C19.2 5 12 5 12 5s-7.2 0-8.8.2c-.9.2-1.6.9-1.8 1.8C1 8.6 1 12 1 12s0 3.4.4 5c.2.9.9 1.6 1.8 1.8 1.6.2 8.8.2 8.8.2s7.2 0 8.8-.2c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-5 .4-5ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z"/></svg>',
    twitch: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 2 3 6v13h4v3h3l3-3h4l5-5V2H4Zm16 9-3 3h-4l-3 3v-3H7V4h13v7ZM16 6h-2v5h2V6Zm-5 0H9v5h2V6Z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4.5A18 18 0 0 0 15.5 3l-.3.5a13 13 0 0 1 3.9 2 12.5 12.5 0 0 0-11 0 13 13 0 0 1 3.9-2L11.5 3A18 18 0 0 0 7 4.5C3.5 9.5 2.7 14.4 3.1 19.3A18 18 0 0 0 8.5 22l1.1-1.7a11 11 0 0 1-1.8-.9l.4-.3a13 13 0 0 0 11.1 0l.4.3c-.6.4-1.2.6-1.8.9L19 22a18 18 0 0 0 5.4-2.7c.5-5.6-.8-10.5-4.4-14.8ZM9.5 16c-.9 0-1.6-.8-1.6-1.8S8.6 12.4 9.5 12.4s1.6.8 1.6 1.8S10.4 16 9.5 16Zm5 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8S15.4 16 14.5 16Z"/></svg>',
  };
  const icon = (name) => ICONS[name] || "";

  /* ---------- Team: 基本情報 ---------- */
  function renderTeam() {
    const t = D.team || {};
    if ($("#statFounded") && t.founded) $("#statFounded").textContent = t.founded;
    if ($("#statRegion") && t.region) $("#statRegion").textContent = t.region;
    if ($("#statMembers")) $("#statMembers").textContent = (D.members || []).length || "—";
  }

  /* ---------- Team: メンバー（未取得の項目は非表示）---------- */
  function renderMembers() {
    const grid = $("#memberGrid");
    if (!grid) return;
    const list = D.members || [];
    grid.innerHTML = list
      .map((m, i) => {
        const idx = String(i + 1).padStart(2, "0");
        const socials = Object.entries(m.socials || {})
          .filter(([k, v]) => ICONS[k] && v && v !== "#")
          .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${k}">${icon(k)}</a>`)
          .join("");
        const initial = (m.name || "?").charAt(0).toUpperCase();
        const hasImg = !!m.image;
        const rolePill = m.role ? `<span class="member-role">${m.role}</span>` : "";
        const rows = [];
        if (m.game) rows.push(`<div class="mrow"><dt>TITLE</dt><dd>${m.game}</dd></div>`);
        if (m.role) rows.push(`<div class="mrow"><dt>ROLE</dt><dd>${m.role}</dd></div>`);
        if (m.playstyle) rows.push(`<div class="mrow"><dt>STYLE</dt><dd>${m.playstyle}</dd></div>`);
        if (Array.isArray(m.achievements) && m.achievements.length)
          rows.push(`<div class="mrow"><dt>RESULTS</dt><dd>${m.achievements.join("<br>")}</dd></div>`);
        const detail = (rows.length || m.message)
          ? `<div class="member-detail">${rows.join("")}${m.message ? `<p class="member-message">${m.message}</p>` : ""}</div>`
          : "";
        const photo = hasImg
          ? `<img src="${m.image}" alt="${m.name}" loading="lazy"
                  onerror="this.closest('.member-card').classList.add('no-img')">
             <div class="member-fallback"><span class="member-initial">${initial}</span></div>`
          : `<div class="member-fallback"><span class="member-initial">${initial}</span></div>`;
        return `
          <article class="member-card ${hasImg ? "" : "no-img"}" data-reveal>
            <div class="member-photo">
              <span class="member-index">${idx}</span>
              ${rolePill}
              ${photo}
              <span class="member-accent-bar"></span>
            </div>
            <div class="member-foot">
              <div class="member-id"><span class="member-name">${m.name || ""}</span><span class="member-kana">${m.kana || ""}</span></div>
              ${socials ? `<div class="member-socials">${socials}</div>` : ""}
            </div>
            ${detail}
          </article>`;
      })
      .join("");
  }

  /* ---------- Team: ニュース（確定情報のみ）---------- */
  function renderNews() {
    const box = $("#newsList");
    if (!box) return;
    const list = D.news || [];
    if (!list.length) {
      box.innerHTML = `<div class="empty-note">現在、公開中のお知らせはありません。最新情報が決まり次第、こちらに掲載します。</div>`;
      return;
    }
    box.innerHTML = list
      .map(
        (n) => `
          <div class="news-item" data-reveal>
            <time class="news-date">${n.date || ""}</time>
            <span class="news-tag">${n.category || n.tag || "NEWS"}</span>
            <div><div class="news-title">${n.title || ""}</div><div class="news-body">${n.body || ""}</div></div>
          </div>`
      )
      .join("");
  }

  /* ---------- Team: スポンサー（承認・ロゴ受領済みのみ表示）---------- */
  function renderSponsors() {
    const list = (D.sponsors || []).filter((s) => s && s.public && s.logo);
    const strip = $("#sponsorStrip");
    const stripList = $("#sponsorStripList");
    const grid = $("#sponsorGrid");
    if (!list.length) {
      if (strip) strip.style.display = "none";
      if (grid) grid.style.display = "none";
      return;
    }
    const cell = (s, cls) => {
      const img = `<img src="${s.logo}" alt="${s.name || ""}" loading="lazy">`;
      return s.url
        ? `<${cls==='li'?'li':'div'} class="sp"><a href="${s.url}" target="_blank" rel="noopener">${img}</a></${cls==='li'?'li':'div'}>`
        : `<${cls==='li'?'li':'div'} class="sp">${img}</${cls==='li'?'li':'div'}>`;
    };
    if (strip && stripList) { stripList.innerHTML = list.map((s) => cell(s, "li")).join(""); strip.style.display = ""; }
    if (grid) { grid.innerHTML = list.map((s) => cell(s, "div")).join(""); grid.style.display = ""; }
  }

  /* ---------- SNS（設定済みのみ・contact/footer共通）---------- */
  function renderSocials() {
    const html = (D.socials || [])
      .filter((s) => s && s.url && s.url !== "#")
      .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${icon(s.icon)}<span>${s.label || ""}</span></a></li>`)
      .join("");
    ["#socialRow", "#socialRowFooter"].forEach((sel) => {
      const el = $(sel);
      if (el) { el.innerHTML = html; el.style.display = html ? "" : "none"; }
    });
  }

  /* ---------- Team: お問い合わせ ---------- */
  function renderContact() {
    const c = D.contact || {};
    if ($("#contactBtn") && c.email) $("#contactBtn").href = "mailto:" + c.email;
    renderSocials();
  }

  /* ---------- 共通 UI ---------- */
  function initUI() {
    const header = $("#siteHeader");
    const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const toggle = $("#navToggle");
    const nav = $("#nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
    }
    document.querySelectorAll("#year").forEach((y) => (y.textContent = new Date().getFullYear()));
  }

  /* ---------- スクロール出現 ---------- */
  function initReveal() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    targets.forEach((t) => io.observe(t));
  }

  /* ---------- Hero パーティクル（上品なダスト） ---------- */
  function initParticles() {
    const canvas = document.getElementById("heroParticles");
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d", { alpha: true });
    let w, h, dpr, particles, raf, tick = 0, last = 0, running = false;
    const COLORS = [[233, 229, 220], [233, 229, 220], [201, 162, 75]];
    const LINK = 140, FPS = 34, FRAME = 1000 / FPS;
    const mouse = { x: -9999, y: -9999 };

    const sprites = COLORS.map((c) => {
      const s = 64, off = document.createElement("canvas");
      off.width = off.height = s;
      const o = off.getContext("2d");
      const g = o.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},1)`);
      g.addColorStop(0.25, `rgba(${c[0]},${c[1]},${c[2]},0.55)`);
      g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      o.fillStyle = g; o.fillRect(0, 0, s, s);
      return off;
    });

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.max(1, w * dpr); canvas.height = Math.max(1, h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function build() {
      const count = Math.min(58, Math.round((w * h) / 24000));
      particles = Array.from({ length: count }, () => {
        const big = Math.random() < 0.1;
        return {
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
          base: big ? Math.random() * 1.6 + 1.8 : Math.random() * 1 + 0.7,
          big, ph: Math.random() * Math.PI * 2, ci: (Math.random() * COLORS.length) | 0,
        };
      });
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (now - last < FRAME) return;
      last = now; tick += 0.03;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const a = 1 - d2 / (LINK * LINK);
            ctx.strokeStyle = `rgba(233,229,220,${a * 0.07})`;
            ctx.lineWidth = a * 0.8;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        const mdx = p.x - mouse.x, mdy = p.y - mouse.y, md = mdx * mdx + mdy * mdy;
        if (md < 110 * 110) {
          const inv = 1 / Math.sqrt(md || 1), f = (1 - md / (110 * 110)) * 0.5;
          p.x += mdx * inv * f; p.y += mdy * inv * f;
        }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const r = p.base * (1 + Math.sin(tick + p.ph) * 0.18), g = (p.big ? 4 : 2.6) * r;
        ctx.globalAlpha = p.big ? 0.55 : 0.4;
        ctx.drawImage(sprites[p.ci], p.x - g, p.y - g, g * 2, g * 2);
      }
      ctx.globalAlpha = 1;
    }
    function startA() { if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
    function stopA() { running = false; cancelAnimationFrame(raf); }

    size(); build();
    if (reduce) { last = -99999; frame(performance.now()); stopA(); return; }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? startA() : stopA())), { threshold: 0.01 }).observe(canvas);
    } else startA();
    document.addEventListener("visibilitychange", () => (document.hidden ? stopA() : startA()));
    const hero = canvas.closest(".hero") || canvas;
    hero.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
    }, { passive: true });
    hero.addEventListener("pointerleave", () => { mouse.x = -9999; mouse.y = -9999; });
    let t;
    window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { size(); build(); }, 200); });
  }

  /* ---------- 起動 ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderTeam();
    renderMembers();
    renderNews();
    renderSponsors();
    renderContact();
    initUI();
    initParticles();
    initReveal();
  });
})();
