(() => {
  "use strict";

  const root = document.documentElement;
  const filters = document.querySelector("#lesson-filters");
  const grid = document.querySelector("#lesson-grid");
  const dialog = document.querySelector("#lesson-dialog");
  const dialogMedia = document.querySelector("#dialog-media");
  const dialogNote = document.querySelector("#dialog-note");
  const nav = document.querySelector("#primary-nav");
  const menu = document.querySelector(".menu-button");
  const languageLabels = { en: "captionsEnglish", az: "captionsAzerbaijani", ru: "captionsRussian" };
  const categories = new Map(academyCategories.map((category, index) => [category.id, {
    ...category, number: String(index + 1).padStart(2, "0")
  }]));
  const copyNodes = Array.from(document.querySelectorAll("[data-t]"), node => ({
    node, key: node.dataset.t, english: node.textContent
  }));
  let language = "en";
  let categoryFilter = "all";
  let openedLesson = null;
  let activeTrigger = null;

  const msg = key => kartLumoCopy[language][key] ?? kartLumoCopy.en[key] ?? "";
  const localize = value => value[language] ?? value.en;
  const el = (tag, className = "", value = "") => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  };

  function safeUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value.trim(), location.href);
      if (["http:", "https:"].includes(url.protocol)) return url;
      if (location.protocol === "file:" && url.protocol === "file:" && !/^(?:[a-z]+:|[/\\])/i.test(value.trim())) return url;
    } catch {
      return null;
    }
    return null;
  }

  function configuredLink(id, value) {
    const link = document.getElementById(id);
    const url = safeUrl(value);
    link.hidden = !url;
    if (url) link.href = url.href;
    return Boolean(url);
  }

  function configuredImage(id, placeholderId, value, alt) {
    const image = document.getElementById(id);
    const url = safeUrl(value);
    image.alt = alt;
    if (!url) return;
    const empty = placeholderId && document.getElementById(placeholderId);
    image.hidden = false;
    if (empty) empty.hidden = true;
    image.addEventListener("error", () => {
      image.hidden = true;
      if (empty) empty.hidden = false;
    }, { once: true });
    if (image.src !== url.href) image.src = url.href;
    if (image.complete && !image.naturalWidth) {
      image.hidden = true;
      if (empty) empty.hidden = false;
    }
  }

  function renderProjectDetails() {
    const { facility, founderPhoto, contactEmail, statistics } = kartLumoSettings;
    configuredLink("facility-link", facility.website);
    configuredImage("facility-photo", "facility-empty", facility.photo, msg("venueAlt"));
    configuredImage("facility-logo", null, facility.logo, msg("venueLogo"));
    configuredImage("founder-photo", "founder-empty", founderPhoto, msg("founderAlt"));
    const hasDocuments = configuredLink("documents-link", facility.documentation);
    document.getElementById("documents-link").textContent = msg("docsOpen");
    document.getElementById("documents-status").hidden = hasDocuments;

    const email = contactEmail.trim();
    const showEmail = /^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(email);
    const contact = document.querySelector("#contact-email");
    contact.hidden = !showEmail;
    document.querySelector("#contact-pending").hidden = showEmail;
    if (showEmail) {
      contact.textContent = email;
      contact.href = "mailto:" + email;
    }

    const verified = entry => entry.verified === true && Boolean(entry.source?.trim()) &&
      Number.isSafeInteger(entry.value) && entry.value >= 0;
    document.querySelector("#category-total").textContent = formatNumber(categories.size);
    document.querySelector("#metrics").replaceChildren(...statistics.map(entry => {
      const wrapper = el("div");
      wrapper.append(el("dt", "", msg(entry.key)), el("dd", "", verified(entry) ? formatNumber(entry.value) : msg("pendingMetric")));
      return wrapper;
    }));
    document.querySelector("#metrics-note").hidden = statistics.every(verified);
  }

  function formatNumber(value) {
    return new Intl.NumberFormat(language).format(value);
  }

  function buildFilters() {
    filters.replaceChildren();
    for (const item of [{ id: "all", key: "all" }, ...categories.values()]) {
      const button = el("button");
      button.type = "button";
      button.dataset.filter = item.id;
      if (item.number) button.append(el("span", "filter-number", item.number));
      button.append(document.createTextNode(msg(item.key)));
      button.setAttribute("aria-pressed", String(item.id === categoryFilter));
      filters.append(button);
    }
  }

  function videoEmbed(url) {
    const host = url.hostname.replace(/^www\./, "");
    const segments = url.pathname.split("/").filter(Boolean);
    if (["youtube.com", "m.youtube.com", "youtube-nocookie.com", "youtu.be"].includes(host)) {
      const id = host === "youtu.be" ? segments[0] : url.searchParams.get("v") ?? segments[1];
      if (/^[\w-]{11}$/.test(id ?? "")) {
        return "https://www.youtube-nocookie.com/embed/" + id + "?cc_load_policy=1&cc_lang_pref=" + language;
      }
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = segments.find(segment => /^\d+$/.test(segment));
      if (id) return "https://player.vimeo.com/video/" + id + "?texttrack=" + language;
    }
    return null;
  }

  function createCard(lesson) {
    const category = categories.get(lesson.category);
    const card = el("article", "lesson-card");
    const thumbnail = el("div", "thumbnail");
    const thumbnailUrl = safeUrl(lesson.thumbnail);
    if (thumbnailUrl) {
      const poster = el("img", "lesson-poster");
      poster.src = thumbnailUrl.href;
      poster.alt = "";
      poster.loading = "lazy";
      poster.decoding = "async";
      thumbnail.append(poster);
    }
    const drawing = el("canvas", "lesson-art");
    drawing.dataset.drawing = category.art;
    drawing.dataset.variant = lesson.number;
    thumbnail.append(drawing, el("span", "thumbnail-code", lesson.number));
    thumbnail.setAttribute("aria-hidden", "true");

    const detail = el("div", "lesson-content");
    const title = el("h3", "", localize(lesson.title));
    title.id = "title-" + lesson.id;
    card.setAttribute("aria-labelledby", title.id);
    const live = Boolean(safeUrl(lesson.media?.src));
    const status = el("p", "lesson-status", msg(live ? "available" : "soon"));
    if (live) status.classList.add("is-live");
    const watch = el("button", "button button-outline");
    watch.type = "button";
    watch.dataset.lesson = lesson.id;
    watch.setAttribute("aria-haspopup", "dialog");
    watch.setAttribute("aria-label", msg("watch") + " — " + localize(lesson.title));
    const play = el("span", "play-mark");
    play.setAttribute("aria-hidden", "true");
    watch.append(play, document.createTextNode(msg("watch")));

    detail.append(el("p", "lesson-category", msg(category.key)), title, el("p", "lesson-description", localize(lesson.description)), status, watch);
    card.append(thumbnail, detail);
    return card;
  }

  function renderLessons() {
    grid.querySelectorAll("canvas").forEach(canvas => painter?.unobserve(canvas));
    const selected = academyLessons.filter(lesson => categoryFilter === "all" || lesson.category === categoryFilter);
    grid.replaceChildren(...selected.map(createCard));
    const countForms = { one: "countOne", few: "countFew", other: "countMany", many: "countMany" };
    const plural = new Intl.PluralRules(language).select(selected.length);
    document.querySelector("#lesson-count").textContent = (msg(countForms[plural]) || msg("countMany")).replace("{n}", formatNumber(selected.length));
    grid.querySelectorAll("canvas").forEach(canvas => {
      draw(canvas);
      painter?.observe(canvas);
    });
  }

  function openVideoLink(url) {
    const link = el("a", "button button-outline", msg("externalWatch"));
    link.href = url.href;
    if (url.protocol !== "file:") {
      link.target = "_blank";
      link.rel = "noopener";
    }
    return link;
  }

  function renderDialog(lesson) {
    document.querySelector("#dialog-category").textContent =
      msg("lesson") + " " + lesson.number + " / " + msg(categories.get(lesson.category).key);
    document.querySelector("#dialog-title").textContent = localize(lesson.title);
    document.querySelector("#dialog-description").textContent = localize(lesson.description);
    dialogMedia.replaceChildren();
    dialogNote.textContent = "";
    const url = safeUrl(lesson.media?.src);
    if (!url) {
      const placeholder = el("div", "video-placeholder");
      const icon = el("span", "play-mark");
      icon.setAttribute("aria-hidden", "true");
      placeholder.append(icon, el("h3", "", msg("soon")));
      dialogMedia.append(placeholder);
      dialogNote.textContent = msg("placeholderNote");
      return;
    }

    const { media } = lesson;
    const embedded = media.kind !== "video" && videoEmbed(url);
    if (embedded) {
      const frame = el("iframe");
      frame.src = embedded;
      frame.title = localize(lesson.title);
      frame.allow = "fullscreen; encrypted-media; picture-in-picture";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      dialogMedia.append(frame, openVideoLink(url));
      return;
    }

    if (media.kind === "video" || /\.(?:mp4|webm|ogv)$/i.test(url.pathname)) {
      const player = el("video");
      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";
      player.setAttribute("aria-label", localize(lesson.title));
      const poster = safeUrl(lesson.thumbnail);
      if (poster) player.poster = poster.href;

      const captions = Object.entries(media.captions ?? {})
        .map(([locale, value]) => ({ locale, url: safeUrl(value) }))
        .filter(track => languageLabels[track.locale] && track.url);
      if (captions.some(track => track.url.origin !== location.origin)) player.crossOrigin = "anonymous";
      for (const { locale, url: trackUrl } of captions) {
        const track = el("track");
        track.kind = "captions";
        track.srclang = locale;
        track.label = msg(languageLabels[locale]);
        track.src = trackUrl.href;
        track.default = locale === language;
        player.append(track);
      }
      player.addEventListener("error", () => {
        dialogNote.textContent = msg("mediaError");
        dialogMedia.append(openVideoLink(url));
      }, { once: true });
      player.src = url.href;
      dialogMedia.append(player);
      return;
    }

    dialogMedia.append(openVideoLink(url));
  }

  function initialLanguage() {
    const query = new URLSearchParams(location.search).get("lang");
    if (Object.hasOwn(languageLabels, query)) return query;
    try {
      const stored = localStorage.getItem("kartlumo.language");
      if (Object.hasOwn(languageLabels, stored)) return stored;
    } catch { /* file and private browser contexts may restrict storage */ }
    return "en";
  }

  function setLanguage(locale, persist = false) {
    if (!Object.hasOwn(languageLabels, locale)) return;
    language = locale;
    root.lang = locale;
    copyNodes.forEach(({ node, key, english }) => {
      node.textContent = msg(key) || english;
    });
    document.querySelectorAll("[data-aria]").forEach(node => {
      const key = node.dataset.aria;
      const label = msg(key) || copyNodes.find(item => item.key === key)?.english;
      if (label) node.setAttribute("aria-label", label);
    });
    document.title = msg("metadataTitle");
    document.querySelector('meta[name="description"]').content = msg("metadataDescription");
    document.querySelector('meta[property="og:title"]').content = msg("metadataTitle");
    document.querySelector('meta[property="og:description"]').content = msg("metadataDescription");
    document.querySelectorAll(".lang-select").forEach(select => { select.value = locale; });
    document.querySelectorAll("[data-lang]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === locale));
    });
    buildFilters();
    renderLessons();
    renderProjectDetails();
    if (persist) {
      try { localStorage.setItem("kartlumo.language", locale); } catch { /* switching remains available */ }
      if (location.protocol !== "file:") {
        const address = new URL(location.href);
        address.searchParams.set("lang", locale);
        history.replaceState(history.state, "", address);
      }
    }
  }

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  function trackPath(context, points, stroke, width, dash = []) {
    context.strokeStyle = stroke;
    context.lineWidth = width;
    context.setLineDash(dash);
    context.beginPath();
    points(context);
    context.stroke();
    context.setLineDash([]);
  }

  function circuit(p) {
    p.moveTo(154, 109);
    p.bezierCurveTo(236, 29, 383, 20, 472, 55);
    p.bezierCurveTo(515, 73, 502, 138, 454, 135);
    p.lineTo(379, 113);
    p.bezierCurveTo(331, 99, 322, 166, 277, 165);
    p.lineTo(103, 167);
    p.bezierCurveTo(34, 167, 27, 64, 102, 57);
    p.bezierCurveTo(145, 53, 173, 89, 154, 109);
    p.closePath();
  }

  function drawJourney(ctx, w, h) {
    ctx.save();
    ctx.scale(w / 1000, h / 140);
    const route = p => {
      p.moveTo(32, 115);
      p.quadraticCurveTo(75, 115, 99, 80);
      p.lineTo(125, 52);
      p.bezierCurveTo(190, -2, 288, 113, 375, 84);
      p.bezierCurveTo(478, 47, 537, 21, 625, 53);
      p.bezierCurveTo(737, 96, 768, 122, 875, 87);
      p.quadraticCurveTo(924, 68, 968, 31);
    };
    trackPath(ctx, route, "#3a404c", 22);
    trackPath(ctx, route, "#191d25", 18);
    trackPath(ctx, route, "#6b737f", 1, [5, 8]);
    trackPath(ctx, p => { p.moveTo(125, 52); p.bezierCurveTo(190, -2, 288, 113, 375, 84); }, "#ff515b", 2);
    [[125, 52], [375, 84], [625, 53], [875, 87]].forEach(([x, y]) => {
      trackPath(ctx, p => { p.moveTo(x, y + 9); p.lineTo(x, 140); }, "#535b68", 1, [3, 5]);
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#101319";
      ctx.strokeStyle = "#ff515b";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    });
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 2; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? "#e6e6e6" : "#3b414b";
        ctx.fillRect(964 + x * 5, 20 + y * 5, 5, 5);
      }
    }
    ctx.restore();
  }

  function drawCardOrEngineering(ctx, canvas, w, h) {
    const kind = canvas.dataset.drawing;
    const variant = Number(canvas.dataset.variant);
    ctx.save();
    const scale = Math.max(w / 500, h / 192);
    ctx.translate(w / 2, h / 2);
    ctx.scale(scale, scale);
    ctx.translate(-250, -96);
    ctx.fillStyle = "#12151c";
    ctx.fillRect(-150, -45, 800, 280);
    ctx.strokeStyle = "#69758522";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 500; x += 21) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 192); ctx.stroke(); }
    for (let y = 0; y <= 192; y += 21) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(500, y); ctx.stroke(); }
    if (variant > 4) { ctx.translate(500, 0); ctx.scale(-1, 1); }
    const path = kind === "engineering" ? circuit : p => {
      p.moveTo(-25, 153);
      p.bezierCurveTo(62, 153, 100, 154, 147, 110);
      p.bezierCurveTo(205, 56, 210, 35, 281, 48);
      p.bezierCurveTo(360, 60, 345, 136, 418, 133);
      p.lineTo(540, 114);
    };
    ctx.lineCap = "round";
    trackPath(ctx, path, "#49515d", 33);
    trackPath(ctx, path, "#1c222a", 28);
    trackPath(ctx, path, "#8d939b", 1, [5, 7]);
    const hot = kind === "engineering" ? p => { p.moveTo(154, 109); p.bezierCurveTo(236, 29, 383, 20, 472, 55); } :
      p => { p.moveTo(147, 110); p.bezierCurveTo(205, 56, 210, 35, 281, 48); };
    trackPath(ctx, hot, "#ff515b", 2);
    if (kind === "flag") {
      trackPath(ctx, p => { p.moveTo(282, 92); p.lineTo(282, 144); }, "#fff4bf", 2);
      ctx.fillStyle = "#ffce63";
      ctx.beginPath(); ctx.moveTo(282, 92); ctx.lineTo(320, 86); ctx.lineTo(313, 112); ctx.lineTo(282, 118); ctx.closePath(); ctx.fill();
    } else if (kind === "hazard") {
      ctx.fillStyle = "#ff515b";
      ctx.beginPath(); ctx.moveTo(271, 87); ctx.lineTo(291, 121); ctx.lineTo(251, 121); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#12151c"; ctx.fillRect(269, 99, 4, 10); ctx.fillRect(269, 112, 4, 4);
    } else {
      for (const [x, y, angle, color] of [[185, 83, -.78, "#f6f7fa"], [245, 49, -.12, "#ff515b"]]) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
        ctx.fillStyle = color; ctx.fillRect(-9, -5, 18, 10);
        ctx.fillStyle = "#101317"; ctx.fillRect(-2, -3, 6, 6);
        ctx.restore();
      }
      if (kind === "grid") trackPath(ctx, p => { p.moveTo(260, 80); p.lineTo(199, 103); }, "#ff515b", 1, [3, 4]);
    }
    ctx.restore();
  }

  function draw(canvas) {
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 1 || height < 1) return;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    const context = canvas.getContext("2d");
    if (!context) return;
    context.scale(canvas.width / width, canvas.height / height);
    if (canvas.dataset.drawing === "journey") drawJourney(context, width, height);
    else drawCardOrEngineering(context, canvas, width, height);
  }

  const painter = typeof ResizeObserver === "function"
    ? new ResizeObserver(entries => entries.forEach(({ target }) => draw(target)))
    : null;

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button || button.dataset.filter === categoryFilter) return;
    categoryFilter = button.dataset.filter;
    filters.querySelectorAll("button").forEach(item => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    renderLessons();
  });

  grid.addEventListener("click", event => {
    const trigger = event.target.closest("[data-lesson]");
    if (!trigger) return;
    openedLesson = academyLessons.find(lesson => lesson.id === trigger.dataset.lesson);
    if (!openedLesson) return;
    activeTrigger = trigger;
    renderDialog(openedLesson);
    dialog.showModal();
  });

  dialog.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialogMedia.replaceChildren();
    openedLesson = null;
    activeTrigger?.focus();
    activeTrigger = null;
  });

  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  document.querySelectorAll(".lang-select").forEach(select => {
    select.addEventListener("change", () => setLanguage(select.value, true));
  });
  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang, true));
  });

  const navLinks = [...nav.querySelectorAll("a:not(.mobile-learning)")];
  function updateNav() {
    const active = navLinks.reduce((current, link) => {
      const section = document.querySelector(link.hash);
      return section.getBoundingClientRect().top <= 125 ? link : current;
    }, navLinks[0]);
    navLinks.forEach(link => {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  let scrollFrame = 0;
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => { updateNav(); scrollFrame = 0; });
  }, { passive: true });

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: .08 });
    root.classList.add("reveal-ready");
    document.querySelectorAll(".reveal").forEach(node => observer.observe(node));
  }

  setLanguage(initialLanguage());
  document.querySelectorAll("canvas:not(.lesson-art)").forEach(canvas => {
    draw(canvas);
    painter?.observe(canvas);
  });
  updateNav();
})();
