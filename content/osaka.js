/**
 * Chapter II — Osaka
 * ==================
 * Editable upcoming travel writing template for Elektra Eliviana.
 * Placed strictly after Ciwidey in content/places.js.
 * Look for "// EDIT HERE:" comments when you are ready to turn anticipation into field notes.
 */

window.WANDERINGS_DATA = window.WANDERINGS_DATA || {};
window.WANDERINGS_DATA.places = window.WANDERINGS_DATA.places || {};

window.WANDERINGS_DATA.places.osaka = {
  slug: "osaka",
  chapterNumeral: "II",
  chapterLabel: "Chapter II",
  title: "Osaka",

  // EDIT HERE: Region, status badge, and geographic postmark metadata.
  region: "Kansai, Japan",
  status: "Upcoming · Next Chapter",
  statusTone: "upcoming",
  coordinates: "34°41'N · 135°30'E",
  elevation: "Sea Level – Canal Basin",
  chronicleType: "Upcoming Journey",

  // EDIT HERE: Change to false once you fill this chapter with your lived Osaka writing.
  isTemplate: true,
  templateNotice:
    "Upcoming Chapter Outline · This space is reserved for Elektra's future Osaka notes, sketches, and blue-hour photographs.",

  // EDIT HERE: Short 2-line teaser displayed on the homepage showcase card.
  teaser:
    "A chapter waiting just past the horizon — blue-hour canals, leafy neighborhood lanes, warm lantern reflections, and unhurried footsteps across Kansai.",

  // EDIT HERE: Cover & Hero artwork. Swap `src` to "assets/images/osaka/your-photo.jpg"
  // and flip `isPlaceholder` to false when your photograph is ready.
  cover: {
    plateNumber: "Plate 01",
    src: "assets/images/placeholders/osaka-cover.png",
    alt: "Atmospheric Osaka riverside promenade at blue-hour twilight with cobalt-cerulean sky, greenery, water reflections, and warm amber lantern glow",
    caption:
      "Placeholder study — swap with your own opening photograph of Osaka's rivers, bridges, or twilight sky.",
    locationNote: "Kansai Riverside · Anticipation Plate",
    aspectRatio: "16 / 9",
    isPlaceholder: true
  },

  // EDIT HERE: Anticipation epigraph — replace with a line of expectation or later, a favorite memory.
  epigraph: {
    quote:
      "[Anticipation epigraph slot — a quiet note on why Osaka calls to you, or the first line you hope to write once you arrive.]",
    attribution: "Upcoming Chapter Prompt · Elektra Eliviana",
    isPrompt: true
  },

  // EDIT HERE: Anticipated Impressions strip (can be renamed to "Sensory Field Notes" once visited).
  fieldNotesTitle: "Anticipated Impressions",
  fieldNotes: [
    {
      label: "Sky",
      // EDIT HERE:
      value: "Prompt: Crisp Kansai afternoon blue turning into deep twilight indigo.",
      isPrompt: true
    },
    {
      label: "Atmosphere",
      // EDIT HERE:
      value: "Prompt: Unhurried warmth, lively neighborhood energy, water-cooled evening air.",
      isPrompt: true
    },
    {
      label: "Streets",
      // EDIT HERE:
      value: "Prompt: Potted plants beside wooden doors, quiet backstreets, canal bridges.",
      isPrompt: true
    },
    {
      label: "Evening Light",
      // EDIT HERE:
      value: "Prompt: Amber and terracotta lantern reflections rippling along dark water.",
      isPrompt: true
    }
  ],

  // EDIT HERE: Three upcoming chapter outline sections ready for your eventual field writing.
  sections: [
    {
      numeral: "I",
      heading: "First Skies Over Kansai",
      slotLabel: "Outline Slot I · Arrival & Horizon",
      isPrompt: true,
      paragraphs: [
        "[Upcoming writing slot — Record your first glimpse of Osaka from the train window or station exit: the color of the Kansai sky, the cadence of footsteps, and the first neighborhood street that slows your pace.]",
        "[Upcoming writing slot — Note what feels immediately distinct from home — the scale of the streets, the hum of transit, or the gentle surprise of greenery tucked into city corners.]"
      ],
      pullQuote: null,
      // EDIT HERE: Single plate here renders as a generous wide editorial frame.
      platesAfter: [
        {
          plateNumber: "Plate 02",
          src: "assets/images/placeholders/osaka-plate-1.png",
          alt: "Quiet poetic Osaka neighborhood backstreet lane under late-afternoon golden-blue sky with potted street plants and warm shopfront glow",
          caption:
            "Placeholder study — swap with a quiet neighborhood lane, corner café, or afternoon street scene from Osaka.",
          locationNote: "Neighborhood Lane · Study Plate",
          aspectRatio: "16 / 10",
          isPlaceholder: true
        }
      ]
    },
    {
      numeral: "II",
      heading: "Canals, Lanterns & Quiet Corners",
      slotLabel: "Outline Slot II · Wandering the City",
      isPrompt: true,
      paragraphs: [
        "[Upcoming writing slot — Trace an unhurried afternoon turning into blue hour along the water. Which bridge, bookshop, coffee counter, or tree-lined embankment invited you to linger longest?]",
        "[Upcoming writing slot — Gather the small sensory contrasts of the city: warm evening light spilling from side-street doorways against the cool blue of the river and sky.]"
      ],
      pullQuote: {
        text: "[Pull-quote slot — reserve this space for a favorite observation gathered while wandering Osaka's streets and waterways.]",
        isPrompt: true
      },
      platesAfter: []
    },
    {
      numeral: "III",
      heading: "Notes to Carry Home",
      slotLabel: "Outline Slot III · Departure & Keepsakes",
      isPrompt: true,
      paragraphs: [
        "[Upcoming writing slot — Reflect on what Osaka leaves behind in your notebook: a small habit worth keeping, a color of sky, or a quiet feeling that travels home with you.]",
        "[Upcoming writing slot — End with the final postcard image before closing this chapter and looking toward the next destination.]"
      ],
      pullQuote: null,
      platesAfter: []
    }
  ]
};
