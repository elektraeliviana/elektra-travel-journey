/**
 * Elektra's Wanderings — Site Configuration & Chapter Registry
 * ============================================================
 * Plain script (no ES modules, no fetch) so the site works identically
 * when opened directly via file:// or deployed to Vercel / static hosting.
 */

window.WANDERINGS_DATA = window.WANDERINGS_DATA || {};

window.WANDERINGS_DATA.site = {
  title: "Elektra's Wanderings",
  subtitle: "Notes from Sky, Soil, and Passing Cities",
  author: "Elektra Eliviana",
  // EDIT HERE: Brief two-line introduction displayed in the homepage hero.
  intro:
    "A slow-kept travel notebook of misty highland mornings, shifting skies, and cities waited for — gathered one chapter at a time.",
  hero: {
    // EDIT HERE: Replace with your own horizon photo and set isPlaceholder: false.
    src: "assets/images/placeholders/hero-horizon.png",
    alt: "Sweeping sunlit green highland hills meeting an open cerulean sky with drifting morning clouds",
    isPlaceholder: true
  },
  closingWhisper: "More horizons ahead...",
  colophonCredit: "Written & curated by Elektra Eliviana",
  links: {
    portfolio: {
      label: "Main Portfolio",
      url: "https://elektra-eliviana-portfolio.vercel.app"
    },
    substack: {
      label: "Substack",
      url: "https://elektraeliviana.substack.com/"
    }
  }
};

// EDIT HERE: Ordered list of chapter slugs shown vertically on index.html
// and linked sequentially in the Reading Room footer.
// To add Chapter III, create content/<slug>.js, load it in index.html & reading-room.html,
// and append "<slug>" to this array.
window.WANDERINGS_DATA.order = ["ciwidey", "osaka"];

// Individual chapter files (content/ciwidey.js, content/osaka.js, ...) attach here.
window.WANDERINGS_DATA.places = window.WANDERINGS_DATA.places || {};
