(() => {
  const REL = "kaennn9/talazein-releases";
  const API = `https://api.github.com/repos/${REL}/releases/latest`;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const humanSize = (bytes) => {
    if (!bytes && bytes !== 0) return "—";
    const u = ["B", "KB", "MB", "GB"];
    let i = 0, n = bytes;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return `${n.toFixed(n >= 100 || i === 0 ? 0 : 1)} ${u[i]}`;
  };

  const humanDate = (iso) => {
    if (!iso) return "—";
    try {
      return new Intl.DateTimeFormat("ar", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
    } catch { return iso.slice(0, 10); }
  };

  /* ---------- release data ---------- */
  async function loadRelease() {
    const buttons = $$("[data-asset]");
    try {
      const res = await fetch(API, { headers: { Accept: "application/vnd.github+json" }, cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const rel = await res.json();
      const assets = new Map((rel.assets || []).map((a) => [a.name, a]));

      $$("[data-version]").forEach((el) => (el.textContent = rel.tag_name || "—"));
      $$("[data-date]").forEach((el) => (el.textContent = humanDate(rel.published_at)));
      $$("[data-date-wrap]").forEach((el) => (el.hidden = false));
      $$("[data-release-link]").forEach((el) => (el.href = rel.html_url));
      const state = $("[data-release-state]");
      if (state) { state.textContent = "متاح"; state.classList.add("ok"); }

      buttons.forEach((btn) => {
        const asset = assets.get(btn.dataset.asset);
        if (!asset) return;
        btn.href = asset.browser_download_url;
        const size = $("[data-size]", btn);
        if (size) size.textContent = humanSize(asset.size);
      });
      document.documentElement.dataset.release = rel.tag_name || "";
    } catch (e) {
      /* GitHub API unavailable or rate limited — stable links keep working. */
      document.documentElement.dataset.release = "";
    }
  }

  /* ---------- service status ---------- */
  const setStatus = (name, state, meta) => {
    $$(`[data-service="${name}"]`).forEach((el) => {
      el.classList.remove("ok", "warn", "bad");
      if (state) el.classList.add(state);
      const m = $(".meta", el);
      if (m && meta) m.textContent = meta;
    });
  };

  const ping = async (url, opts = {}) => {
    const t = performance.now();
    try {
      await fetch(url, { cache: "no-store", ...opts });
      return Math.round(performance.now() - t);
    } catch {
      return -1;
    }
  };

  async function checkServices() {
    const gh = await ping("https://api.github.com/rate_limit");
    setStatus("github", gh >= 0 ? "ok" : "bad", gh >= 0 ? `${gh} ms` : "غير متاح");

    const tg = await ping("https://api.telegram.org/", { mode: "no-cors" });
    setStatus("telegram", tg >= 0 ? "ok" : "bad", tg >= 0 ? `${tg} ms` : "غير متاح");

    const page = await ping(`${location.origin}${location.pathname}?ping=${Date.now()}`, { method: "HEAD" });
    setStatus("pages", page >= 0 ? "ok" : "warn", page >= 0 ? `${page} ms` : "تحقق محلي");

    setStatus("sign", "ok", "ثابت");
  }

  /* ---------- shell behaviour ---------- */
  function initNav() {
    const nav = $("[data-nav]");
    const btn = $("[data-nav-toggle]");
    if (!nav || !btn) return;
    const close = () => {
      nav.dataset.open = "false";
      btn.setAttribute("aria-expanded", "false");
    };
    btn.addEventListener("click", () => {
      const open = nav.dataset.open !== "true";
      nav.dataset.open = String(open);
      btn.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-links a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("click", (e) => {
      if (nav.dataset.open === "true" && !nav.contains(e.target)) close();
    });
    addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  function initProgress() {
    const bar = $("[data-progress]");
    if (!bar) return;
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initTotop() {
    const btn = $("[data-totop]");
    if (!btn) return;
    const onScroll = () => btn.classList.toggle("show", scrollY > 620);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    btn.addEventListener("click", () => {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  function initOS() {
    const ua = navigator.userAgent || "";
    const hint = $("[data-os-hint]");
    if (/Android/i.test(ua)) {
      document.body.dataset.os = "android";
      if (hint) {
        hint.innerHTML = "الأنسب لجهازك: <b>Android</b> — حمّل ملف APK";
        hint.hidden = false;
      }
    } else if (/Windows/i.test(ua)) {
      document.body.dataset.os = "windows";
      if (hint) {
        hint.innerHTML = "الأنسب لجهازك: <b>Windows</b> — حمّل ملف Setup";
        hint.hidden = false;
      }
    }
  }

  function initSpy() {
    const links = $$(".nav-links a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map();
    links.forEach((a) => {
      const el = $(a.getAttribute("href"));
      if (el) map.set(el, a);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.remove("active"));
        const a = map.get(e.target);
        if (a) a.classList.add("active");
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    map.forEach((_, el) => io.observe(el));
  }

  /* ---------- motion ---------- */
  function initReveal() {
    const items = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  function initPointer() {
    if (matchMedia("(pointer: coarse)").matches) return;
    $$(".card, .btn").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  function initTilt() {
    if (matchMedia("(pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-2px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
  }

  function initYear() {
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initReveal();
    initPointer();
    initTilt();
    initYear();
    initNav();
    initProgress();
    initTotop();
    initOS();
    initSpy();
    if ($("[data-asset]")) loadRelease();
    if ($("[data-service]")) checkServices();
    const refresh = $("[data-refresh]");
    if (refresh) refresh.addEventListener("click", (e) => { e.preventDefault(); checkServices(); });
  });
})();
