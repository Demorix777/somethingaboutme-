/* ============================================================
   Demorix777 — админка. Правки уходят в Supabase (live) или в
   localStorage (демо). Звуки/пасхалка — только для админа.
   ============================================================ */
(function () {
  "use strict";

  var C = window.SiteContent;
  var CFG = window.SITE_CONFIG || {};
  var BUCKET = CFG.mediaBucket || "site-media";
  var LANGS = ["ru", "en", "es"];
  var TEXT_ORDER = Object.keys(C.DEFAULTS.texts.ru);

  var state = { client: null, session: null, tab: "texts", draft: null, dirty: false, ready: false };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function div(cls) { return el("div", cls); }

  function toast(msg, isErr) {
    var t = $("toast");
    t.textContent = msg;
    t.className = "toast on" + (isErr ? " err" : "");
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.className = "toast" + (isErr ? " err" : ""); }, 3200);
  }

  function msg(e) {
    var s = (e && (e.message || e.error_description || e.msg)) || String(e || "неизвестная ошибка");
    if (/Invalid login credentials/i.test(s)) return "Неверный логин или пароль";
    if (/Email not confirmed/i.test(s)) return "E-mail не подтверждён — отключи «Confirm email» в Supabase → Authentication → Providers";
    if (/duplicate key|already registered|already been registered/i.test(s)) return "Такой аккаунт уже есть — просто войди";
    if (/row-level security/i.test(s)) return "Нет прав на запись (RLS): аккаунту не выдана роль admin";
    return s;
  }

  /* ---------------- вход ---------------- */
  function setBadge() {
    var b = $("modeBadge");
    var live = !!CFG.supabaseUrl && !!CFG.supabaseAnonKey;
    b.className = "badge " + (live ? "live" : "demo");
    b.textContent = live ? "live · Supabase" : "демо · localStorage";
  }

  function showLogin(helpHtml) {
    $("loginView").hidden = false;
    $("panelView").hidden = true;
    $("savebar").hidden = true;
    if (helpHtml) {
      var h = $("loginHelp");
      h.style.display = "block";
      h.innerHTML = helpHtml;
    }
  }

  function showPanel() {
    $("loginView").hidden = true;
    $("panelView").hidden = false;
    $("savebar").hidden = false;
    $("logoutBtn").hidden = false;
    openTab(state.tab);
  }

  function emailFromLogin(login) {
    return login.indexOf("@") !== -1 ? login.trim() : login.trim().toLowerCase() + "@demorix.local";
  }

  function checkRole(session) {
    return state.client.from("profiles").select("role,username").eq("id", session.user.id).maybeSingle()
      .then(function (res) {
        if (res.error) throw res.error;
        var row = res.data || {};
        if (row.role !== "admin") {
          throw new Error("Аккаунт «" + (row.username || "?") + "» без прав админа. Выполни promote_admin.sql в Supabase.");
        }
        $("who").textContent = "👤 " + (row.username || "admin");
        state.session = session;
        return C.init();
      })
      .then(function () { state.ready = true; showPanel(); });
  }

  function boot() {
    setBadge();
    if (!CFG.supabaseUrl || !CFG.supabaseAnonKey) {
      $("loginHint").textContent = "Демо-режим: Supabase не подключён. Правки сохраняются только в этом браузере.";
      $("loginHelp").style.display = "block";
      $("loginHelp").innerHTML = "Демо-вход: логин <code>" + esc(CFG.adminUsername || "Demor1313") +
        "</code>, пароль — любой (в демо он не проверяется). Чтобы правки видели все посетители, подключи Supabase — шаги в <code>README-ADMIN.md</code>.";
      $("signupBtn").hidden = true;
      C.init().then(function () { state.ready = true; });
      return;
    }
    C.getClient().then(function (client) {
      state.client = client;
      return client.auth.getSession();
    }).then(function (res) {
      var session = res && res.data && res.data.session;
      if (session) return checkRole(session);
    }).catch(function () {});
  }

  $("loginForm").onsubmit = function (e) {
    e.preventDefault();
    $("loginMsg").textContent = "";
    var user = $("loginUser").value.trim();
    var pass = $("loginPass").value;
    if (!user || !pass) return;
    if (!state.client) {
      if (user.toLowerCase() !== String(CFG.adminUsername || "Demor1313").toLowerCase()) {
        $("loginMsg").textContent = "В демо-режиме доступен только логин " + (CFG.adminUsername || "Demor1313");
        return;
      }
      $("who").textContent = "👤 " + user + " (демо)";
      C.init().then(function () { state.ready = true; showPanel(); });
      return;
    }
    state.client.auth.signInWithPassword({ email: emailFromLogin(user), password: pass })
      .then(function (res) {
        if (res.error) throw res.error;
        return checkRole(res.data.session);
      })
      .catch(function (err) { $("loginMsg").textContent = msg(err); });
  };

  $("signupBtn").onclick = function () {
    $("loginMsg").textContent = "";
    var user = $("loginUser").value.trim();
    var pass = $("loginPass").value;
    if (!user || pass.length < 6) { $("loginMsg").textContent = "Логин и пароль от 6 символов"; return; }
    if (!state.client) return;
    state.client.auth.signUp({ email: emailFromLogin(user), password: pass, options: { data: { username: user } } })
      .then(function (res) {
        if (res.error) throw res.error;
        if (!res.data.session) {
          $("loginMsg").textContent = "Аккаунт создан. Подтверди e-mail или отключи «Confirm email» в Supabase, затем войди.";
          return;
        }
        return checkRole(res.data.session);
      })
      .catch(function (err) { $("loginMsg").textContent = msg(err); });
  };

  $("logoutBtn").onclick = function () {
    if (state.client) state.client.auth.signOut().then(function () { location.reload(); });
    else location.reload();
  };

  /* ---------------- загрузка файлов ---------------- */
  function safeName(name) {
    return String(name || "file").toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(-60);
  }

  function upload(file, folder) {
    if (!file) return Promise.reject(new Error("файл не выбран"));
    if (!state.client) {
      if (file.size > 900 * 1024) {
        toast("В демо большие файлы не сохранятся — подключи Supabase", true);
      }
      return new Promise(function (resolve, reject) {
        var r = new FileReader();
        r.onload = function () { resolve(r.result); };
        r.onerror = function () { reject(new Error("не удалось прочитать файл")); };
        r.readAsDataURL(file);
      });
    }
    var path = folder + "/" + Date.now() + "-" + safeName(file.name);
    var bucket = state.client.storage.from(BUCKET);
    return bucket.upload(path, file, { upsert: true, cacheControl: "31536000" })
      .then(function (res) {
        if (res.error) throw res.error;
        return bucket.getPublicUrl(path).data.publicUrl;
      });
  }

  function fileButton(labelText, accept, onPicked) {
    var wrap = el("span");
    var btn = el("button", "mini ghost", labelText);
    var input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.style.display = "none";
    btn.type = "button";
    btn.onclick = function () { input.click(); };
    input.onchange = function () {
      var f = input.files && input.files[0];
      if (!f) return;
      btn.textContent = "…";
      upload(f, accept.indexOf("image") === 0 ? "images" : "audio")
        .then(function (url) { btn.textContent = labelText; onPicked(url); toast("Загружено"); })
        .catch(function (e) { btn.textContent = labelText; toast(msg(e), true); });
      input.value = "";
    };
    wrap.appendChild(btn);
    wrap.appendChild(input);
    return wrap;
  }

  /* ---------------- проверка ссылок ---------------- */
  function isHttp(u) { return /^https?:\/\//i.test(String(u || "").trim()); }
  function isMediaValue(v) {
    var s = String(v || "").trim();
    if (!s) return false;
    if (/^data:(image|audio)\//i.test(s)) return true;
    if (/^assets\/[^\s]+$/i.test(s)) return true;
    return isHttp(s);
  }
  function short(s) { s = String(s || ""); return s.length > 42 ? s.slice(0, 39) + "…" : s; }

  function probeImage(src) {
    return new Promise(function (resolve) {
      var s = String(src || "").trim();
      if (!isMediaValue(s)) return resolve(false);
      var im = new Image(), done = false;
      function fin(ok) { if (!done) { done = true; resolve(ok); } }
      im.onload = function () { fin(true); };
      im.onerror = function () { fin(false); };
      im.src = s;
      setTimeout(function () { fin(false); }, 8000);
    });
  }

  function probeAudio(src) {
    return new Promise(function (resolve) {
      var s = String(src || "").trim();
      if (!isMediaValue(s)) return resolve(false);
      var a = new Audio(), done = false;
      function fin(ok) { if (!done) { done = true; resolve(ok); } }
      a.onloadedmetadata = function () { fin(true); };
      a.onerror = function () { fin(false); };
      a.preload = "metadata";
      a.src = s;
      setTimeout(function () { fin(false); }, 8000);
    });
  }

  function showErrors(list) {
    var host = $("tabErrors");
    if (!host) {
      host = div("notice");
      host.id = "tabErrors";
      host.style.borderColor = "rgba(224,90,90,.45)";
      host.style.background = "rgba(224,90,90,.08)";
      host.style.color = "#f3c9c9";
      var body = $("tabBody");
      body.parentNode.insertBefore(host, body);
    }
    host.innerHTML = "";
    if (!list.length) { host.style.display = "none"; return; }
    host.style.display = "block";
    host.appendChild(el("div", "", "Не сохранено — исправь:"));
    var ul = document.createElement("ul");
    ul.style.margin = "6px 0 0 18px";
    list.forEach(function (m) { ul.appendChild(el("li", "", m)); });
    host.appendChild(ul);
  }

  /* Проверка черновика перед сохранением. Возвращает Promise<string[]> */
  function validateDraft() {
    var errs = [], probes = [];
    var d = state.draft;

    if (state.tab === "gallery") {
      (d || []).forEach(function (g, i) {
        var n = i + 1;
        if (!String(g.src || "").trim()) { errs.push("Фото #" + n + ": не указан файл или ссылка"); return; }
        if (!isMediaValue(g.src)) { errs.push("Фото #" + n + ": «" + short(g.src) + "» — не ссылка. Нужен assets/… или https://…"); return; }
        probes.push(probeImage(g.src).then(function (ok) {
          if (!ok) errs.push("Фото #" + n + ": картинка по этой ссылке не открывается");
        }));
      });
    }

    if (state.tab === "settings") {
      if (!isMediaValue(d.heroImage)) errs.push("Главное фото: «" + short(d.heroImage) + "» — не ссылка на картинку");
      else probes.push(probeImage(d.heroImage).then(function (ok) {
        if (!ok) errs.push("Главное фото: картинка не открывается");
      }));
    }

    if (state.tab === "music") {
      (d || []).forEach(function (tr, i) {
        if (!String(tr.src || "").trim()) { errs.push("Трек #" + (i + 1) + ": нет файла или ссылки"); return; }
        if (!isMediaValue(tr.src)) { errs.push("Трек #" + (i + 1) + ": «" + short(tr.src) + "» — не ссылка"); return; }
        probes.push(probeAudio(tr.src).then(function (ok) {
          if (!ok) errs.push("Трек #" + (i + 1) + ": аудио не открывается");
        }));
      });
    }

    if (state.tab === "sfx") {
      Object.keys(d || {}).forEach(function (k) {
        var v = String(d[k] || "").trim();
        if (!v) return;
        if (!isMediaValue(v)) errs.push("Звук «" + k + "»: «" + short(v) + "» — не ссылка");
      });
    }

    if (state.tab === "social") {
      (d || []).forEach(function (s, i) {
        if (!String(s.url || "").trim()) { errs.push("Ссылка #" + (i + 1) + ": пустой адрес"); return; }
        if (!isHttp(s.url)) errs.push("Ссылка #" + (i + 1) + ": «" + short(s.url) + "» — нужен адрес вида https://…");
      });
    }

    if (state.tab === "events") {
      (d || []).forEach(function (ev, i) {
        var u = String(ev.url || "").trim();
        if (u && !isHttp(u)) errs.push("Событие #" + (i + 1) + ": ссылка «" + short(u) + "» — нужен https://…");
      });
    }

    return Promise.all(probes).then(function () { return errs; });
  }

  /* ---------------- поля ---------------- */
  function textInput(value, onInput, placeholder) {
    var i = document.createElement("input");
    i.type = "text";
    i.value = value == null ? "" : value;
    if (placeholder) i.placeholder = placeholder;
    i.oninput = function () { onInput(i.value); };
    return i;
  }

  function area(value, onInput, rows) {
    var a = document.createElement("textarea");
    a.rows = rows || 2;
    a.value = value == null ? "" : value;
    a.oninput = function () { onInput(a.value); };
    return a;
  }

  function select(options, value, onChange) {
    var s = document.createElement("select");
    options.forEach(function (o) {
      var op = document.createElement("option");
      op.value = o;
      op.textContent = o;
      if (o === value) op.selected = true;
      s.appendChild(op);
    });
    s.onchange = function () { onChange(s.value); };
    return s;
  }

  function labeled(text, node) {
    var w = div("");
    var l = div("f");
    l.style.margin = "6px 0 4px";
    l.textContent = text;
    w.appendChild(l);
    w.appendChild(node);
    return w;
  }

  function emojiBtn(target, replace) {
    var b = el("button", "emoji-btn", "🙂");
    b.type = "button";
    b.title = "Вставить эмодзи или картинку";
    b.onclick = function (e) {
      e.preventDefault();
      openPicker(b, target, replace);
    };
    return b;
  }

  /* ---------------- эмодзи-пикер ---------------- */
  var EMOJI_SETS = {
    "часто": "😀 😁 😂 🤣 😊 😍 🥲 😎 🥶 🤔 😴 🥴 😭 😤 🔥 ✨ 💀 👻 🎮 🎧 📷 🖤 🤍 💛 🌙 ☕ 🍺 🚬 🕹 ⚡".split(" "),
    "лица": "🙂 🙃 😉 😌 😔 😢 😩 😱 🤯 🥳 🤠 😈 🤖 💩 👽 🦝".split(" "),
    "жесты": "👍 👎 👌 ✌️ 🤞 🤙 👏 🙏 💪 🫡 🖕".split(" "),
    "природа": "🌧 ⛈ 🌫 🌑 🌒 🌘 ⭐️ 🌌 🏚 🛤 🏭 🚉 🌆 🐈‍⬛ 🦇".split(" "),
    "еда": "🍕 🍔 🍟 🍜 🍺 🥃 ☕️ 🚬 🧃".split(" "),
    "музыка и игры": "🎵 🎶 🎸 🎹 🥁 🎤 🎧 🎮 🕹 🎲 🃏 🧩 🏆 🏅 🎯".split(" "),
    "символы": "❤️ 🖤 🤍 💛 💚 💙 💜 ⚡ ✨ ⭐️ ✅ ❌ ⚠️ ♻️ 🔞 💤 💬 🖇 🔗 ⚙️ 🧠 👁 🩸".split(" ")
  };

  function mediaList() {
    var seen = {}, out = [];
    function push(src) {
      if (!src || seen[src] || /^data:/.test(src)) return;
      seen[src] = 1;
      out.push(src);
    }
    (C.DEFAULTS.gallery || []).forEach(function (g) { push(g.src); });
    (C.data.gallery || []).forEach(function (g) { push(g.src); });
    ["assets/gas-station.png", "assets/paris.png", "assets/station-rain.png", "assets/motorcycle.png",
      "assets/maine-coon.png", "assets/door.png"].forEach(push);
    return out;
  }

  var pickerTarget = null, pickerReplace = false;

  function buildPicker() {
    var p = $("picker");
    p.innerHTML = "";
    Object.keys(EMOJI_SETS).forEach(function (cat) {
      p.appendChild(el("div", "cat", cat));
      var g = div("grid");
      EMOJI_SETS[cat].forEach(function (em) {
        var b = el("button", "", em);
        b.type = "button";
        b.onclick = function () { pick(em); };
        g.appendChild(b);
      });
      p.appendChild(g);
    });
    p.appendChild(el("div", "cat", "картинки сайта"));
    var m = div("media");
    mediaList().forEach(function (src) {
      var b = document.createElement("button");
      b.type = "button";
      b.title = src;
      var img = document.createElement("img");
      img.src = src;
      img.alt = "";
      b.appendChild(img);
      b.onclick = function () { pick(mediaTag(src), true); };
      m.appendChild(b);
    });
    p.appendChild(m);
  }

  function mediaTag(src) {
    return '<img src="' + src + '" alt="" class="emoji-img">';
  }

  function openPicker(btn, target, replace) {
    var p = $("picker");
    if (p.classList.contains("open") && pickerTarget === target) { p.classList.remove("open"); return; }
    pickerTarget = target;
    pickerReplace = !!replace;
    if (!p.childElementCount) buildPicker();
    p.classList.add("open");
    var r = btn.getBoundingClientRect();
    var top = r.bottom + window.scrollY + 6;
    var left = Math.min(r.left + window.scrollX, window.innerWidth - 336);
    p.style.top = Math.max(8, top) + "px";
    p.style.left = Math.max(8, left) + "px";
  }

  function pick(insert, isMedia) {
    var t = pickerTarget;
    if (!t) return;
    var value = insert;
    void isMedia;
    if (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && t.type === "text")) {
      var start = t.selectionStart == null ? t.value.length : t.selectionStart;
      var end = t.selectionEnd == null ? start : t.selectionEnd;
      if (pickerReplace) {
        t.value = value;
      } else {
        t.value = t.value.slice(0, start) + value + t.value.slice(end);
      }
      t.dispatchEvent(new Event("input"));
      t.focus();
      try { t.setSelectionRange((pickerReplace ? value.length : start + value.length), (pickerReplace ? value.length : start + value.length)); } catch (e) {}
    }
    $("picker").classList.remove("open");
  }

  document.addEventListener("blur", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "INPUT" || t.type !== "text") return;
    if (!/assets|https/i.test(t.placeholder || "")) return;
    var v = String(t.value || "").trim();
    if (!v) { t.classList.remove("bad"); return; }
    var ok = isHttp(v) || /^assets\//i.test(v) || /^data:(image|audio)\//i.test(v);
    t.classList.toggle("bad", !ok);
    if (!ok) toast("Это не ссылка: «" + short(v) + "» — нужен assets/… или https://…", true);
  }, true);

  document.addEventListener("click", function (e) {
    var p = $("picker");
    if (!p.classList.contains("open")) return;
    if (p.contains(e.target) || e.target.classList.contains("emoji-btn")) return;
    p.classList.remove("open");
  });

  /* ---------------- вкладки ---------------- */
  var TITLES = {
    texts: ["Тексты", "Все надписи сайта на трёх языках. HTML можно (например <br>)."],
    gallery: ["Фото", "Размер: big — большая плитка, tall — высокая, wide — широкая, normal — обычная."],
    timeline: ["Таймлайн", "События в блоке «История»."],
    events: ["События", "Плашка под шапкой. Включи «активно», чтобы её увидели все."],
    social: ["Ссылки", "Кнопки соцсетей в шапке героя."],
    music: ["Музыка", "Плейлист сайта. Файлы лучше mp3."],
    sfx: ["Звуки", "Звуки пасхалки и клика. Только для админа. Пустое поле = выключено."],
    emoji: ["Эмодзи", "Иконки разделов, кнопок и статистики. Можно вставить и картинку."],
    settings: ["Настройки", "Заголовок страницы, описание и главное фото."]
  };

  function openTab(name) {
    state.tab = name;
    state.draft = clone(C.data[name] !== undefined ? C.data[name] : C.DEFAULTS[name]);
    state.dirty = false;
    $("saveState").textContent = "";
    document.querySelectorAll("#tabs button").forEach(function (b) { b.classList.toggle("on", b.dataset.tab === name); });
    $("tabTitle").textContent = TITLES[name][0];
    $("tabHint").textContent = TITLES[name][1];
    var body = $("tabBody");
    body.innerHTML = "";
    showErrors([]);
    RENDER[name](body);
    window.scrollTo(0, 0);
  }

  document.querySelectorAll("#tabs button").forEach(function (b) {
    b.onclick = function () {
      if (state.dirty && !confirm("Есть несохранённые изменения. Перейти без сохранения?")) return;
      openTab(b.dataset.tab);
    };
  });

  function markDirty() {
    state.dirty = true;
    $("saveState").textContent = "есть изменения";
  }

  $("saveBtn").onclick = function () {
    $("saveState").textContent = "проверяю…";
    validateDraft().then(function (errs) {
      showErrors(errs);
      if (errs.length) {
        $("saveState").textContent = "не сохранено";
        toast(errs.length + " ошибк(и): " + errs[0], true);
        return;
      }
      $("saveState").textContent = "сохраняю…";
      return C.save(state.tab, state.draft).then(function () {
        state.dirty = false;
        $("saveState").textContent = "сохранено ✓";
        toast(state.client ? "Сохранено — уже на сайте" : "Сохранено локально (демо)");
      });
    }).catch(function (e) {
      $("saveState").textContent = "ошибка";
      toast(msg(e), true);
    });
  };

  function tools(host, arr, i, rerender) {
    var bar = div("tools");
    function mk(label, fn, cls) {
      var b = el("button", "mini " + (cls || "ghost"), label);
      b.type = "button";
      b.onclick = fn;
      return b;
    }
    bar.appendChild(mk("↑", function () {
      if (i === 0) return;
      var tmp = arr[i - 1]; arr[i - 1] = arr[i]; arr[i] = tmp;
      markDirty(); rerender();
    }));
    bar.appendChild(mk("↓", function () {
      if (i >= arr.length - 1) return;
      var tmp = arr[i + 1]; arr[i + 1] = arr[i]; arr[i] = tmp;
      markDirty(); rerender();
    }));
    bar.appendChild(mk("Удалить", function () {
      if (!confirm("Удалить этот элемент?")) return;
      arr.splice(i, 1);
      markDirty(); rerender();
    }, "danger"));
    host.appendChild(bar);
  }

  function addBtn(host, label, fn) {
    var b = el("button", "primary", label);
    b.type = "button";
    b.onclick = fn;
    host.appendChild(b);
  }

  /* ---------------- рендеры ---------------- */
  var RENDER = {};

  RENDER.texts = function (body) {
    TEXT_ORDER.forEach(function (key) {
      var row = div("field-row");
      row.appendChild(el("div", "k", key));
      var grid = div("lang-grid");
      LANGS.forEach(function (l) {
        var cell = div("");
        cell.appendChild(el("div", "lbl", l.toUpperCase()));
        var ta = area(state.draft[l] && state.draft[l][key], function (v) {
          state.draft[l] = state.draft[l] || {};
          state.draft[l][key] = v;
          markDirty();
        }, 2);
        cell.appendChild(ta);
        cell.appendChild(emojiBtn(ta));
        grid.appendChild(cell);
      });
      row.appendChild(grid);
      body.appendChild(row);
    });
  };

  RENDER.gallery = function (body) {
    function draw() {
      body.innerHTML = "";
      (state.draft || []).forEach(function (g, i) {
        var card = div("item");
        var img = document.createElement("img");
        img.className = "thumb";
        img.src = g.src || "";
        img.alt = "";
        card.appendChild(img);
        var b = div("body");
        var r1 = div("row");
        r1.appendChild(textInput(g.src, function (v) { g.src = v; img.src = v; markDirty(); }, "assets/... или https://..."));
        r1.appendChild(fileButton("Загрузить", "image/*", function (url) {
          g.src = url; img.src = url; markDirty(); draw();
        }));
        b.appendChild(labeled("Файл / ссылка", r1));
        b.appendChild(labeled("Alt (для незрячих)", textInput(g.alt, function (v) { g.alt = v; markDirty(); })));
        b.appendChild(labeled("Размер плитки", select(["normal", "big", "tall", "wide"], g.size || "normal", function (v) { g.size = v; markDirty(); })));
        var caps = div("lang-grid");
        LANGS.forEach(function (l) {
          g.cap = g.cap || {};
          var c = div("");
          c.appendChild(el("div", "lbl", l.toUpperCase()));
          var inp = textInput(g.cap[l], function (v) { g.cap[l] = v; markDirty(); });
          c.appendChild(inp);
          c.appendChild(emojiBtn(inp));
          caps.appendChild(c);
        });
        b.appendChild(labeled("Подпись", caps));
        tools(b, state.draft, i, draw);
        card.appendChild(b);
        body.appendChild(card);
      });
      if (!state.draft.length) body.appendChild(el("div", "empty", "Пока пусто"));
      var add = div("row");
      addBtn(add, "＋ Добавить фото", function () {
        state.draft.push({ src: "", alt: "", size: "normal", cap: { ru: "", en: "", es: "" } });
        markDirty(); draw();
      });
      body.appendChild(add);
    }
    draw();
  };

  RENDER.timeline = function (body) {
    function draw() {
      body.innerHTML = "";
      (state.draft || []).forEach(function (it, i) {
        it.title = it.title || {}; it.text = it.text || {};
        var card = div("field-row");
        var top = div("row");
        top.appendChild(labeled("Даты", textInput(it.date, function (v) { it.date = v; markDirty(); }, "2026")));
        top.appendChild(labeled("Цвет точки", select(["amber", "blue", "wine"], it.dot || "amber", function (v) { it.dot = v; markDirty(); })));
        card.appendChild(top);
        LANGS.forEach(function (l) {
          card.appendChild(labeled("Заголовок " + l.toUpperCase(), textInput(it.title[l], function (v) { it.title[l] = v; markDirty(); })));
          card.appendChild(labeled("Текст " + l.toUpperCase(), area(it.text[l], function (v) { it.text[l] = v; markDirty(); }, 2)));
        });
        tools(card, state.draft, i, draw);
        body.appendChild(card);
      });
      var add = div("row");
      addBtn(add, "＋ Добавить событие", function () {
        state.draft.push({ date: "", dot: "amber", title: { ru: "", en: "", es: "" }, text: { ru: "", en: "", es: "" } });
        markDirty(); draw();
      });
      body.appendChild(add);
    }
    draw();
  };

  RENDER.events = function (body) {
    function draw() {
      body.innerHTML = "";
      (state.draft || []).forEach(function (ev, i) {
        ev.text = ev.text || {};
        var card = div("field-row");
        var top = div("row");
        var em = textInput(ev.emoji, function (v) { ev.emoji = v; markDirty(); }, "✨");
        em.style.maxWidth = "90px";
        top.appendChild(labeled("Эмодзи", em));
        top.appendChild(emojiBtn(em));
        var on = document.createElement("input");
        on.type = "checkbox";
        on.checked = !!ev.active;
        on.onchange = function () { ev.active = on.checked; markDirty(); ev._on = on.checked; };
        var lab = el("label", "row");
        lab.style.marginTop = "18px";
        lab.appendChild(on);
        lab.appendChild(el("span", "", "активно"));
        top.appendChild(lab);
        card.appendChild(top);
        LANGS.forEach(function (l) {
          card.appendChild(labeled("Текст " + l.toUpperCase(), textInput(ev.text[l], function (v) { ev.text[l] = v; markDirty(); })));
        });
        card.appendChild(labeled("Ссылка (необязательно)", textInput(ev.url, function (v) { ev.url = v; markDirty(); }, "https://...")));
        tools(card, state.draft, i, draw);
        body.appendChild(card);
      });
      var add = div("row");
      addBtn(add, "＋ Добавить событие", function () {
        state.draft.push({ emoji: "✨", text: { ru: "", en: "", es: "" }, url: "", active: false });
        markDirty(); draw();
      });
      body.appendChild(add);
    }
    draw();
  };

  RENDER.social = function (body) {
    function draw() {
      body.innerHTML = "";
      (state.draft || []).forEach(function (s, i) {
        var card = div("field-row");
        var top = div("row");
        top.appendChild(labeled("Название", textInput(s.label, function (v) { s.label = v; markDirty(); }, "Instagram")));
        var em = textInput(s.emoji, function (v) { s.emoji = v; markDirty(); }, "📸");
        em.style.maxWidth = "90px";
        top.appendChild(labeled("Эмодзи", em));
        top.appendChild(emojiBtn(em));
        card.appendChild(top);
        card.appendChild(labeled("Ссылка", textInput(s.url, function (v) { s.url = v; markDirty(); }, "https://...")));
        tools(card, state.draft, i, draw);
        body.appendChild(card);
      });
      var add = div("row");
      addBtn(add, "＋ Добавить ссылку", function () {
        state.draft.push({ label: "", url: "", emoji: "🔗" });
        markDirty(); draw();
      });
      body.appendChild(add);
    }
    draw();
  };

  RENDER.music = function (body) {
    function draw() {
      body.innerHTML = "";
      (state.draft || []).forEach(function (tr, i) {
        var card = div("field-row");
        card.appendChild(labeled("Название", textInput(tr.title, function (v) { tr.title = v; markDirty(); }, "Артист — трек")));
        var r = div("row");
        r.appendChild(textInput(tr.src, function (v) { tr.src = v; markDirty(); }, "assets/....mp3 или https://..."));
        r.appendChild(fileButton("Загрузить mp3", "audio/*", function (url) { tr.src = url; markDirty(); draw(); }));
        var play = el("button", "mini ghost", "▶ Проверить");
        play.type = "button";
        play.onclick = function () { if (tr.src) new Audio(tr.src).play().catch(function () { toast("Не играет", true); }); };
        r.appendChild(play);
        card.appendChild(labeled("Файл / ссылка", r));
        tools(card, state.draft, i, draw);
        body.appendChild(card);
      });
      var add = div("row");
      addBtn(add, "＋ Добавить трек", function () {
        state.draft.push({ title: "", src: "" });
        markDirty(); draw();
      });
      body.appendChild(add);
    }
    draw();
  };

  RENDER.sfx = function (body) {
    var LABELS = {
      click: "Клик по кнопкам (тихий)",
      hack: "Взлом (пасхалка)",
      museum: "Музей — фон",
      narrator: "Голос рассказчика",
      door: "Скрип двери",
      credits: "Титры — музыка"
    };
    function draw() {
      body.innerHTML = "";
      Object.keys(LABELS).forEach(function (k) {
        state.draft[k] = state.draft[k] || "";
        var card = div("field-row");
        card.appendChild(el("div", "k", k));
        var r = div("row");
        r.appendChild(textInput(state.draft[k], function (v) { state.draft[k] = v; markDirty(); }, "пусто = выключено"));
        r.appendChild(fileButton("Загрузить", "audio/*", function (url) { state.draft[k] = url; markDirty(); draw(); }));
        var play = el("button", "mini ghost", "▶");
        play.type = "button";
        play.onclick = function () {
          if (!state.draft[k]) return toast("Файл не задан", true);
          var a = new Audio(state.draft[k]);
          a.volume = 0.6;
          a.play().catch(function () { toast("Не играет", true); });
        };
        r.appendChild(play);
        card.appendChild(labeled(LABELS[k], r));
        body.appendChild(card);
      });
    }
    draw();
  };

  RENDER.emoji = function (body) {
    var FIELDS = [
      ["brand", "Эмодзи у названия сайта"],
      ["music", "Эмодзи на кнопке музыки"],
      ["admin", "Эмодзи админки"],
      ["kickers.story", "Иконка «Обо мне»"],
      ["kickers.gallery", "Иконка «Фото»"],
      ["kickers.stats", "Иконка «Статистика»"],
      ["stats.games", "Иконка «Игры»"],
      ["stats.perfect", "Иконка «Идеальные»"],
      ["stats.tiktok", "Иконка TikTok"],
      ["stats.youtube", "Иконка YouTube"],
      ["stats.achievements", "Иконка «Достижения»"],
      ["stats.instagram", "Иконка Instagram"]
    ];
    function get(path) {
      var parts = path.split(".");
      var v = state.draft;
      for (var i = 0; i < parts.length; i++) {
        if (!v) return "";
        v = v[parts[i]];
      }
      return v || "";
    }
    function set(path, val) {
      var parts = path.split(".");
      var v = state.draft;
      for (var i = 0; i < parts.length - 1; i++) {
        v[parts[i]] = v[parts[i]] || {};
        v = v[parts[i]];
      }
      v[parts[parts.length - 1]] = val;
    }
    body.innerHTML = "";
    FIELDS.forEach(function (f) {
      var card = div("field-row");
      var r = div("row");
      var inp = textInput(get(f[0]), function (v) { set(f[0], v); markDirty(); }, "🙂");
      inp.style.maxWidth = "140px";
      r.appendChild(inp);
      r.appendChild(emojiBtn(inp));
      card.appendChild(labeled(f[1], r));
      body.appendChild(card);
    });
    var prev = div("field-row");
    prev.appendChild(el("div", "k", "предпросмотр"));
    var demo = div("row");
    demo.style.fontSize = "26px";
    demo.innerHTML = (get("kickers.gallery") || "") + " " + (get("stats.games") || "") + " " + (get("music") || "");
    prev.appendChild(demo);
    body.appendChild(prev);
  };

  RENDER.settings = function (body) {
    var s = state.draft;
    body.innerHTML = "";
    body.appendChild(labeled("Заголовок вкладки браузера", textInput(s.siteTitle, function (v) { s.siteTitle = v; markDirty(); })));
    body.appendChild(labeled("Описание (meta description)", area(s.siteDescription, function (v) { s.siteDescription = v; markDirty(); }, 2)));
    var r = div("row");
    r.appendChild(textInput(s.heroImage, function (v) { s.heroImage = v; img.src = v; markDirty(); }, "assets/..."));
    r.appendChild(fileButton("Загрузить фото", "image/*", function (url) { s.heroImage = url; img.src = url; markDirty(); }));
    body.appendChild(labeled("Главное фото (hero)", r));
    var img = document.createElement("img");
    img.src = s.heroImage || "";
    img.style.cssText = "width:100%;max-width:520px;border-radius:12px;border:1px solid rgba(255,255,255,.08);margin-top:8px";
    body.appendChild(img);
    body.appendChild(labeled("Alt главного фото", textInput(s.heroAlt, function (v) { s.heroAlt = v; markDirty(); })));
  };

  window.addEventListener("beforeunload", function (e) {
    if (state.dirty) { e.preventDefault(); e.returnValue = ""; }
  });

  boot();
})();
