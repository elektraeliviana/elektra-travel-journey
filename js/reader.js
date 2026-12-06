/**
 * Elektra's Wanderings — Dedicated Reading Room Controller (reading-room.html)
 * Handles ?place=<slug> routing, prose comfort controls, reading progress,
 * editorial plate rendering, full-screen keyboard lightbox, and chapter paging.
 */

(function () {
  var FONT_STORAGE_KEY = "wanderings-font-size";
  var FONT_STEPS = [1.03125, 1.15625, 1.28125, 1.375]; // 16.5px, 18.5px, 20.5px, 22px
  var DEFAULT_FONT_INDEX = 1;

  var galleryPlates = [];
  var activePlateIndex = 0;
  var lastFocusedEl = null;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getRequestedSlug(data) {
    var fallback =
      data.places && data.places.ciwidey
        ? "ciwidey"
        : data.order && data.order.length
        ? data.order[0]
        : Object.keys(data.places || {})[0];

    try {
      var params = new URLSearchParams(window.location.search);
      var slug = (params.get("place") || "").trim().toLowerCase();
      if (slug && data.places && data.places[slug]) {
        return slug;
      }
    } catch (err) {
      // Fallback safely if URLSearchParams fails.
    }
    return fallback;
  }

  function getDimensionsForAspect(aspectRatio) {
    var normalized = String(aspectRatio || "16 / 9").replace(/\s+/g, "");
    if (normalized === "16/10") return { width: 1600, height: 1000 };
    if (normalized === "4/3") return { width: 1600, height: 1200 };
    return { width: 1600, height: 900 };
  }

  function renderPlateFigure(plate, galleryIndex, isHero) {
    var aspect = plate.aspectRatio || (isHero ? "16 / 9" : "16 / 10");
    var dims = getDimensionsForAspect(aspect);
    var loadingAttr = isHero ? "eager" : "lazy";
    var placeholderPill = plate.isPlaceholder
      ? '<span class="placeholder-tag">Placeholder Art · Swap Ready</span>'
      : "";
    var plateNumPill = plate.plateNumber
      ? '<span class="chapter-pill">' + escapeHtml(plate.plateNumber) + "</span>"
      : "";

    return (
      '<figure class="plate-figure">' +
      '<button type="button" class="plate-trigger" data-lightbox-index="' +
      galleryIndex +
      '" style="aspect-ratio: ' +
      escapeHtml(aspect) +
      ';" aria-label="View ' +
      escapeHtml(plate.plateNumber || "photo") +
      ' in full-screen lightbox">' +
      '<img class="plate-trigger__img" src="' +
      escapeHtml(plate.src) +
      '" alt="' +
      escapeHtml(plate.alt) +
      '" width="' +
      dims.width +
      '" height="' +
      dims.height +
      '" loading="' +
      loadingAttr +
      '" decoding="async">' +
      '<div class="plate-trigger__badges">' +
      plateNumPill +
      placeholderPill +
      "</div>" +
      '<span class="plate-zoom-hint" aria-hidden="true">Expand Plate &#8599;</span>' +
      "</button>" +
      '<figcaption class="plate-caption">' +
      '<p class="plate-caption__text">' +
      escapeHtml(plate.caption) +
      "</p>" +
      (plate.locationNote
        ? '<span class="plate-caption__meta">' +
          escapeHtml(plate.locationNote) +
          "</span>"
        : "") +
      "</figcaption>" +
      "</figure>"
    );
  }

  function renderChapter(place, data) {
    galleryPlates = [];

    document.title = place.title + " — " + data.site.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && place.teaser) {
      metaDesc.setAttribute("content", place.teaser);
    }

    var headerTitleEl = document.getElementById("header-chapter-title");
    if (headerTitleEl) {
      headerTitleEl.textContent = place.chapterLabel + " — " + place.title;
    }

    var toneClass =
      place.statusTone === "upcoming"
        ? "status-badge--upcoming"
        : "status-badge--ongoing";

    // Register hero cover plate first in gallery
    var heroGalleryIndex = galleryPlates.length;
    galleryPlates.push(place.cover);

    var templateBannerHtml = place.isTemplate
      ? '<div class="template-banner" role="note">' +
        '<span class="template-banner__dot" aria-hidden="true"></span>' +
        "<span>" +
        escapeHtml(place.templateNotice) +
        "</span>" +
        "</div>"
      : "";

    var headerHtml =
      '<header class="chapter-header">' +
      '<div class="chapter-header__kicker">' +
      '<span class="chapter-header__numeral">' +
      escapeHtml(place.chapterLabel) +
      "</span>" +
      '<span class="status-badge ' +
      toneClass +
      '">' +
      '<span class="status-badge__dot" aria-hidden="true"></span>' +
      escapeHtml(place.status) +
      "</span>" +
      "</div>" +
      '<h1 class="chapter-header__title" id="chapter-heading">' +
      escapeHtml(place.title) +
      "</h1>" +
      '<p class="chapter-header__region">' +
      escapeHtml(place.region) +
      "</p>" +
      '<div class="chapter-meta-strip" aria-label="Chapter metadata">' +
      "<span>" +
      escapeHtml(place.coordinates) +
      "</span>" +
      '<span class="chapter-meta-strip__sep" aria-hidden="true">&middot;</span>' +
      "<span>" +
      escapeHtml(place.elevation) +
      "</span>" +
      '<span class="chapter-meta-strip__sep" aria-hidden="true">&middot;</span>' +
      "<span>" +
      escapeHtml(place.chronicleType) +
      "</span>" +
      "</div>" +
      templateBannerHtml +
      "</header>";

    var heroPlateHtml =
      '<div class="hero-plate">' +
      renderPlateFigure(place.cover, heroGalleryIndex, true) +
      "</div>";

    var epigraphHtml = "";
    if (place.epigraph && place.epigraph.quote) {
      epigraphHtml =
        '<blockquote class="epigraph">' +
        '<p class="epigraph__quote">' +
        escapeHtml(place.epigraph.quote) +
        "</p>" +
        (place.epigraph.attribution
          ? '<footer class="epigraph__attribution">&mdash; ' +
            escapeHtml(place.epigraph.attribution) +
            "</footer>"
          : "") +
        "</blockquote>";
    }

    var fieldNotesHtml = "";
    if (Array.isArray(place.fieldNotes) && place.fieldNotes.length) {
      var noteItems = "";
      for (var i = 0; i < place.fieldNotes.length; i++) {
        var note = place.fieldNotes[i];
        noteItems +=
          '<div class="field-notes__item">' +
          '<dt class="field-notes__label">' +
          escapeHtml(note.label) +
          "</dt>" +
          '<dd class="field-notes__value">' +
          escapeHtml(note.value) +
          "</dd>" +
          "</div>";
      }
      fieldNotesHtml =
        '<section class="field-notes" aria-label="' +
        escapeHtml(place.fieldNotesTitle || "Field Notes") +
        '">' +
        '<div class="field-notes__header">' +
        '<h2 class="field-notes__title">' +
        escapeHtml(place.fieldNotesTitle || "Sensory Field Notes") +
        "</h2>" +
        '<span class="field-notes__tag">' +
        (place.isTemplate ? "Editable Prompts" : "Notebook Log") +
        "</span>" +
        "</div>" +
        '<dl class="field-notes__grid">' +
        noteItems +
        "</dl>" +
        "</section>";
    }

    var bodyHtml =
      '<div class="prose-column">' + epigraphHtml + fieldNotesHtml + "</div>";

    var sections = Array.isArray(place.sections) ? place.sections : [];
    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s];
      var paragraphsHtml = "";
      var paragraphs = Array.isArray(sec.paragraphs) ? sec.paragraphs : [];
      for (var p = 0; p < paragraphs.length; p++) {
        paragraphsHtml += "<p>" + escapeHtml(paragraphs[p]) + "</p>";
      }

      var slotPillHtml =
        sec.isPrompt && sec.slotLabel
          ? '<span class="essay-section__slot-pill">' +
            escapeHtml(sec.slotLabel) +
            "</span>"
          : "";

      var pullQuoteHtml =
        sec.pullQuote && sec.pullQuote.text
          ? '<aside class="pull-quote"><p class="pull-quote__text">' +
            escapeHtml(sec.pullQuote.text) +
            "</p></aside>"
          : "";

      bodyHtml +=
        '<div class="prose-column">' +
        '<section class="essay-section" aria-labelledby="section-heading-' +
        s +
        '">' +
        '<div class="essay-section__header">' +
        '<div class="essay-section__kicker">' +
        '<span class="essay-section__numeral">' +
        escapeHtml(sec.numeral) +
        ".</span>" +
        slotPillHtml +
        "</div>" +
        '<h2 class="essay-section__heading" id="section-heading-' +
        s +
        '">' +
        escapeHtml(sec.heading) +
        "</h2>" +
        "</div>" +
        '<div class="essay-prose' +
        (sec.isPrompt ? " essay-prose--prompt" : "") +
        '">' +
        paragraphsHtml +
        "</div>" +
        pullQuoteHtml +
        "</section>" +
        "</div>";

      // Wide or Diptych photo plates after this section
      if (Array.isArray(sec.platesAfter) && sec.platesAfter.length) {
        var isDiptych = sec.platesAfter.length >= 2;
        var bandClass = isDiptych
          ? "plate-band plate-band--diptych"
          : "plate-band";
        var platesMarkup = "";

        for (var k = 0; k < sec.platesAfter.length; k++) {
          var plateObj = sec.platesAfter[k];
          var idx = galleryPlates.length;
          galleryPlates.push(plateObj);
          platesMarkup += renderPlateFigure(plateObj, idx, false);
        }

        bodyHtml += '<div class="' + bandClass + '">' + platesMarkup + "</div>";
      }
    }

    var articleEl = document.getElementById("chapter-article");
    if (articleEl) {
      articleEl.innerHTML = headerHtml + heroPlateHtml + bodyHtml;
    }

    renderChapterPager(place.slug, data);
    bindLightboxTriggers();
    initTitleReveal();
  }

  function renderChapterPager(currentSlug, data) {
    var pagerEl = document.getElementById("chapter-pager");
    if (!pagerEl) return;

    var order = (Array.isArray(data.order) ? data.order : Object.keys(data.places)).filter(
      function (slug) {
        return Boolean(data.places[slug]);
      }
    );
    var currentIndex = order.indexOf(currentSlug);
    var prevSlug = currentIndex > 0 ? order[currentIndex - 1] : null;
    var nextSlug =
      currentIndex >= 0 && currentIndex < order.length - 1
        ? order[currentIndex + 1]
        : null;

    var leftCard = "";
    var rightCard = "";

    if (prevSlug) {
      var prevPlace = data.places[prevSlug];
      leftCard =
        '<a class="pager-card pager-card--prev" href="reading-room.html?place=' +
        encodeURIComponent(prevPlace.slug) +
        '">' +
        '<span class="pager-card__dir">&larr; Previous Chapter</span>' +
        '<span class="pager-card__title">' +
        escapeHtml(prevPlace.chapterLabel) +
        " · " +
        escapeHtml(prevPlace.title) +
        "</span>" +
        '<span class="pager-card__meta">' +
        escapeHtml(prevPlace.region) +
        " · " +
        escapeHtml(prevPlace.status) +
        "</span>" +
        "</a>";
    } else {
      leftCard =
        '<a class="pager-card pager-card--prev" href="index.html#journeys">' +
        '<span class="pager-card__dir">&larr; Curated Index</span>' +
        '<span class="pager-card__title">All Journeys</span>' +
        '<span class="pager-card__meta">Return to Elektra\'s Wanderings overview</span>' +
        "</a>";
    }

    if (nextSlug) {
      var nextPlace = data.places[nextSlug];
      rightCard =
        '<a class="pager-card pager-card--next" href="reading-room.html?place=' +
        encodeURIComponent(nextPlace.slug) +
        '">' +
        '<span class="pager-card__dir">Next Chapter &rarr;</span>' +
        '<span class="pager-card__title">' +
        escapeHtml(nextPlace.chapterLabel) +
        " · " +
        escapeHtml(nextPlace.title) +
        "</span>" +
        '<span class="pager-card__meta">' +
        escapeHtml(nextPlace.region) +
        " · " +
        escapeHtml(nextPlace.status) +
        "</span>" +
        "</a>";
    } else {
      rightCard =
        '<a class="pager-card pager-card--next" href="index.html#journeys">' +
        '<span class="pager-card__dir">Continue Exploring &rarr;</span>' +
        '<span class="pager-card__title">All Journeys</span>' +
        '<span class="pager-card__meta">More horizons ahead on the index</span>' +
        "</a>";
    }

    pagerEl.innerHTML =
      '<p class="chapter-pager__label">Continue the Journey</p>' +
      '<div class="chapter-pager__grid">' +
      leftCard +
      rightCard +
      "</div>";
  }

  /* ========================================================================
     Reading Progress Hairline & Scroll-Revealed Header Title
     ======================================================================== */

  function initReadingProgress() {
    var bar = document.getElementById("reading-progress-bar");
    if (!bar) return;

    var ticking = false;
    function updateBar() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct.toFixed(2) + "%";
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateBar);
        }
      },
      { passive: true }
    );

    updateBar();
  }

  function initTitleReveal() {
    var heading = document.getElementById("chapter-heading");
    var headerTitle = document.getElementById("header-chapter-title");
    if (!heading || !headerTitle) return;

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          var entry = entries[0];
          if (!entry) return;
          headerTitle.classList.toggle("is-visible", !entry.isIntersecting);
        },
        { threshold: 0, rootMargin: "-68px 0px 0px 0px" }
      );
      observer.observe(heading);
    } else {
      headerTitle.classList.add("is-visible");
    }
  }

  /* ========================================================================
     A- / A+ Reading Comfort Font-Size Controls
     ======================================================================== */

  function initFontControls() {
    var decBtn = document.getElementById("font-decrease");
    var incBtn = document.getElementById("font-increase");
    if (!decBtn || !incBtn) return;

    var currentIndex = DEFAULT_FONT_INDEX;
    try {
      var saved = parseInt(localStorage.getItem(FONT_STORAGE_KEY), 10);
      if (!isNaN(saved) && saved >= 0 && saved < FONT_STEPS.length) {
        currentIndex = saved;
      }
    } catch (err) {
      currentIndex = DEFAULT_FONT_INDEX;
    }

    function applyFontIndex(idx, persist) {
      currentIndex = Math.min(FONT_STEPS.length - 1, Math.max(0, idx));
      document.documentElement.style.setProperty(
        "--reader-prose-size",
        FONT_STEPS[currentIndex] + "rem"
      );
      decBtn.disabled = currentIndex === 0;
      incBtn.disabled = currentIndex === FONT_STEPS.length - 1;

      if (persist) {
        try {
          localStorage.setItem(FONT_STORAGE_KEY, String(currentIndex));
        } catch (err) {
          // Ignore storage error.
        }
      }
    }

    decBtn.addEventListener("click", function () {
      applyFontIndex(currentIndex - 1, true);
    });

    incBtn.addEventListener("click", function () {
      applyFontIndex(currentIndex + 1, true);
    });

    applyFontIndex(currentIndex, false);
  }

  /* ========================================================================
     Full-Screen Photo Lightbox (Esc, Left/Right Arrows)
     ======================================================================== */

  function getLightboxElements() {
    return {
      root: document.getElementById("lightbox"),
      img: document.getElementById("lightbox-image"),
      caption: document.getElementById("lightbox-caption"),
      meta: document.getElementById("lightbox-meta"),
      counter: document.getElementById("lightbox-counter"),
      closeBtn: document.getElementById("lightbox-close"),
      prevBtn: document.getElementById("lightbox-prev"),
      nextBtn: document.getElementById("lightbox-next")
    };
  }

  function renderLightboxPlate(index) {
    var els = getLightboxElements();
    if (!els.root || !galleryPlates.length) return;

    var total = galleryPlates.length;
    activePlateIndex = ((index % total) + total) % total;
    var plate = galleryPlates[activePlateIndex];

    els.img.src = plate.src;
    els.img.alt = plate.alt || "";
    els.caption.textContent = plate.caption || "";

    var metaParts = [];
    if (plate.plateNumber) metaParts.push(plate.plateNumber);
    if (plate.locationNote) metaParts.push(plate.locationNote);
    if (plate.isPlaceholder) metaParts.push("Placeholder Art · Swap Ready");
    els.meta.textContent = metaParts.join(" · ");

    els.counter.textContent = activePlateIndex + 1 + " / " + total;

    var showNav = total > 1;
    if (els.prevBtn) els.prevBtn.hidden = !showNav;
    if (els.nextBtn) els.nextBtn.hidden = !showNav;
  }

  function openLightbox(index) {
    var els = getLightboxElements();
    if (!els.root || !galleryPlates.length) return;

    lastFocusedEl = document.activeElement;
    renderLightboxPlate(index);

    els.root.classList.add("is-open");
    els.root.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (els.closeBtn) {
      els.closeBtn.focus();
    }
  }

  function closeLightbox() {
    var els = getLightboxElements();
    if (!els.root || !els.root.classList.contains("is-open")) return;

    els.root.classList.remove("is-open");
    els.root.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function bindLightboxTriggers() {
    var triggers = document.querySelectorAll("[data-lightbox-index]");
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function () {
        var idx = parseInt(this.getAttribute("data-lightbox-index"), 10);
        if (!isNaN(idx)) {
          openLightbox(idx);
        }
      });
    }
  }

  function initLightbox() {
    var els = getLightboxElements();
    if (!els.root) return;

    if (els.closeBtn) {
      els.closeBtn.addEventListener("click", closeLightbox);
    }
    if (els.prevBtn) {
      els.prevBtn.addEventListener("click", function () {
        renderLightboxPlate(activePlateIndex - 1);
      });
    }
    if (els.nextBtn) {
      els.nextBtn.addEventListener("click", function () {
        renderLightboxPlate(activePlateIndex + 1);
      });
    }

    els.root.addEventListener("click", function (event) {
      if (event.target === els.root) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!els.root.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderLightboxPlate(activePlateIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderLightboxPlate(activePlateIndex + 1);
      }
    });
  }

  function bootstrapReader() {
    var data = window.WANDERINGS_DATA;
    if (!data || !data.places) return;

    var slug = getRequestedSlug(data);
    var place = data.places[slug];
    if (!place) return;

    initFontControls();
    initLightbox();
    renderChapter(place, data);
    initReadingProgress();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrapReader);
  } else {
    bootstrapReader();
  }
})();
