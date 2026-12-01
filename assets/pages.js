(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ======================================================================
     updates page — tag filters
     ====================================================================== */
  function initFilters() {
    const chips = $$("[data-filter]");
    const items = $$(".log-item");
    if (!chips.length || !items.length) return;
    const empty = $("[data-log-empty]");

    const countFor = (tag) =>
      tag === "all" ? items.length : items.filter((item) => (item.dataset.tags || "").split(/\s+/).includes(tag)).length;
    chips.forEach((chip) => {
      const n = $(".n", chip);
      if (n) n.textContent = String(countFor(chip.dataset.filter));
    });

    const apply = (tag) => {
      let shown = 0;
      items.forEach((item) => {
        const tags = (item.dataset.tags || "").split(/\s+/);
        const hit = tag === "all" || tags.includes(tag);
        item.hidden = !hit;
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    };

    chips.forEach((chip) =>
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        apply(chip.dataset.filter);
      })
    );
  }

  /* ======================================================================
     status page
     ====================================================================== */
  const REL = "kaennn9/talazein-releases";
  const RELEASE_API = `https://api.github.com/repos/${REL}/releases/latest`;
  const CACHE_KEY = "telenex.release.v1";
  const CACHE_TTL = 5 * 60 * 1000;
  const REFRESH_MS = 30 * 1000;

  const svcEl = (name) => $(`[data-svc="${name}"]`);

  const setSvc = (name, state, note, meta) => {
    const el = svcEl(name);
    if (!el) return;
    el.dataset.state = state;
    if (note) $("[data-svc-note]", el).textContent = note;
    if (meta) $("[data-svc-meta]", el).textContent = meta;
  };

  const setLatency = (name, ms) => {
    const el = svcEl(name);
    if (!el) return;
    $("[data-lat]", el).textContent = ms < 0 ? "—" : `${ms} ms`;
    paintBars($(".bars", el), ms, el.dataset.state);
  };

  const setCheck = (key, state, label, time) => {
    const row = $(`[data-check="${key}"]`);
    if (!row) return;
    const st = $(".st", row);
    st.className = `st ${state}`;
    st.textContent = label;
    if (time != null) $(".t", row).textContent = time;
  };

  /* latency gauge: 18 segments lit by speed */
  const BARS = 18;
  function paintBars(host, ms, state) {
    if (!host) return;
    if (!host.children.length) {
      for (let i = 0; i < BARS; i++) host.appendChild(document.createElement("i"));
    }
    const slow = ms < 0 ? 1 : Math.min(1, Math.max(0.12, Math.log10(Math.max(ms, 1)) / 3.4));
    const power = 1 - slow;
    [...host.children].forEach((bar, i) => {
      const wave = 0.55 + 0.45 * Math.sin((i / BARS) * Math.PI * 1.6 + 0.4);
      const reach = i / BARS <= Math.max(0.15, power);
      const h = Math.round((reach ? 46 : 26) * wave * (reach ? 1 : 0.55));
      bar.style.height = `${Math.max(4, h)}px`;
      bar.style.opacity = reach ? "1" : "0.28";
    });
    if (state === "wait") host.style.opacity = "0.4";
    else host.style.opacity = "1";
  }

  const humanSize = (b) => {
    if (!b) return "—";
    const u = ["B", "KB", "MB", "GB"];
    let i = 0, n = b;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return `${n.toFixed(n >= 100 || i === 0 ? 0 : 1)} ${u[i]}`;
  };

  const timed = async (fn, timeout = 6000) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    const t0 = performance.now();
    try {
      const res = await fn(ctrl.signal);
      return { ok: true, res, ms: Math.round(performance.now() - t0) };
    } catch {
      return { ok: false, res: null, ms: -1 };
    } finally {
      clearTimeout(timer);
    }
  };

  function readCache() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (Date.now() - data.at > CACHE_TTL) return null;
      return data;
    } catch { return null; }
  }

  function writeCache(payload) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), payload })); } catch {}
  }

  let lastRelease = null;

  async function checkRelease(force) {
    if (!force) {
      const cached = readCache();
      if (cached) {
        lastRelease = cached.payload;
        return { ok: true, data: cached.payload, ms: cached.ms, cached: true };
      }
    }
    const r = await timed((signal) =>
      fetch(RELEASE_API, {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store",
        signal,
      })
    );
    if (!r.ok || !r.res.ok) return { ok: false, data: null, ms: r.ms };
    const data = await r.res.json();
    lastRelease = data;
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), ms: r.ms, payload: data }));
    } catch {}
    return { ok: true, data, ms: r.ms };
  }

  async function checkTelegram() {
    return timed(
      (signal) => fetch("https://api.telegram.org/", { mode: "no-cors", cache: "no-store", signal }),
      5000
    );
  }

  async function checkPage() {
    const url = `${location.origin}${location.pathname}?ping=${Date.now()}`;
    return timed((signal) => fetch(url, { method: "HEAD", cache: "no-store", signal }), 6000);
  }

  function overall(state, title, sub) {
    const box = $("[data-overall]");
    if (!box) return;
    box.dataset.state = state;
    $("[data-overall-title]").textContent = title;
    $("[data-overall-sub]").textContent = sub;
    const p = state === "ok" ? 100 : state === "degraded" ? 66 : 28;
    $(".orb", box).style.setProperty("--p", p);
  }

  let busy = false;
  async function runChecks(force = false) {
    if (busy) return;
    busy = true;
    const btn = $("[data-check-now]");
    if (btn) btn.classList.add("spin");
    const started = new Date();

    const [release, tg, page] = await Promise.all([
      checkRelease(force),
      checkTelegram(),
      checkPage(),
    ]);

    /* --- releases --- */
    let apkAsset = null;
    let exeAsset = null;
    if (release.ok) {
      const rel = release.data;
      const assets = new Map((rel.assets || []).map((a) => [a.name, a]));
      const apk = assets.get("telenex-android-arm64.apk");
      const exe = assets.get("telenex-setup-x64.exe");
      apkAsset = apk || null;
      exeAsset = exe || null;

      setSvc("release", "ok", `آخر إصدار ${rel.tag_name || ""}`, release.cached ? "cache" : `${release.ms} ms`);
      setLatency("release", release.cached ? -1 : release.ms);
      if (release.cached) $("[data-lat]", svcEl("release")).textContent = "cached";

      const pill = $("[data-release-pill]");
      if (pill) pill.textContent = `الإصدار ${rel.tag_name || "—"}`;

      setCheck("release", "ok", "متاح", `${release.ms} ms`);
      if (apk) setCheck("apk", "ok", `متاح · ${humanSize(apk.size)}`, apk.updated_at ? apk.updated_at.slice(0, 10) : "asset");
      else setCheck("apk", "bad", "غير موجود", "—");
      if (exe) setCheck("exe", "ok", `متاح · ${humanSize(exe.size)}`, exe.updated_at ? exe.updated_at.slice(0, 10) : "asset");
      else setCheck("exe", "bad", "غير موجود", "—");
    } else {
      setSvc("release", "bad", "مش قادر أقرا بيانات الإصدار", "offline");
      setLatency("release", -1);
      setCheck("release", "bad", "فشل", "—");
      setCheck("apk", "bad", "غير معروف", "—");
      setCheck("exe", "bad", "غير معروف", "—");
    }

    /* --- telegram network --- */
    if (tg.ok) {
      setSvc("telegram", "ok", "الوصول للشبكة تمام", `${tg.ms} ms`);
      setCheck("tg", "ok", "متاح", `${tg.ms} ms`);
    } else {
      setSvc("telegram", "warn", "الشبكة مش متاحة من المتصفح", "blocked");
      setCheck("tg", "bad", "مش متاح", "—");
    }
    setLatency("telegram", tg.ok ? tg.ms : -1);

    /* --- pages --- */
    if (page.ok) {
      setSvc("pages", "ok", "الصفحة بترد", `HTTP ${page.res.status}`);
      setCheck("page", "ok", "متاح", `${page.ms} ms`);
    } else {
      setSvc("pages", "bad", "الصفحة مش بترد", "error");
      setCheck("page", "bad", "فشل", "—");
    }
    setLatency("pages", page.ok ? page.ms : -1);

    /* --- assets --- */
    const assetsSvc = svcEl("assets");
    if (assetsSvc) {
      if (release.ok && apkAsset && exeAsset) {
        setSvc("assets", "ok", "الملفات موجودة ومطابقة", `${humanSize(apkAsset.size)} · ${humanSize(exeAsset.size)}`);
        paintBars($(".bars", assetsSvc), 45, "ok");
        $("[data-lat]", assetsSvc).textContent = "ok";
      } else if (release.ok) {
        setSvc("assets", "warn", "فيه ملف ناقص في الإصدار", "partial");
        paintBars($(".bars", assetsSvc), -1, "wait");
        $("[data-lat]", assetsSvc).textContent = "—";
      } else {
        setSvc("assets", "bad", "مش قادر أتأكد من الملفات", "unknown");
        paintBars($(".bars", assetsSvc), -1, "wait");
        $("[data-lat]", assetsSvc).textContent = "—";
      }
    }

    /* --- overall --- */
    if (release.ok && page.ok && apkAsset && exeAsset) {
      overall(
        "ok",
        "كل الأنظمة تعمل",
        "بيانات الإصدارات وملفات التحميل متاحة، والصفحة بترد طبيعي."
      );
    } else if (release.ok && page.ok) {
      overall("degraded", "ملفات الإصدار ناقصة", "الصفحة شغالة، لكن فيه ملف تحميل لسه مش منشور. جرّب تاني بعد شوية.");
    } else if (page.ok) {
      overall("degraded", "خدمة واحدة متعثرة", "الصفحة شغالة، لكن بيانات الإصدارات مش متاحة دلوقتي. التحميل من الروابط الثابتة لسه بيشتغل.");
    } else {
      overall("down", "مش قادر أفحص", "المتصفح مش قادر يوصل للخدمات. جرّب اتصال تاني أو اضغط «فحص الآن».");
    }

    $("[data-last-check]").textContent = started.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
    $("[data-last-time]").textContent = new Intl.DateTimeFormat("ar", { day: "numeric", month: "short" }).format(started);

    if (btn) btn.classList.remove("spin");
    busy = false;
    resetCountdown();
  }

  /* ---------- countdown ---------- */
  let remain = REFRESH_MS / 1000;
  let ticker = null;

  function resetCountdown() {
    remain = REFRESH_MS / 1000;
    const el = $("[data-countdown]");
    if (el) el.textContent = `${remain}s`;
  }

  function startCountdown() {
    clearInterval(ticker);
    ticker = setInterval(() => {
      remain -= 1;
      const el = $("[data-countdown]");
      if (el) el.textContent = `${Math.max(0, remain)}s`;
      if (remain <= 0) {
        clearInterval(ticker);
        runChecks(false);
      }
    }, 1000);
  }

  function initStatus() {
    if (!$("[data-overall]")) return;
    $$("[data-svc] .bars").forEach((host) => paintBars(host, -1, "wait"));
    runChecks(false).then(startCountdown);

    const btn = $("[data-check-now]");
    if (btn)
      btn.addEventListener("click", () => {
        runChecks(true).then(startCountdown);
      });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && remain <= 0) runChecks(false);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initFilters();
    initStatus();
  });
})();
