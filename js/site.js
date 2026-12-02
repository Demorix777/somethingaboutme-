/* ============================================================
   Demorix777 — поведение сайта: язык, рендер контента, музыка,
   лайтбокс, статистика, звук клика.
   ============================================================ */
(function () {
  "use strict";

  var C = window.SiteContent;
  var lang = "ru";
  var data = null;
  var tracks = [];
  var images = [];
  var audio = null;
  var musicOn = false;
  var currentTrack = 0;
  var liveStats = null;
  var steamMode = "offline", steamGame = null, steamLast = null;

  var FLAGS = { ru: "Русский", en: "English", es: "Español" };

  function $(id) { return document.getElementById(id); }
  function t(key) { return C.text(lang, key); }

  /* Ссылка на файл: assets/…, data:… или http(s)://. Всё остальное
     (случайные буквы в поле) не рендерим, чтобы не было битых картинок. */
  function isMedia(v) {
    var s = String(v || "").trim();
    if (!s) return false;
    if (/^data:(image|audio)\//i.test(s)) return true;
    if (/^assets\/[^\s]+$/i.test(s)) return true;
    return /^https?:\/\//i.test(s);
  }
  function isHttpLink(v) { return /^https?:\/\//i.test(String(v || "").trim()); }

  /* ---------------- язык ---------------- */
  function applyTexts() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.dataset.i18n);
      if (v) el.innerHTML = v;
    });
    if ($("autoNote")) $("autoNote").textContent = t("autoNote");
    document.querySelectorAll(".stat-note").forEach(function (el) { el.textContent = t("noteUpdated"); });
  }

  function applyEmoji() {
    var e = data.emoji || {};
    if ($("brandEmoji")) $("brandEmoji").innerHTML = e.brand || "";
    if ($("musicEmoji")) $("musicEmoji").innerHTML = e.music || "";
    document.querySelectorAll("[data-emoji]").forEach(function (el) {
      var v = (e.stats || {})[el.dataset.emoji] || "";
      el.innerHTML = v ? v + " " : "";
    });
    var k = e.kickers || {};
    ["story", "gallery", "projects", "stats"].forEach(function (name) {
      var el = $("kicker" + name.charAt(0).toUpperCase() + name.slice(1));
      if (el) el.innerHTML = k[name] ? k[name] + " " : "";
    });
  }

  function renderSocial() {
    var host = $("socialGrid");
    if (!host) return;
    host.innerHTML = "";
    (data.social || []).forEach(function (s) {
      if (!s || !isHttpLink(s.url)) return;
      var a = document.createElement("a");
      a.className = "matte rounded-xl px-4 py-3 text-center text-sm hover:border-ambermute/60";
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = (s.emoji ? s.emoji + " " : "") + (s.label || s.url);
      host.appendChild(a);
    });
  }

  function renderTimeline() {
    var host = $("timelineList");
    if (!host) return;
    host.innerHTML = "";
    (data.timeline || []).forEach(function (item) {
      var art = document.createElement("article");
      art.className = "reveal relative";
      var dotColor = item.dot === "blue" ? "bg-slateblue" : (item.dot === "wine" ? "bg-wine" : "bg-ambermute");
      var title = (item.title && (item.title[lang] || item.title.ru)) || "";
      var text = (item.text && (item.text[lang] || item.text.ru)) || "";
      art.innerHTML =
        '<span class="absolute -left-[31px] top-2 h-5 w-5 rounded-full border-4 border-coal ' + dotColor + '"></span>' +
        '<p class="text-xs text-stone-500"></p>' +
        '<h3 class="mt-2 text-xl"></h3>' +
        '<p class="mt-3 leading-7 text-stone-400"></p>';
      art.children[1].textContent = item.date || "";
      art.children[2].textContent = title;
      art.children[3].textContent = text;
      host.appendChild(art);
    });
  }

  function renderGallery() {
    var host = $("galleryGrid");
    if (!host) return;
    var list = (data.gallery || []).filter(function (g) { return g && isMedia(g.src); });
    images = list.map(function (g) { return g.src; });
    host.innerHTML = "";
    list.forEach(function (g, i) {
      var size = g.size || "normal";
      var cls = "gallery-card group relative overflow-hidden rounded-2xl text-left";
      if (size === "big") cls += " col-span-2 row-span-2";
      if (size === "tall") cls += " row-span-2";
      if (size === "wide") cls += " col-span-2";
      var b = document.createElement("button");
      b.className = cls;
      b.dataset.image = g.src;
      b.dataset.index = String(i);
      b.innerHTML = '<img class="h-full w-full object-cover" alt="">' +
        '<span class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 p-4 text-sm"></span>';
      var img = b.querySelector("img");
      img.src = g.src;
      img.alt = g.alt || "";
      img.loading = i > 1 ? "lazy" : "eager";
      img.onerror = function () {
        var ph = document.createElement("div");
        ph.style.cssText = "display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#16161c;color:#6f6a62;font-size:12px;letter-spacing:.05em";
        ph.textContent = "фото не открылось";
        if (img.parentNode) img.parentNode.replaceChild(ph, img);
      };
      var cap = b.querySelector("span");
      cap.textContent = (g.cap && (g.cap[lang] || g.cap.ru)) || "";
      if (i === 0) cap.setAttribute("data-i18n", "photoGas");
      if (size === "big") cap.className = "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 p-5 text-lg";
      b.onclick = function () { openLightbox(i); };
      host.appendChild(b);
    });
  }

  var projectList = [];

  /* kind: game|site|app|mod, status: live|wip|local — подписи берём из texts */
  function projectLabel(prefix, value) {
    if (!value) return "";
    var key = prefix + value.charAt(0).toUpperCase() + value.slice(1);
    return t(key) || value;
  }

  function renderProjects() {
    var host = $("projectsGrid");
    if (!host) return;
    host.innerHTML = "";
    projectList = (data.projects || []).filter(function (p) {
      return p && p.name;
    });
    projectList.forEach(function (p, i) {
      var card = document.createElement("div");
      card.className = "project-card matte";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", p.name + " — " + t("projectDetails"));

      var shot = document.createElement("div");
      shot.className = "pc-shot";
      var img = document.createElement("img");
      img.alt = p.name;
      img.loading = i > 2 ? "lazy" : "eager";
      if (isMedia(p.thumb)) img.src = p.thumb;
      img.onerror = function () {
        shot.style.background = "linear-gradient(135deg,#1d1d25,#101015)";
        if (img.parentNode) img.parentNode.removeChild(img);
      };
      shot.appendChild(img);

      var badge = document.createElement("span");
      badge.className = "pc-badge";
      badge.textContent = projectLabel("kind", p.kind || "site");
      shot.appendChild(badge);

      var body = document.createElement("div");
      body.className = "pc-body";
      var nm = document.createElement("p");
      nm.className = "pc-name";
      nm.textContent = p.name;
      body.appendChild(nm);
      var tag = (p.tag && (p.tag[lang] || p.tag.ru)) || "";
      if (tag) {
        var tg = document.createElement("p");
        tg.className = "pc-tag";
        tg.textContent = tag;
        body.appendChild(tg);
      }
      var hint = (p.hint && (p.hint[lang] || p.hint.ru)) || "";
      if (hint) {
        var hn = document.createElement("p");
        hn.className = "pc-note";
        hn.textContent = hint;
        body.appendChild(hn);
      }
      var go = document.createElement("span");
      go.className = "pc-go";
      go.textContent = t("projectDetails") + " →";
      body.appendChild(go);

      card.appendChild(shot);
      card.appendChild(body);
      card.onclick = function () { openProject(i); };
      card.onkeydown = function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") { e.preventDefault(); openProject(i); }
      };
      host.appendChild(card);
    });
    if (!projectList.length) {
      var sec = $("projects");
      if (sec) sec.style.display = "none";
    }
  }

  function pmLink(text, href, ghost) {
    var a = document.createElement("a");
    a.className = "pm-btn" + (ghost ? " ghost" : "");
    a.href = String(href).trim();
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = text;
    return a;
  }

  function openProject(i) {
    var p = projectList[i];
    var m = $("projectModal");
    if (!p || !m) return;

    var img = $("pmImage");
    if (img) {
      img.src = isMedia(p.thumb) ? p.thumb : "";
      img.alt = p.name;
    }
    var meta = $("pmMeta");
    meta.innerHTML = "";
    [projectLabel("kind", p.kind || "site"), projectLabel("status", p.status || "local"), p.year || ""].forEach(function (v) {
      if (!v) return;
      var s = document.createElement("span");
      s.textContent = v;
      meta.appendChild(s);
    });
    $("pmName").textContent = p.name;
    $("pmTag").textContent = (p.tag && (p.tag[lang] || p.tag.ru)) || "";
    $("pmDesc").textContent = (p.desc && (p.desc[lang] || p.desc.ru)) || "";

    var ul = $("pmFeatures");
    ul.innerHTML = "";
    ((p.features && (p.features[lang] || p.features.ru)) || []).forEach(function (f) {
      var li = document.createElement("li");
      li.textContent = f;
      ul.appendChild(li);
    });

    var hint = (p.hint && (p.hint[lang] || p.hint.ru)) || "";
    var hintEl = $("pmHint");
    hintEl.textContent = hint;
    hintEl.style.display = hint ? "" : "none";

    var acts = $("pmActions");
    acts.innerHTML = "";
    if (isHttpLink(p.site)) acts.appendChild(pmLink(t("projectOpenSite") + " →", p.site, false));
    if (p.download && isHttpLink(p.download.url)) {
      var dlText = t("projectDownload") +
        (p.download.size ? " · " + p.download.size : "") +
        (p.download.os ? " · " + p.download.os : "");
      var dl = pmLink(dlText, p.download.url, !isHttpLink(p.site));
      dl.setAttribute("download", "");
      acts.appendChild(dl);
    }
    if (isHttpLink(p.repo)) acts.appendChild(pmLink(t("projectRepo"), p.repo, true));
    if (!acts.children.length) {
      var note = document.createElement("p");
      note.className = "pm-note";
      note.textContent = t("projectNoSite");
      acts.appendChild(note);
    }

    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if ($("pmClose")) $("pmClose").focus();
  }

  function closeProject() {
    var m = $("projectModal");
    if (!m || !m.classList.contains("open")) return;
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderEvents() {
    var banner = $("eventBanner");
    if (!banner) return;
    var ev = (data.events || []).filter(function (e) { return e && e.active; })[0];
    if (!ev) { banner.classList.remove("on"); return; }
    banner.classList.add("on");
    $("eventEmoji").innerHTML = ev.emoji || "";
    $("eventText").textContent = (ev.text && (ev.text[lang] || ev.text.ru)) || "";
    var link = $("eventLink");
    if (isHttpLink(ev.url)) {
      link.style.display = "inline";
      link.href = ev.url;
      link.textContent = "→";
    } else {
      link.style.display = "none";
    }
  }

  function applySettings() {
    var s = data.settings || {};
    if (s.siteTitle) document.title = s.siteTitle;
    if (s.siteDescription) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", s.siteDescription);
    }
    var hero = $("heroImage");
    if (hero) {
      var def = (C.DEFAULTS.settings || {}).heroImage || "assets/gas-station.png";
      var src = isMedia(s.heroImage) ? s.heroImage : def;
      hero.onerror = function () {
        if (hero.getAttribute("src") !== def) hero.src = def;
      };
      if (hero.getAttribute("src") !== src) hero.src = src;
      hero.alt = s.heroAlt || "";
    }
  }

  function renderAll() {
    applySettings();
    applyTexts();
    applyEmoji();
    renderSocial();
    renderTimeline();
    renderGallery();
    renderProjects();
    renderEvents();
    updateMusicButton();
    translateSteamStatus();
  }

  function setLang(next, manual) {
    lang = next;
    closeProject();
    if (manual) C.rememberLang(next);
    renderAll();
    var btn = $("languageButton");
    if (btn) {
      btn.textContent = FLAGS[lang] + " ▾";
      btn.setAttribute("aria-expanded", "false");
    }
    if (liveStats) applyLiveStats();
  }

  /* ---------------- музыка ---------------- */
  function buildTracks() {
    tracks = (data.music || []).filter(function (m) { return m && isMedia(m.src); });
    if (!tracks.length) {
      var btn = $("musicButton");
      if (btn) btn.style.display = "none";
      return;
    }
    var btn = $("musicButton");
    if (btn) btn.style.display = "";
    if (audio) {
      var wasOn = musicOn;
      audio.pause();
      musicOn = false;
      currentTrack = 0;
      audio.src = tracks[0].src;
      if (wasOn) startMusic();
    }
  }

  function updateMusicButton() {
    var el = $("musicButton");
    if (!el) return;
    el.innerHTML = '<span id="musicEmoji"></span> <span></span>';
    var emoji = (data.emoji && data.emoji.music) || "";
    $("musicEmoji").innerHTML = emoji;
    el.lastElementChild.textContent = musicOn ? t("musicOff") : t("musicOn");
  }

  function startMusic(random) {
    if (!audio || !tracks.length) return;
    if (random) {
      currentTrack = Math.floor(Math.random() * tracks.length);
      audio.src = tracks[currentTrack].src;
    }
    audio.volume = 0;
    audio.play().then(function () {
      musicOn = true;
      updateMusicButton();
      var v = 0;
      var fade = setInterval(function () {
        v = Math.min(0.3, v + 0.01);
        audio.volume = v;
        if (v >= 0.3) clearInterval(fade);
      }, 70);
    }).catch(function () {
      musicOn = false;
      updateMusicButton();
    });
  }

  function stopMusic() {
    if (!audio) return;
    var fade = setInterval(function () {
      audio.volume = Math.max(0, audio.volume - 0.02);
      if (audio.volume <= 0) { audio.pause(); clearInterval(fade); }
    }, 50);
    musicOn = false;
    updateMusicButton();
  }

  /* ---------------- лайтбокс ---------------- */
  var imageIndex = 0;
  function openLightbox(i) {
    var lb = $("lightbox");
    if (!lb || !images.length) return;
    imageIndex = (i + images.length) % images.length;
    $("lightboxImage").src = images[imageIndex];
    lb.classList.add("open");
    if (!musicOn) startMusic(true);
  }
  function showImage(i) {
    if (!images.length) return;
    imageIndex = (i + images.length) % images.length;
    $("lightboxImage").src = images[imageIndex];
  }

  /* ---------------- статистика ---------------- */
  function locale() { return lang === "ru" ? "ru-RU" : (lang === "es" ? "es-ES" : "en-US"); }

  function countUp(key, value) {
    var card = document.querySelector('[data-stat="' + key + '"]');
    if (!card) return;
    var target = card.querySelector(".stat-value");
    var start = performance.now(), duration = 1600;
    function render(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      target.textContent = Math.floor(value * eased).toLocaleString(locale());
      if (p < 1) requestAnimationFrame(render);
      else target.textContent = value.toLocaleString(locale()) + (key === "games" ? " +" : "");
    }
    requestAnimationFrame(render);
  }

  function updatedNote() {
    var base = t("noteUpdated") || "Обновлено";
    if (!liveStats || !liveStats.updated) return base;
    var d = new Date(liveStats.updated);
    return base + " " + d.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });
  }

  function setStat(key, value) {
    var card = document.querySelector('[data-stat="' + key + '"]');
    if (!card) return;
    var target = card.querySelector(".stat-value");
    if (value == null || value === "" || Number.isNaN(Number(value))) target.textContent = "—";
    else countUp(key, Number(value));
  }

  function applyLiveStats() {
    if (!liveStats) return;
    var s = liveStats.social || {}, st = liveStats.steam || {};
    setStat("games", st.gamesCount);
    setStat("perfect", st.perfect);
    setStat("achievements", st.achievements);
    setStat("tiktok", s.tiktok);
    setStat("youtube", s.youtube);
    setStat("instagram", s.instagram);
    document.querySelectorAll(".stat-note").forEach(function (el) { el.textContent = updatedNote(); });
    applySteam(st);
  }

  function loadLiveStats() {
    fetch("stats.json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) { liveStats = j; applyLiveStats(); })
      .catch(function () {});
  }

  /* ---------------- steam ---------------- */
  function steamText() {
    var labels = {
      ru: { playing: "В ИГРЕ: ", online: "В СЕТИ", offline: "НЕ В СЕТИ", lastSeen: "БЫЛ В СЕТИ " },
      en: { playing: "PLAYING: ", online: "ONLINE", offline: "OFFLINE", lastSeen: "LAST SEEN " },
      es: { playing: "JUGANDO: ", online: "EN LÍNEA", offline: "DESCONECTADO", lastSeen: "VISTO " }
    };
    var l = labels[lang] || labels.ru;
    if (steamMode === "playing") return l.playing + (steamGame || "");
    if (steamMode === "offline" && steamLast) return l.lastSeen + steamLast;
    return l[steamMode] || l.offline;
  }

  function translateSteamStatus() {
    var el = $("steamState");
    if (el) el.textContent = steamText();
  }

  function applySteam(st) {
    var status = $("steamStatus"), dot = $("steamDot"), timer = $("steamTimer");
    if (!status || !st || (st.onlineState == null && !st.inGame)) return;
    var online = st.onlineState;
    if (st.inGame) { steamMode = "playing"; steamGame = st.inGame; }
    else if (online === "in-game") { steamMode = "playing"; steamGame = ""; }
    else if (online === "offline" || online === 0) { steamMode = "offline"; }
    else { steamMode = "online"; }
    steamLast = st.lastlogoff ? new Date(st.lastlogoff * 1000).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" }) : null;
    var colors = { playing: "#43a047", online: "#4ba3e3", offline: "#555555" };
    var color = colors[steamMode] || colors.offline;
    status.style.borderColor = color;
    status.style.background = "linear-gradient(115deg," + color + "28,rgba(35,35,43,.82))";
    if (dot) dot.style.backgroundColor = color;
    translateSteamStatus();
    if (timer) { timer.textContent = updatedNote(); timer.classList.remove("hidden"); }
  }

  /* ---------------- звук клика ---------------- */
  function hookClickSound() {
    var src = (data.sfx && data.sfx.click) || "";
    if (!src) return;
    var clickAudio = new Audio(src);
    clickAudio.volume = 0.25;
    document.addEventListener("click", function (e) {
      var el = e.target.closest("button, a");
      if (!el) return;
      try { clickAudio.currentTime = 0; clickAudio.play().catch(function () {}); } catch (err) {}
    }, true);
  }

  /* ---------------- старт ---------------- */
  C.init().then(function (d) {
    data = d;
    audio = $("backgroundAudio");
    buildTracks();
    if (audio && tracks.length) audio.src = tracks[0].src;

    var saved = false;
    try { saved = !!localStorage.getItem(C.LS_KEY); } catch (e) {}
    void saved;

    setLang(C.pickLang(), false);

    var savedLang = false;
    try { savedLang = !!localStorage.getItem("demorix_lang"); } catch (e) {}
    var langInQuery = /[?&]lang=/.test(location.search);
    if (!savedLang && !langInQuery && window.openLangChooser) {
      window.openLangChooser({
        key: "demorix_lang",
        accent: "#d4af37",
        onPick: function (l) { setLang(l, true); }
      });
    }

    var menu = $("languageMenu");
    var btn = $("languageButton");
    if (btn && menu) {
      btn.onclick = function () {
        menu.classList.toggle("open");
        btn.setAttribute("aria-expanded", menu.classList.contains("open") ? "true" : "false");
      };
      menu.querySelectorAll(".lang-option").forEach(function (o) {
        o.onclick = function () {
          menu.classList.remove("open");
          setLang(o.dataset.lang, true);
        };
      });
    }

    var mobile = $("mobileMenu");
    if ($("menuButton") && mobile) {
      $("menuButton").onclick = function () { mobile.classList.toggle("open"); };
      mobile.querySelectorAll("a").forEach(function (a) {
        a.onclick = function () { mobile.classList.remove("open"); };
      });
    }

    var musicBtn = $("musicButton");
    if (musicBtn) musicBtn.onclick = function () { musicOn ? stopMusic() : startMusic(false); };
    if (audio) {
      audio.onended = function () {
        if (!tracks.length) return;
        currentTrack = (currentTrack + 1) % tracks.length;
        audio.src = tracks[currentTrack].src;
        startMusic(false);
      };
    }

    var lb = $("lightbox");
    if (lb) {
      $("closeLightbox").onclick = function () { lb.classList.remove("open"); };
      $("previousImage").onclick = function () { showImage(imageIndex - 1); };
      $("nextImage").onclick = function () { showImage(imageIndex + 1); };
      lb.onclick = function (e) { if (e.target === lb) lb.classList.remove("open"); };
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeProject();
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") lb.classList.remove("open");
        if (e.key === "ArrowLeft") showImage(imageIndex - 1);
        if (e.key === "ArrowRight") showImage(imageIndex + 1);
      });
    }

    var pm = $("projectModal");
    if (pm) {
      if ($("pmClose")) $("pmClose").onclick = closeProject;
      pm.querySelectorAll("[data-pm-close]").forEach(function (el) { el.onclick = closeProject; });
    }

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });

    loadLiveStats();
    hookClickSound();
    window.addEventListener("load", function () { if (tracks.length && !musicOn) startMusic(false); });

    if (C.mode === "demo" && C.error) console.warn("[content] демо-режим:", C.error);
  });
})();
