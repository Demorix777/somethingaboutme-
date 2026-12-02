/* ============================================================
   Demorix777 — слой контента.
   Один источник правды: DEFAULTS ниже. Всё, что админ меняет на
   сайте, приходит из таблицы public.site_content (Supabase) или
   из localStorage в демо-режиме и накладывается поверх DEFAULTS.
   ============================================================ */
(function () {
  "use strict";

  var MEDIA = "assets/";

  var DEFAULTS = {
    settings: {
      siteTitle: "Demorix777 — личное портфолио",
      siteDescription: "Личное портфолио Даниила — Demorix777",
      heroImage: MEDIA + "gas-station.png",
      heroAlt: "Закат на заправке"
    },

    texts: {
      ru: {
        navStory: "История",
        navGallery: "Галерея",
        navStats: "Статистика",
        navProjects: "Проекты",
        eyebrow: "Минск → Астурия",
        heroTitle: "Привет, я Даниил<br>(Demorix777)",
        heroSubtitle: "Разработчик ПО • Фотограф • Геймер из Беларуси, Минск, живущий в Астурии, Испания",
        steamLabel: "Текущий статус в Steam",
        storyKicker: "Обо мне",
        storyTitle: "Моя история",
        milestone1: "Начало пути в Roblox",
        milestone1Text: "Первый ноутбук открыл путь к курсам Lua. Через три года — участие с командой в INSPIRE CHALLENGE 2025.",
        milestone2: "Изучение Python",
        milestone2Text: "Первые программы на Python, изучение алгоритмов защиты данных и создание инструментов тестирования на проникновение.",
        milestone3: "Инженерия и системы безопасности",
        milestone3Text: "Камеры наблюдения с датчиком движения: снимок события и уведомление владельцу через собственную программу.",
        milestone4: "Увлечение фотографией",
        milestone4Text: "Fujifilm FinePix X100 2011 года сначала ждала своего часа, а к августу 2026 стала инструментом для художественной фотографии.",
        galleryKicker: "Фотографии",
        galleryTitle: "Немного моих фотографий",
        galleryText: "Тут собрал несколько фотографий, которые мне нравятся: поездки, город, дождь и просто случайные моменты.",
        projectsKicker: "Проекты",
        projectsTitle: "Что я сделал",
        projectsText: "Живые вещи, а не скриншоты: нажми на карточку — откроется сам проект.",
        projectsAll: "Все проекты — каталог",
        projectOpen: "открыть",
        photoGas: "заправка",
        photoParis: "ПАРИЖ — эйфелева башня",
        photoStation: "вокзал во время дождя",
        photoMotorcycle: "мотоцикл",
        photoCat: "Взгляд мейн-куна",
        statsKicker: "Динамическая статистика",
        statsTitle: "Немного цифр",
        games: "Всего игр в Steam",
        perfect: "Идеальные игры",
        achievements: "Достижения Steam",
        musicOn: "Включить мою любимую музыку",
        musicOff: "Выключить мою любимую музыку",
        noteUpdated: "Обновлено",
        noteLive: "В эфире",
        autoNote: "Перевод автоматический — возможны неточности",
        rights: "Все права защищены."
      },
      en: {
        navStory: "Story",
        navGallery: "Gallery",
        navStats: "Statistics",
        navProjects: "Projects",
        eyebrow: "Minsk → Asturias",
        heroTitle: "Hi, I am Daniil<br>(Demorix777)",
        heroSubtitle: "Software developer • Photographer • Gamer from Minsk, Belarus, living in Asturias, Spain",
        steamLabel: "Current Steam status",
        storyKicker: "About me",
        storyTitle: "My story",
        milestone1: "Starting in Roblox",
        milestone1Text: "My first laptop led me to Lua courses. Three years later, I joined INSPIRE CHALLENGE 2025 with my team.",
        milestone2: "Learning Python",
        milestone2Text: "First Python programs, data protection algorithms and penetration-testing tools.",
        milestone3: "Engineering & security systems",
        milestone3Text: "Motion-sensor cameras that capture an event and notify their owner through my own program.",
        milestone4: "Photography",
        milestone4Text: "A 2011 Fujifilm FinePix X100 waited for its moment; by August 2026 it became my tool for artistic photography.",
        galleryKicker: "Photos",
        galleryTitle: "A few of my photos",
        galleryText: "Here are a few photos I like: trips, city scenes, rain and simply random moments.",
        projectsKicker: "Projects",
        projectsTitle: "What I built",
        projectsText: "Living things, not screenshots: tap a card and the project itself opens.",
        projectsAll: "All projects — catalogue",
        projectOpen: "open",
        photoGas: "gas station",
        photoParis: "PARIS — Eiffel Tower",
        photoStation: "station in the rain",
        photoMotorcycle: "motorcycle",
        photoCat: "Maine Coon gaze",
        statsKicker: "Dynamic statistics",
        statsTitle: "A few numbers",
        games: "Steam games",
        perfect: "Perfect games",
        achievements: "Steam achievements",
        musicOn: "Play my favorite music",
        musicOff: "Turn off my favorite music",
        noteUpdated: "Updated",
        noteLive: "Live",
        autoNote: "Automatic translation — inaccuracies are possible",
        rights: "All rights reserved."
      },
      es: {
        navStory: "Historia",
        navGallery: "Galería",
        navStats: "Estadísticas",
        navProjects: "Proyectos",
        eyebrow: "Minsk → Asturias",
        heroTitle: "Hola, soy Daniil<br>(Demorix777)",
        heroSubtitle: "Desarrollador de software • Fotógrafo • Gamer de Minsk, Bielorrusia, viviendo en Asturias, España",
        steamLabel: "Estado actual de Steam",
        storyKicker: "Sobre mí",
        storyTitle: "Mi historia",
        milestone1: "El comienzo en Roblox",
        milestone1Text: "Mi primer portátil me llevó a los cursos de Lua. Tres años después participé en INSPIRE CHALLENGE 2025 con mi equipo.",
        milestone2: "Aprendiendo Python",
        milestone2Text: "Primeros programas en Python, algoritmos de protección de datos y herramientas de pruebas de penetración.",
        milestone3: "Ingeniería y sistemas de seguridad",
        milestone3Text: "Cámaras con sensor de movimiento que capturan un evento y avisan al propietario mediante mi programa.",
        milestone4: "Fotografía",
        milestone4Text: "Una Fujifilm FinePix X100 de 2011 esperó su momento; en agosto de 2026 se convirtió en mi herramienta artística.",
        galleryKicker: "Fotos",
        galleryTitle: "Algunas de mis fotos",
        galleryText: "Aquí reuní algunas fotos que me gustan: viajes, ciudad, lluvia y momentos casuales.",
        projectsKicker: "Proyectos",
        projectsTitle: "Lo que he hecho",
        projectsText: "Cosas vivas, no capturas: pulsa una tarjeta y se abre el proyecto.",
        projectsAll: "Todos los proyectos — catálogo",
        projectOpen: "abrir",
        photoGas: "gasolinera",
        photoParis: "PARÍS — Torre Eiffel",
        photoStation: "estación bajo la lluvia",
        photoMotorcycle: "motocicleta",
        photoCat: "Mirada de Maine Coon",
        statsKicker: "Estadísticas dinámicas",
        statsTitle: "Algunas cifras",
        games: "Juegos de Steam",
        perfect: "Juegos perfectos",
        achievements: "Logros de Steam",
        musicOn: "Activar mi música favorita",
        musicOff: "Apagar mi música favorita",
        noteUpdated: "Actualizado",
        noteLive: "En directo",
        autoNote: "Traducción automática: puede haber imprecisiones",
        rights: "Todos los derechos reservados."
      }
    },

    gallery: [
      { src: MEDIA + "gas-station.png", alt: "Заправка", size: "big", cap: { ru: "заправка", en: "gas station", es: "gasolinera" } },
      { src: MEDIA + "paris.png", alt: "Париж, Эйфелева башня", size: "tall", cap: { ru: "ПАРИЖ — эйфелева башня", en: "PARIS — Eiffel Tower", es: "PARÍS — Torre Eiffel" } },
      { src: MEDIA + "station-rain.png", alt: "Вокзал во время дождя", size: "normal", cap: { ru: "вокзал во время дождя", en: "station in the rain", es: "estación bajo la lluvia" } },
      { src: MEDIA + "motorcycle.png", alt: "Мотоцикл", size: "normal", cap: { ru: "мотоцикл", en: "motorcycle", es: "motocicleta" } },
      { src: MEDIA + "maine-coon.png", alt: "Взгляд мейн-куна", size: "normal", cap: { ru: "Взгляд мейн-куна", en: "Maine Coon gaze", es: "Mirada de Maine Coon" } }
    ],

    /* Проекты на главной. href — живой сайт проекта (карточка ведёт сразу туда),
       thumb — превью, badge — короткий статус, hint — необязательная приписка. */
    projects: [
      {
        name: "CHAOS CHESS",
        thumb: MEDIA + "projects/chaos-chess.jpg",
        href: "https://demorix777.github.io/demorix-hub/projects/chaos-chess/",
        badge: { ru: "играть", en: "play", es: "jugar" },
        tag: {
          ru: "Шахматы, которые сходят с ума: 301 событие, боссы и рейтинг Эло.",
          en: "Chess that goes insane: 301 events, bosses and an Elo ladder.",
          es: "Ajedrez que se vuelve loco: 301 eventos, jefes y Elo."
        },
        hint: {
          ru: "офлайн-копия · онлайн-матчи требуют сервер",
          en: "offline copy · online matches need a server",
          es: "copia offline · las partidas online necesitan servidor"
        }
      },
      {
        name: "DEMORIX // GRIND",
        thumb: MEDIA + "projects/grind.jpg",
        href: "https://demorix777.github.io/demorix-grind/",
        badge: { ru: "живой сайт", en: "live site", es: "sitio en vivo" },
        tag: {
          ru: "Steam и PSN в одном флексе: статистика, платины, прогресс.",
          en: "Steam and PSN flex in one place: stats, platinums, progress.",
          es: "Steam y PSN en un solo flex: estadísticas, platinos, progreso."
        }
      },
      {
        name: "COMPLETIONIST",
        thumb: MEDIA + "projects/completionist.jpg",
        href: "https://demorix777.github.io/completionist-site/",
        badge: { ru: "живой сайт", en: "live site", es: "sitio en vivo" },
        tag: {
          ru: "Трекер 100% в Steam: что добивать, сколько осталось и зачем.",
          en: "A Steam 100% tracker: what to finish, how much is left and why.",
          es: "Rastreador de 100% en Steam: qué terminar y cuánto falta."
        }
      },
      {
        name: "THE SKEPTIC REPORT",
        thumb: MEDIA + "projects/skeptic-report.jpg",
        href: "https://demorix777.github.io/demorix-hub/projects/skeptic-report/",
        badge: { ru: "живой сайт", en: "live site", es: "sitio en vivo" },
        tag: {
          ru: "Архив полевых отчётов и досье в эстетике Windows 2000.",
          en: "A field-report and dossier archive in Windows 2000 aesthetics.",
          es: "Archivo de informes y expedientes con estética de Windows 2000."
        }
      }
    ],

    timeline: [
      {
        date: "2022 — 2025", dot: "amber",
        title: { ru: "Начало пути в Roblox", en: "Starting in Roblox", es: "El comienzo en Roblox" },
        text: { ru: "Первый ноутбук открыл путь к курсам Lua. Через три года — участие с командой в INSPIRE CHALLENGE 2025.", en: "My first laptop led me to Lua courses. Three years later, I joined INSPIRE CHALLENGE 2025 with my team.", es: "Mi primer portátil me llevó a los cursos de Lua. Tres años después participé en INSPIRE CHALLENGE 2025 con mi equipo." }
      },
      {
        date: "2026", dot: "blue",
        title: { ru: "Изучение Python", en: "Learning Python", es: "Aprendiendo Python" },
        text: { ru: "Первые программы на Python, изучение алгоритмов защиты данных и создание инструментов тестирования на проникновение.", en: "First Python programs, data protection algorithms and penetration-testing tools.", es: "Primeros programas en Python, algoritmos de protección de datos y herramientas de pruebas de penetración." }
      },
      {
        date: "2026", dot: "wine",
        title: { ru: "Инженерия и системы безопасности", en: "Engineering & security systems", es: "Ingeniería y sistemas de seguridad" },
        text: { ru: "Камеры наблюдения с датчиком движения: снимок события и уведомление владельцу через собственную программу.", en: "Motion-sensor cameras that capture an event and notify their owner through my own program.", es: "Cámaras con sensor de movimiento que capturan un evento y avisan al propietario mediante mi programa." }
      },
      {
        date: "2023 — 2026", dot: "amber",
        title: { ru: "Увлечение фотографией", en: "Photography", es: "Fotografía" },
        text: { ru: "Fujifilm FinePix X100 2011 года сначала ждала своего часа, а к августу 2026 стала инструментом для художественной фотографии.", en: "A 2011 Fujifilm FinePix X100 waited for its moment; by August 2026 it became my tool for artistic photography.", es: "Una Fujifilm FinePix X100 de 2011 esperó su momento; en agosto de 2026 se convirtió en mi herramienta artística." }
      }
    ],

    social: [
      { label: "Instagram", url: "https://www.instagram.com/demorix777/", emoji: "📸" },
      { label: "YouTube", url: "https://www.youtube.com/@konfeta4573", emoji: "▶️" },
      { label: "TikTok", url: "https://www.tiktok.com/@_realdemor1313_", emoji: "🎵" },
      { label: "Steam", url: "https://steamcommunity.com/id/Demorix777/", emoji: "🎮" }
    ],

    music: [
      { title: "Молчат Дома — Судно", src: MEDIA + "molchat-doma.mp3" },
      { title: "Кино — Мама", src: MEDIA + "kino-mama.mp3" },
      { title: "Кино — Последний герой", src: MEDIA + "kino-last-hero.mp3" }
    ],

    /* Звуки сайта и пасхалки. Пустая строка = выключено. */
    sfx: {
      click: "",
      hack: MEDIA + "hack.mp3",
      museum: MEDIA + "museum-audio.mp3",
      narrator: MEDIA + "narrator.mp3",
      door: MEDIA + "door-creak.mp3",
      credits: MEDIA + "credits-music.mp3"
    },

    emoji: {
      brand: "",
      music: "🎧",
      kickers: { story: "🛤️", gallery: "📷", projects: "🧩", stats: "📊" },
      stats: { games: "🎮", perfect: "🏆", tiktok: "🎵", youtube: "▶️", achievements: "🏅", instagram: "📸" },
      admin: "⚙️"
    },

    /* События — плашка под шапкой. active:true = показывать. */
    events: [
      {
        emoji: "✨",
        text: { ru: "Сайт теперь обновляется с телефона — прямо из админки", en: "The site is now editable from the admin panel", es: "El sitio ya se puede editar desde el panel de administración" },
        url: "",
        active: false
      }
    ]
  };

  var LS_KEY = "demorix_content_v1";
  var LS_LANG = "demorix_lang";

  function isObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function mergeDeep(base, patch) {
    if (patch === undefined) return base;
    if (!isObj(base) || !isObj(patch)) return patch;
    var out = {};
    var k;
    for (k in base) out[k] = base[k];
    for (k in patch) out[k] = k in base ? mergeDeep(base[k], patch[k]) : patch[k];
    return out;
  }

  var state = {
    data: clone(DEFAULTS),
    mode: "demo",
    client: null,
    error: ""
  };

  function cfg() { return window.SITE_CONFIG || {}; }
  function isLive() { return !!(cfg().supabaseUrl && cfg().supabaseAnonKey); }

  function loadSdk() {
    if (window.supabase) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
      s.onload = resolve;
      s.onerror = function () { reject(new Error("supabase-js не загрузился")); };
      document.head.appendChild(s);
    });
  }

  function getClient() {
    if (state.client) return Promise.resolve(state.client);
    if (!isLive()) return Promise.resolve(null);
    return loadSdk().then(function () {
      state.client = window.supabase.createClient(cfg().supabaseUrl, cfg().supabaseAnonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      return state.client;
    });
  }

  function readLocal() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function init() {
    if (isLive()) {
      return getClient().then(function (client) {
        return client.from("site_content").select("key,value");
      }).then(function (res) {
        if (res.error) throw res.error;
        var remote = {};
        (res.data || []).forEach(function (row) { remote[row.key] = row.value; });
        state.mode = "live";
        state.data = mergeDeep(clone(DEFAULTS), remote);
        return state.data;
      }).catch(function (err) {
        state.error = String(err && err.message ? err.message : err);
        state.mode = "demo";
        state.data = mergeDeep(clone(DEFAULTS), readLocal() || {});
        return state.data;
      });
    }
    state.mode = "demo";
    state.data = mergeDeep(clone(DEFAULTS), readLocal() || {});
    return Promise.resolve(state.data);
  }

  function save(key, value) {
    state.data = mergeDeep(state.data, (function () { var o = {}; o[key] = value; return o; })());
    if (state.mode === "live" && state.client) {
      return state.client.from("site_content").upsert({
        key: key,
        value: value,
        updated_at: new Date().toISOString()
      }, { onConflict: "key" }).then(function (res) {
        if (res.error) throw res.error;
        return true;
      });
    }
    var local = readLocal() || {};
    local[key] = value;
    try { localStorage.setItem(LS_KEY, JSON.stringify(local)); } catch (e) {}
    return Promise.resolve(true);
  }

  function resetLocal() {
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    state.data = clone(DEFAULTS);
  }

  function text(lang, key) {
    var l = state.data.texts[lang] || state.data.texts.ru;
    var v = l && l[key];
    if (v === undefined || v === null || v === "") v = state.data.texts.ru[key];
    return v === undefined ? "" : v;
  }

  function fmt(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] !== undefined ? vars[k] : m;
    });
  }

  /* Язык: ?lang= → ранее выбранный вручную → браузер → ru */
  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && /^(ru|en|es)$/.test(q)) return q;
    var saved = "";
    try { saved = localStorage.getItem(LS_LANG) || ""; } catch (e) {}
    if (/^(ru|en|es)$/.test(saved)) return saved;
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || "").toLowerCase();
      if (code.indexOf("es") === 0) return "es";
      if (code.indexOf("ru") === 0 || code.indexOf("be") === 0 || code.indexOf("uk") === 0 || code.indexOf("kk") === 0) return "ru";
      if (code.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function rememberLang(lang) {
    try { localStorage.setItem(LS_LANG, lang); } catch (e) {}
  }

  window.SiteContent = {
    DEFAULTS: DEFAULTS,
    LS_KEY: LS_KEY,
    init: init,
    save: save,
    resetLocal: resetLocal,
    getClient: getClient,
    text: text,
    fmt: fmt,
    pickLang: pickLang,
    rememberLang: rememberLang,
    clone: clone,
    mergeDeep: mergeDeep,
    get data() { return state.data; },
    get mode() { return state.mode; },
    get error() { return state.error; },
    get isLive() { return isLive(); }
  };
})();
