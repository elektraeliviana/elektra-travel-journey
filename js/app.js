/**
 * Elektra's Wanderings — Curated Index Renderer (index.html)
 * Reads strictly from window.WANDERINGS_DATA (zero fetch, file:// safe).
 */

(function () {
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatChapterCount(count) {
    var padded = count < 10 ? "0" + count : String(count);
    return padded + (count === 1 ? " Chapter · Curated Index" : " Chapters · Curated Index");
  }

  function renderPlaceCard(place, index) {
    var href = "reading-room.html?place=" + encodeURIComponent(place.slug);
    var toneClass =
      place.statusTone === "upcoming"
        ? "status-badge--upcoming"
        : "status-badge--ongoing";
    var loadingAttr = index === 0 ? "eager" : "lazy";
    var placeholderBadge =
      place.cover && place.cover.isPlaceholder
        ? '<span class="placeholder-tag">Placeholder Art · Swap Ready</span>'
        : "";

    return (
      '<article class="place-card" aria-labelledby="card-title-' +
      escapeHtml(place.slug) +
      '">' +
      '<a class="place-card__media-link" href="' +
      href +
      '" aria-label="Open ' +
      escapeHtml(place.title) +
      ' Reading Room">' +
      '<img class="place-card__image" src="' +
      escapeHtml(place.cover.src) +
      '" alt="' +
      escapeHtml(place.cover.alt) +
      '" width="1600" height="900" loading="' +
      loadingAttr +
      '" decoding="async">' +
      '<div class="place-card__badges">' +
      '<span class="chapter-pill">' +
      escapeHtml(place.chapterLabel) +
      "</span>" +
      placeholderBadge +
      "</div>" +
      "</a>" +
      '<div class="place-card__body">' +
      '<div class="place-card__copy">' +
      '<div class="place-card__meta-row">' +
      '<span class="status-badge ' +
      toneClass +
      '">' +
      '<span class="status-badge__dot" aria-hidden="true"></span>' +
      escapeHtml(place.status) +
      "</span>" +
      '<span class="coords-postmark">' +
      escapeHtml(place.coordinates) +
      "</span>" +
      "</div>" +
      '<h3 class="place-card__title" id="card-title-' +
      escapeHtml(place.slug) +
      '">' +
      '<a href="' +
      href +
      '">' +
      escapeHtml(place.title) +
      "</a>" +
      "</h3>" +
      '<p class="place-card__region">' +
      escapeHtml(place.region) +
      "</p>" +
      '<p class="place-card__teaser">' +
      escapeHtml(place.teaser) +
      "</p>" +
      "</div>" +
      '<div class="place-card__actions">' +
      '<a class="cta-button" href="' +
      href +
      '">' +
      "Open Reading Room " +
      '<span class="cta-button__arrow" aria-hidden="true">&rarr;</span>' +
      "</a>" +
      '<span class="place-card__elevation">' +
      escapeHtml(place.elevation) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderIndex() {
    var data = window.WANDERINGS_DATA;
    if (!data || !data.site || !data.places) return;

    var site = data.site;
    var order = Array.isArray(data.order) ? data.order : Object.keys(data.places);

    var heroImg = document.getElementById("hero-image");
    var heroTitle = document.getElementById("hero-title");
    var heroSubtitle = document.getElementById("hero-subtitle");
    var heroIntro = document.getElementById("hero-intro");
    var stackEl = document.getElementById("showcase-stack");
    var countEl = document.getElementById("journeys-count");
    var whisperEl = document.getElementById("closing-whisper");

    if (heroImg && site.hero) {
      heroImg.src = site.hero.src;
      heroImg.alt = site.hero.alt;
    }
    if (heroTitle) heroTitle.textContent = site.title;
    if (heroSubtitle) heroSubtitle.textContent = site.subtitle;
    if (heroIntro) heroIntro.textContent = site.intro;
    if (whisperEl && site.closingWhisper) {
      whisperEl.textContent = site.closingWhisper;
    }

    var orderedPlaces = [];
    for (var i = 0; i < order.length; i++) {
      var slug = order[i];
      if (data.places[slug]) {
        orderedPlaces.push(data.places[slug]);
      }
    }

    if (countEl) {
      countEl.textContent = formatChapterCount(orderedPlaces.length);
    }

    if (stackEl) {
      var cardsHtml = "";
      for (var j = 0; j < orderedPlaces.length; j++) {
        cardsHtml += renderPlaceCard(orderedPlaces[j], j);
      }
      stackEl.innerHTML = cardsHtml;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderIndex);
  } else {
    renderIndex();
  }
})();
