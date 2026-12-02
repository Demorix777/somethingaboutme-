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
        projectsText: "Нажми на карточку — расскажу, что это за штука. Внутри кнопки: открыть сайт или скачать сборку.",
        projectsAll: "Все проекты — каталог",
        catalogueTitle: "Каталог проектов",
        catalogueText: "Игры, сайты, приложения и моды — с описанием, стеком и ссылками.",
        catalogueGo: "Посмотреть",
        projectOpen: "открыть",
        kindGame: "игра",
        kindSite: "сайт",
        kindApp: "приложение",
        kindMod: "мод",
        statusLive: "работает",
        statusWip: "в работе",
        statusLocal: "локально",
        projectDetails: "Подробнее",
        projectOpenSite: "Открыть сайт",
        projectDownload: "Скачать",
        projectRepo: "Исходники",
        projectNoSite: "Онлайн-версии нет — только сборка",
        projectClose: "Закрыть",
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
        projectsText: "Tap a card and I'll explain what it is. Inside: open the site or grab the build.",
        projectsAll: "All projects — catalogue",
        catalogueTitle: "Project catalogue",
        catalogueText: "Games, sites, apps and mods — with a description, stack and links.",
        catalogueGo: "Have a look",
        projectOpen: "open",
        kindGame: "game",
        kindSite: "site",
        kindApp: "app",
        kindMod: "mod",
        statusLive: "live",
        statusWip: "in progress",
        statusLocal: "local",
        projectDetails: "Details",
        projectOpenSite: "Open site",
        projectDownload: "Download",
        projectRepo: "Source",
        projectNoSite: "No online version — build only",
        projectClose: "Close",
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
        projectsText: "Pulsa una tarjeta y te cuento qué es. Dentro: abrir el sitio o descargar la build.",
        projectsAll: "Todos los proyectos — catálogo",
        catalogueTitle: "Catálogo de proyectos",
        catalogueText: "Juegos, sitios, apps y mods — con descripción, stack y enlaces.",
        catalogueGo: "Ver",
        projectOpen: "abrir",
        kindGame: "juego",
        kindSite: "sitio",
        kindApp: "app",
        kindMod: "mod",
        statusLive: "en vivo",
        statusWip: "en obras",
        statusLocal: "local",
        projectDetails: "Más info",
        projectOpenSite: "Abrir sitio",
        projectDownload: "Descargar",
        projectRepo: "Código",
        projectNoSite: "No hay versión online — solo la build",
        projectClose: "Cerrar",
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

    /* Проекты на главной: карточка открывает описание, оттуда — сайт, сборка или исходники.
       Данные собраны из каталога demorix-hub; сайт проекта — своя GitHub-страница, если она есть. */
    projects: [
      {
        slug: "chaos-chess",
        name: "CHAOS CHESS",
        kind: "game",
        status: "live",
        year: "2026",
        thumb: MEDIA + "projects/chaos-chess.jpg",
        tag: { ru: "Шахматы, которые сходят с ума", en: "Chess that goes insane", es: "Ajedrez que se vuelve loco" },
        desc: { ru: "Обычные шахматы — скучно: каждые 25 секунд на доску падает бутылка, прилетает НЛО с коровами или доска поворачивается на 90°. 301 ивент, боссы и рейтинг Эло с нуля.", en: "Regular chess is boring: every 25 seconds a giant bottle lands on the board, a UFO drops cows, or the board rotates 90°. 301 events, bosses and an Elo ladder from zero.", es: "El ajedrez normal aburre: cada 25 segundos cae una botella gigante, un OVNI suelta vacas o el tablero gira 90°. 301 eventos, jefes y Elo desde cero." },
        features: {
          ru: ["301 случайный ивент и боссы", "Живые соперники, рейтинг Эло", "13 языков интерфейса", "Один HTML — без сборки"],
          en: ["301 random events and bosses", "Live opponents, Elo rating", "13 UI languages", "One HTML file, no build"],
          es: ["301 eventos aleatorios y jefes", "Rivales reales, rating Elo", "Interfaz en 13 idiomas", "Un HTML, sin compilar"],
        },
        site: "https://demorix777.github.io/chaos-chess/",
        repo: "https://github.com/Demorix777/chaos-chess",
        hint: { ru: "онлайн-партии требуют Node-сервера: на сайте работают бот и игра вдвоём", en: "online matches need a Node server: the site has bot and hot-seat play", es: "las partidas online necesitan servidor Node: hay bot y dos jugadores" },
      },
      {
        slug: "skeptic-report",
        name: "THE SKEPTIC REPORT",
        kind: "site",
        status: "live",
        year: "2026",
        thumb: MEDIA + "projects/skeptic-report.jpg",
        tag: { ru: "Архив полевых отчётов и досье", en: "Field reports and dossier archive", es: "Archivo de informes y expedientes" },
        desc: { ru: "Многостраничные досье из вселенных Voices of the Void, Half-Life, Lethal Company и STALKER в эстетике Windows 2000 / Source Engine. Бэкенд на Supabase, модерация прямо на сайте.", en: "Multi-page dossiers from Voices of the Void, Half-Life, Lethal Company and STALKER, wrapped in Windows 2000 / Source Engine aesthetics. Supabase backend, moderation on the site.", es: "Expedientes de los universos Voices of the Void, Half-Life, Lethal Company y STALKER con estética Windows 2000 / Source Engine. Backend en Supabase y moderación en el sitio." },
        features: {
          ru: ["Досье, статьи и профили", "Комментарии с гифками", "Машинный перевод EN/ES", "Админка без отдельного сервера"],
          en: ["Dossiers, articles, profiles", "Comments with GIFs", "Machine translation EN/ES", "Admin panel, no extra server"],
          es: ["Expedientes, artículos y perfiles", "Comentarios con GIFs", "Traducción EN/ES", "Panel de admin sin servidor aparte"],
        },
        site: "https://demorix777.github.io/skeptic-report/",
        repo: "https://github.com/Demorix777/skeptic-report",
      },
      {
        slug: "signal",
        name: "SIGNAL // RECEIVER",
        kind: "site",
        status: "wip",
        year: "2026",
        thumb: MEDIA + "projects/signal.jpg",
        tag: { ru: "ARG-приёмник в стиле Source Engine", en: "An ARG receiver in Source Engine style", es: "Receptor ARG estilo Source Engine" },
        desc: { ru: "Сайт-приёмник: заставка в духе Source, четыре диапазона частот, камеры, каталог существ и пульт оператора. Часть разделов ещё на переделке.", en: "A receiver site: Source-style boot sequence, four frequency bands, cameras, a creature catalogue and an operator console. Some sections are still being rebuilt.", es: "Un sitio receptor: arranque estilo Source, cuatro bandas de frecuencia, cámaras, catálogo de criaturas y consola del operador. Algunas secciones siguen en obras." },
        features: {
          ru: ["FM / OOB / SW / 0.00 диапазоны", "Камеры и VHS-помехи", "Прогресс открывает частоты", "Живой звук через relay"],
          en: ["FM / OOB / SW / 0.00 bands", "Cameras and VHS noise", "Progress unlocks frequencies", "Live audio via relay"],
          es: ["Bandas FM / OOB / SW / 0.00", "Cámaras y ruido VHS", "El progreso abre frecuencias", "Audio en vivo por relay"],
        },
        site: "https://demorix777.github.io/signal-receiver/",
        repo: "https://github.com/Demorix777/signal-receiver",
      },
      {
        slug: "age-of-ai",
        name: "AGE OF AI: 2026",
        kind: "game",
        status: "live",
        year: "2026",
        thumb: MEDIA + "projects/age-of-ai.jpg",
        tag: { ru: "Глобальная стратегия на настоящей карте", en: "Global strategy on a real world map", es: "Estrategia global en el mapa real" },
        desc: { ru: "235 стран с реальной экономикой и армиями, живая карта (улицы, рельеф, спутник) и ИИ-державы, которые сами решают, с кем воевать.", en: "235 countries with real economies and armies, a live map (streets, terrain, satellite) and AI powers that pick their own wars.", es: "235 países con economía y ejércitos reales, mapa en vivo (calles, relieve, satélite) y potencias IA que eligen sus propias guerras." },
        features: {
          ru: ["Реальные данные Всемирного банка", "4 режима карты", "ИИ-дипломатия и войны", "Сборка для Windows в комплекте"],
          en: ["Real World Bank data", "Four map modes", "AI diplomacy and wars", "Windows build included"],
          es: ["Datos reales del Banco Mundial", "Cuatro modos de mapa", "Diplomacia y guerras por IA", "Incluye build para Windows"],
        },
        site: "https://demorix777.github.io/age-of-ai/",
        download: { url: "https://github.com/Demorix777/demorix-hub/releases/download/v1.0/AgeOfAI2026-Setup.exe", size: "36 МБ", os: "Windows x64" },
        repo: "https://github.com/Demorix777/age-of-ai",
      },
      {
        slug: "faceit",
        name: "ROAD TO 10",
        kind: "site",
        status: "live",
        year: "2026",
        thumb: MEDIA + "projects/faceit.jpg",
        tag: { ru: "Трекер пути до 10 LVL FACEIT", en: "A tracker for the road to FACEIT 10", es: "Rastreador del camino a FACEIT 10" },
        desc: { ru: "Дашборд от 3 до 10 уровня CS2: график Эло по матчам, K/D, ADR, винрейт, «аура» сезона, ИИ-разбор демок и архив хайлайтов со скрытой админкой.", en: "A CS2 dashboard from level 3 to 10: Elo chart per match, K/D, ADR, winrate, season 'aura', AI demo breakdown and a highlight archive with a hidden admin panel.", es: "Panel de CS2 del nivel 3 al 10: gráfico de Elo por partida, K/D, ADR, winrate, 'aura' de temporada, análisis de demos con IA y archivo de highlights." },
        features: {
          ru: ["Живой график Эло", "История матчей с FACEIT API", "ИИ-разбор демок", "Скрытая админка"],
          en: ["Live Elo chart", "Match history via FACEIT API", "AI demo analysis", "Hidden admin panel"],
          es: ["Gráfico de Elo en vivo", "Historial vía FACEIT API", "Análisis de demos con IA", "Panel de admin oculto"],
        },
        site: "https://demorix777.github.io/faceit-journey/",
        repo: "https://github.com/Demorix777/faceit-journey",
        hint: { ru: "демо-данные · живые значения — через локальный сервер", en: "demo data · live values need the local server", es: "datos demo · en vivo con el servidor local" },
      },
      {
        slug: "grind",
        name: "DEMORIX // GRIND",
        kind: "site",
        status: "live",
        year: "2026",
        thumb: MEDIA + "projects/grind.jpg",
        tag: { ru: "Вся библиотека Steam и PSN в одной ленте", en: "Whole Steam and PSN library in one feed", es: "Toda tu biblioteca de Steam y PSN" },
        desc: { ru: "190 игр в Steam и 96 на PlayStation: платины, прогресс по ачивкам, трофейные редкости и блок «сейчас играю». Данные собираются раз в сутки.", en: "190 Steam games and 96 PlayStation ones: platinums, achievement progress, trophy rarity and a 'now playing' block. Data refreshes daily.", es: "190 juegos de Steam y 96 de PlayStation: platinos, progreso de logros, rareza de trofeos y bloque 'jugando ahora'. Datos diarios." },
        features: {
          ru: ["Платины и трофеи", "Прогресс по ачивкам", "Фильтры и кладбище", "Автообновление данных"],
          en: ["Platinums and trophies", "Achievement progress", "Filters and graveyard", "Automatic data refresh"],
          es: ["Platinos y trofeos", "Progreso de logros", "Filtros y cementerio", "Datos automáticos"],
        },
        site: "https://demorix777.github.io/demorix-grind/",
        repo: "https://github.com/Demorix777/demorix-grind",
      },
      {
        slug: "completionist",
        name: "COMPLETIONIST",
        kind: "site",
        status: "live",
        year: "2026",
        thumb: MEDIA + "projects/completionist.jpg",
        tag: { ru: "Сайт трекера достижений Steam", en: "Landing site for the achievement tracker", es: "Sitio del rastreador de logros" },
        desc: { ru: "Лендинг приложения: описание, скачивание последнего релиза, вход через Steam, профиль и мировой лидерборд по «выбитости» библиотеки.", en: "App landing: what it does, latest release download, Steam sign-in, profile and a global leaderboard of library completion.", es: "Landing de la app: qué hace, descarga del último release, acceso con Steam, perfil y clasificación mundial." },
        features: {
          ru: ["Вход через Steam OpenID", "Мировой лидерборд", "Кнопка скачивания релиза", "Работает и без бэкенда"],
          en: ["Steam OpenID sign-in", "Global leaderboard", "Release download button", "Works without a backend"],
          es: ["Acceso con Steam OpenID", "Clasificación mundial", "Descarga del release", "Funciona sin backend"],
        },
        site: "https://demorix777.github.io/completionist-site/",
        repo: "https://github.com/Demorix777/completionist-site",
      },
      {
        slug: "demolixion",
        name: "Demolixion",
        kind: "app",
        status: "local",
        year: "2026",
        thumb: MEDIA + "projects/demolixion.jpg",
        tag: { ru: "Трейнер для PEAK в стиле WeMod", en: "A WeMod-style trainer for PEAK", es: "Entrenador estilo WeMod para PEAK" },
        desc: { ru: "Мод-меню для кооперативной PEAK: стамина, прыжки, неуязвимость и прочее — по договорённости с друзьями. Смещения полей ищутся в рантайме по именам, без хардкода.", en: "A mod menu for co-op PEAK: stamina, jumps, invincibility and more — with friends who agreed to it. Field offsets are discovered at runtime by name, nothing hardcoded.", es: "Menú de mods para PEAK cooperativo: estamina, saltos, invencibilidad y más, siempre con amigos de acuerdo. Los offsets se buscan en runtime por nombre." },
        features: {
          ru: ["Тёмная тема WeMod", "Категории, тумблеры, слайдеры", "Автопоиск смещений в памяти", "Сборка exe + установщик"],
          en: ["Dark WeMod theme", "Categories, toggles, sliders", "Runtime offset discovery", "exe build and installer"],
          es: ["Tema oscuro WeMod", "Categorías y deslizadores", "Offsets en runtime", "exe e instalador"],
        },
        download: { url: "https://github.com/Demorix777/demorix-hub/releases/download/v1.0/Demolixion-0.1-win64.exe", size: "39 МБ", os: "Windows x64" },
      },
      {
        slug: "completionist-app",
        name: "COMPLETIONIST Desktop",
        kind: "app",
        status: "wip",
        year: "2026",
        thumb: MEDIA + "projects/completionist-app.jpg",
        tag: { ru: "Локальный трекер сложности платины", en: "A local difficulty tracker for 100% runs", es: "Rastreador local de dificultad de 100%" },
        desc: { ru: "Программа читает библиотеку Steam, раскладывает ачивки по редкости и считает рейтинг «душности» добивания до 100%. Есть фильтры, рулетка и ИИ-штурман по гайдам.", en: "Reads your Steam library, grades achievements by rarity and scores how tedious each 100% would be. Filters, a roulette and an AI guide navigator included.", es: "Lee tu biblioteca de Steam, clasifica logros por rareza y calcula lo pesado que sería el 100%. Incluye filtros, ruleta y copiloto de guías con IA." },
        features: {
          ru: ["Градация ачивок по редкости", "Рейтинг «душности» 100%", "Рулетка «что добить»", "Данные только локально"],
          en: ["Achievements graded by rarity", "Tedium score for 100%", "'What to finish' roulette", "Everything stays local"],
          es: ["Logros por rareza", "Puntuación de tedio", "Ruleta de qué terminar", "Todo en local"],
        },
        download: { url: "https://github.com/Demorix777/completionist-releases/releases/latest/download/COMPLETIONIST-0.5.3-setup.exe", size: "25 МБ", os: "Windows" },
        repo: "https://github.com/Demorix777/completionist-releases",
      },
      {
        slug: "demolink",
        name: "demolink",
        kind: "app",
        status: "wip",
        year: "2026",
        thumb: MEDIA + "projects/demolink.jpg",
        tag: { ru: "Экран, курсор и голос другу по P2P", en: "Screen, cursor and voice to a friend over P2P", es: "Pantalla, cursor y voz por P2P" },
        desc: { ru: "Лёгкое приложение для Windows: трансляция экрана и системного звука, второй курсор поверх всех окон, указка, голосовой чат и управление — только по явному согласию владельца.", en: "A small Windows app: share screen and system audio, draw a second cursor on top of every window, point at things, talk, and hand over control only when the owner agrees.", es: "App ligera para Windows: comparte pantalla y audio del sistema, dibuja un segundo cursor sobre todas las ventanas, señala, habla y cede el control solo con permiso." },
        features: {
          ru: ["P2P без белого IP", "Второй курсор и указка", "Управление по согласию", "Автообновление"],
          en: ["P2P, no static IP needed", "Second cursor and pointer", "Control only by consent", "Auto-update"],
          es: ["P2P sin IP fija", "Segundo cursor y puntero", "Control con consentimiento", "Autoactualización"],
        },
        download: { url: "https://github.com/Demorix777/demorix-hub/releases/download/v1.0/demolink-0.2.0-setup.exe", size: "153 МБ", os: "Windows x64" },
      },
      {
        slug: "lambdanet",
        name: "LambdaNet",
        kind: "app",
        status: "wip",
        year: "2026",
        thumb: MEDIA + "projects/lambdanet.jpg",
        tag: { ru: "Своя интернет-радиостанция", en: "Your own internet radio station", es: "Tu propia emisora de radio" },
        desc: { ru: "Локальный прототип платформы интернет-радио: регистрация, своя станция с частотой на шкале, загрузка треков, плейлисты и живой микрофон из браузера.", en: "A local prototype of an internet radio platform: sign up, get a station with a dial frequency, upload tracks, build playlists and go live from the browser.", es: "Prototipo local de plataforma de radio por internet: registro, emisora con frecuencia en el dial, subida de temas, listas y micrófono en vivo desde el navegador." },
        features: {
          ru: ["Станция с частотой 87–108", "Плейлисты и метаданные", "Живой микрофон", "Пароли только хешем"],
          en: ["Station with 87–108 dial", "Playlists and metadata", "Live microphone", "Passwords stored as hashes"],
          es: ["Emisora en el dial 87–108", "Listas y metadatos", "Micrófono en vivo", "Contraseñas con hash"],
        },
        download: { url: "https://github.com/Demorix777/demorix-hub/releases/download/v1.0/lambdanet-source.zip", size: "0,5 МБ", os: "Node.js 18+" },
      },
      {
        slug: "mobtalk",
        name: "MobTalk",
        kind: "mod",
        status: "wip",
        year: "2026",
        thumb: MEDIA + "projects/mobtalk.jpg",
        tag: { ru: "ИИ-диалоги с мобами в Minecraft", en: "AI conversations with Minecraft mobs", es: "Diálogos con IA para los mobs" },
        desc: { ru: "Fabric-мод, который даёт каждому мобу характер, память и голос: диалоги идут через DeepSeek, речь распознаётся Vosk. Мобы помнят, что ты им сделал.", en: "A Fabric mod giving every mob a personality, memory and a voice: dialogue runs through DeepSeek, speech recognition through Vosk. Mobs remember what you did to them.", es: "Mod de Fabric que da a cada mob personalidad, memoria y voz: el diálogo pasa por DeepSeek y la voz por Vosk. Los mobs recuerdan lo que les hiciste." },
        features: {
          ru: ["Характер и память у каждого моба", "Диалоги через DeepSeek", "Распознавание речи (Vosk)", "Работает офлайн-сервером"],
          en: ["Per-mob personality and memory", "Dialogue via DeepSeek", "Speech recognition (Vosk)", "Runs on a local server"],
          es: ["Personalidad y memoria por mob", "Diálogo con DeepSeek", "Reconocimiento de voz (Vosk)", "Funciona en servidor local"],
        },
        download: { url: "https://github.com/Demorix777/demorix-hub/releases/download/v1.0/mobtalk-26.1.2-1.0.6.jar", size: "25 МБ", os: "Fabric 26.1.2" },
      },
      {
        slug: "friendinvite",
        name: "FriendInvite P2P",
        kind: "mod",
        status: "wip",
        year: "2026",
        thumb: MEDIA + "projects/friendinvite.jpg",
        tag: { ru: "Друзья на сервер без белого IP", en: "Friends join your world without a static IP", es: "Amigos en tu mundo sin IP fija" },
        desc: { ru: "Мод-приглашение: друг заходит в твой мир по ссылке, хосту не нужен проброс портов. Есть пиратская сборка отдельным вариантом.", en: "An invite mod: a friend joins your world from a link and the host needs no port forwarding. Separate build for cracked clients.", es: "Mod de invitación: un amigo entra a tu mundo con un enlace, sin abrir puertos. Hay build aparte para clientes no oficiales." },
        features: {
          ru: ["Вход по ссылке-приглашению", "Без проброса портов", "Сборки под лицензию и пиратку", "Версии 26.2 Fabric"],
          en: ["Join via invite link", "No port forwarding", "Licensed and cracked builds", "Fabric 26.2"],
          es: ["Entrada por enlace", "Sin abrir puertos", "Builds oficial y alternativa", "Fabric 26.2"],
        },
      },
      {
        slug: "minecraft-suite",
        name: "Minecraft: сборник модов",
        kind: "mod",
        status: "wip",
        year: "2026",
        thumb: MEDIA + "projects/minecraft-suite.jpg",
        tag: { ru: "AirRaid, CountryCraft, Ecosystem и другие", en: "AirRaid, CountryCraft, Ecosystem and more", es: "AirRaid, CountryCraft, Ecosystem y más" },
        desc: { ru: "Пачка собственных Fabric-модов: авианалёты и бомбоубежища, страны и гражданство, экосистема с миграциями, Truman Society, Chunk by Chunk, HMI.", en: "A set of Fabric mods: air raids and shelters, countries and citizenship, an ecosystem with migrations, Truman Society, Chunk by Chunk, HMI.", es: "Colección de mods Fabric: ataques aéreos y refugios, países y ciudadanía, ecosistema con migraciones, Truman Society, Chunk by Chunk, HMI." },
        features: {
          ru: ["AirRaid — налёты и укрытия", "CountryCraft — страны", "Ecosystem — миграции животных", "Truman Society — симуляция"],
          en: ["AirRaid — raids and shelters", "CountryCraft — nations", "Ecosystem — migrations", "Truman Society — simulation"],
          es: ["AirRaid — ataques y refugios", "CountryCraft — países", "Ecosystem — migraciones", "Truman Society — simulación"],
        },
      },
      {
        slug: "minecraft-plugins",
        name: "Spigot-плагины",
        kind: "mod",
        status: "local",
        year: "2025",
        thumb: MEDIA + "projects/minecraft-plugins.jpg",
        tag: { ru: "PremiumGuard, FastLogIpRU, Telegram-вайтлист", en: "PremiumGuard, FastLogIpRU, Telegram whitelist", es: "PremiumGuard, FastLogIpRU, whitelist de Telegram" },
        desc: { ru: "Плагины для своего сервера: проверка лицензии, быстрый вход по IP, вайтлист через Telegram-бота и набор Skript-скриптов для ивентов.", en: "Plugins for a private server: account checks, quick IP login, a whitelist driven by a Telegram bot and a set of Skript event scripts.", es: "Plugins para un servidor propio: verificación de cuentas, acceso rápido por IP, whitelist con bot de Telegram y scripts de Skript." },
        features: {
          ru: ["PremiumGuard — лицензии", "FastLogIpRU — вход по IP", "Вайтлист через Telegram", "Skript-ивенты"],
          en: ["PremiumGuard — account checks", "FastLogIpRU — IP login", "Whitelist via Telegram", "Skript events"],
          es: ["PremiumGuard — cuentas", "FastLogIpRU — acceso por IP", "Whitelist por Telegram", "Eventos en Skript"],
        },
      },
      {
        slug: "backrooms-pack",
        name: "Backrooms 26.2",
        kind: "mod",
        status: "local",
        year: "2026",
        thumb: MEDIA + "projects/backrooms-pack.jpg",
        tag: { ru: "Лиминальный ресурспак", en: "A liminal resource pack", es: "Paquete de recursos liminal" },
        desc: { ru: "Текстуры и звуки в эстетике Backrooms для Minecraft 26.2: жёлтые коридоры, гул ламп, шум плёнки. Ставится одним архивом.", en: "Backrooms-flavoured textures and sounds for Minecraft 26.2: yellow corridors, humming lamps, tape hiss. Drop-in archive.", es: "Texturas y sonidos estilo Backrooms para Minecraft 26.2: pasillos amarillos, zumbido de lámparas, ruido de cinta. Un solo archivo." },
        features: {
          ru: ["Свои текстуры блоков", "Звуки ламп и гул", "Шум VHS-плёнки", "Minecraft 26.2"],
          en: ["Custom block textures", "Humming lamp sounds", "VHS tape noise", "Minecraft 26.2"],
          es: ["Texturas propias", "Sonido de lámparas", "Ruido VHS", "Minecraft 26.2"],
        },
        download: { url: "https://github.com/Demorix777/demorix-hub/releases/download/v1.0/backrooms-26.2-resourcepack.zip", size: "1,2 МБ", os: "Minecraft 26.2" },
      },
      {
        slug: "gmod-swep",
        name: "Russian Roulette SWEP",
        kind: "mod",
        status: "local",
        year: "2025",
        thumb: MEDIA + "projects/gmod-swep.jpg",
        tag: { ru: "Русская рулетка для Garry's Mod", en: "Russian roulette for Garry's Mod", es: "Ruleta rusa para Garry's Mod" },
        desc: { ru: "Оружие-аддон: револьвер с одним патроном, анимации, звуки и режим, где NPC стреляют сами. Собирается в .gma одной командой.", en: "A weapon addon: one bullet in the cylinder, custom animations, sounds and a mode where NPCs pull the trigger themselves. Packs into .gma in one command.", es: "Addon de arma: un cartucho en el tambor, animaciones y sonidos propios y un modo donde los NPC disparan solos. Se empaqueta en .gma." },
        features: {
          ru: ["Своя модель и звук", "Режим NPC-автострельбы", "Настройки шанса", "Совместимо с Sandbox"],
          en: ["Custom model and sound", "NPC auto-fire mode", "Chance settings", "Sandbox compatible"],
          es: ["Modelo y sonido propios", "Modo NPC automático", "Ajustes de probabilidad", "Compatible con Sandbox"],
        },
        download: { url: "https://github.com/Demorix777/demorix-hub/releases/download/v1.0/gmod-weapon-scanner.zip", size: "5 КБ", os: "Garry's Mod" },
      },
      {
        slug: "gmod-signal",
        name: "SIGNAL // GMod",
        kind: "mod",
        status: "local",
        year: "2025",
        thumb: MEDIA + "projects/gmod-signal.jpg",
        tag: { ru: "Камеры, частоты и крипи-события", en: "Cameras, frequencies and creepy events", es: "Cámaras, frecuencias y eventos creepy" },
        desc: { ru: "Аддон для Garry's Mod: камеры наблюдения на любой карте, приёмник с частотами, события в духе крипипасты и рация. Без внешних сервисов.", en: "A Garry's Mod addon: surveillance cameras on any map, a frequency receiver, creepypasta events and a radio. No external services.", es: "Addon de Garry's Mod: cámaras en cualquier mapa, receptor de frecuencias, eventos creepypasta y radio. Sin servicios externos." },
        features: {
          ru: ["Камеры на любой карте", "Приёмник с частотами", "Рация между игроками", "Версии 0.3 – 0.9"],
          en: ["Cameras on any map", "Frequency receiver", "Player radio", "Versions 0.3 – 0.9"],
          es: ["Cámaras en cualquier mapa", "Receptor de frecuencias", "Radio entre jugadores", "Versiones 0.3 – 0.9"],
        },
        download: { url: "https://github.com/Demorix777/demorix-hub/releases/download/v1.0/gmod-signal-receiver-0.9.2.zip", size: "0,6 МБ", os: "Garry's Mod" },
      },
      {
        slug: "roblox",
        name: "Roblox / Luau",
        kind: "mod",
        status: "local",
        year: "2025",
        thumb: MEDIA + "projects/roblox.jpg",
        tag: { ru: "Скрипты и модули для Roblox Studio", en: "Scripts and modules for Roblox Studio", es: "Scripts y módulos para Roblox Studio" },
        desc: { ru: "Рабочая папка под Roblox: серверные скрипты, общие модули и структура, синхронизируемая с Studio через Rojo.", en: "A Roblox workspace: server scripts, shared modules and a layout that syncs into Studio through Rojo.", es: "Carpeta de trabajo de Roblox: scripts de servidor, módulos compartidos y estructura sincronizada con Studio vía Rojo." },
        features: {
          ru: ["Структура под Rojo", "Server / Client разделение", "Модули в ReplicatedStorage", "Конфиги отдельно"],
          en: ["Rojo-ready layout", "Server / client split", "Modules in ReplicatedStorage", "Configs kept apart"],
          es: ["Estructura para Rojo", "Servidor / cliente", "Módulos compartidos", "Configs aparte"],
        },
      },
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
      { label: "Instagram", url: "https://www.instagram.com/demorix777/", emoji: "" },
      { label: "YouTube", url: "https://www.youtube.com/@konfeta4573", emoji: "" },
      { label: "TikTok", url: "https://www.tiktok.com/@_realdemor1313_", emoji: "" },
      { label: "Steam", url: "https://steamcommunity.com/id/Demorix777/", emoji: "" }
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
      music: "",
      kickers: { story: "", gallery: "", projects: "", stats: "" },
      stats: { games: "", perfect: "", tiktok: "", youtube: "", achievements: "", instagram: "" },
      admin: ""
    },

    /* События — плашка под шапкой. active:true = показывать. */
    events: [
      {
        emoji: "",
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
