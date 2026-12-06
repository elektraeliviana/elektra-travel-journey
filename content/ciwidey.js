/**
 * Chapter I — Ciwidey
 * ===================
 * Editable travel writing template for Elektra Eliviana.
 * Look for "// EDIT HERE:" comments to drop in your prose and personal photos.
 */

window.WANDERINGS_DATA = window.WANDERINGS_DATA || {};
window.WANDERINGS_DATA.places = window.WANDERINGS_DATA.places || {};

window.WANDERINGS_DATA.places.ciwidey = {
  slug: "ciwidey",
  chapterNumeral: "I",
  chapterLabel: "Chapter I",
  title: "Ciwidey",

  // EDIT HERE: Region, status badge, and geographic postmark metadata.
  region: "West Java Highlands, Indonesia",
  status: "Ongoing · Field Notes in Progress",
  statusTone: "ongoing",
  coordinates: "7°05'S · 107°27'E",
  elevation: "~1,200–2,400 m",
  chronicleType: "Ongoing Field Chronicle",

  // EDIT HERE: Change to false once you replace the template prompts with your finished essay.
  isTemplate: true,
  templateNotice:
    "Open Manuscript · This chapter holds structured writing slots and atmospheric placeholder art awaiting Elektra's own Ciwidey field notes and photographs.",

  // EDIT HERE: Short 2-line teaser displayed on the homepage showcase card.
  teaser:
    "Field notes in progress from the emerald tea slopes, pine ridges, and cool crater mist of the West Java highlands — an open chapter currently being gathered.",

  // EDIT HERE: Cover & Hero artwork. Swap `src` to "assets/images/ciwidey/your-photo.jpg"
  // and flip `isPlaceholder` to false when your photograph is ready.
  cover: {
    plateNumber: "Plate 01",
    src: "assets/images/placeholders/ciwidey-cover.png",
    alt: "Misty emerald tea plantations of Ciwidey in the West Java highlands under pale cerulean morning sky and pine silhouettes",
    caption:
      "Placeholder study — swap with your own opening photograph of Ciwidey's morning hills or tea valleys.",
    locationNote: "West Java Highlands · Opening Plate",
    aspectRatio: "16 / 9",
    isPlaceholder: true
  },

  // EDIT HERE: Optional opening epigraph or single-line memory to set the tone.
  epigraph: {
    quote:
      "[Epigraph slot — a short line overheard on the road, a morning weather note, or the single sentence that captures Ciwidey for you.]",
    attribution: "Field Note Prompt · Elektra Eliviana",
    isPrompt: true
  },

  // EDIT HERE: Compact Sensory Field Notes strip at the top of the essay.
  fieldNotesTitle: "Sensory Field Notes",
  fieldNotes: [
    {
      label: "Sky & Weather",
      // EDIT HERE:
      value: "Prompt: Cool highland clouds, morning drizzle, or crisp clear blue?",
      isPrompt: true
    },
    {
      label: "Scent",
      // EDIT HERE:
      value: "Prompt: Wet tea leaves, pine resin, damp volcanic soil, warm tea?",
      isPrompt: true
    },
    {
      label: "Sound",
      // EDIT HERE:
      value: "Prompt: Wind in the pines, distant motorbikes, birdsong at dawn?",
      isPrompt: true
    },
    {
      label: "Light",
      // EDIT HERE:
      value: "Prompt: Silver mist diffusing early sun, deep afternoon shadows?",
      isPrompt: true
    }
  ],

  // EDIT HERE: Structured manuscript sections. Replace the prompt strings inside `paragraphs`
  // with your own paragraphs (add or remove strings freely).
  sections: [
    {
      numeral: "I",
      heading: "Arrival & First Breath",
      slotLabel: "Manuscript Slot I · Ready for Your Field Notes",
      isPrompt: true,
      paragraphs: [
        "[Writing slot — Begin with the climb toward Ciwidey. What changed first: the curve of the road, the temperature through the window, or the sudden deepening of green across the hills?]",
        "[Writing slot — Capture your very first pause after arriving. Describe what stood immediately in front of you, the pace of the air, and how it felt to step out into highland stillness.]"
      ],
      pullQuote: null,
      platesAfter: []
    },
    {
      numeral: "II",
      heading: "Mist, Soil & Tea Hills",
      slotLabel: "Manuscript Slot II · Landscape & Walking Notes",
      isPrompt: true,
      paragraphs: [
        "[Writing slot — Follow the paths between the tea terraces, pine trees, or crater rim. Notice the small textures: dew on dark green leaves, red-brown highland earth, and the shifting edge where cloud meets slope.]",
        "[Writing slot — Record a quiet moment or unexpected detail from the walk — a passing conversation, a cup of something warm against the mountain chill, or the way the light turned over the valley.]"
      ],
      // EDIT HERE: Replace with a favorite line from your essay, or set to null to hide.
      pullQuote: {
        text: "[Pull-quote slot — highlight one resonant sentence from your Ciwidey notes to anchor the middle of the chapter.]",
        isPrompt: true
      },
      // EDIT HERE: Two plates here render automatically as a balanced editorial diptych.
      // Put 1 plate for a wide single frame, or 2 plates for a side-by-side diptych.
      platesAfter: [
        {
          plateNumber: "Plate 02",
          src: "assets/images/placeholders/ciwidey-plate-1.png",
          alt: "Quiet winding trail through dewy green highland tea gardens with soft morning clouds drifting across distant hills",
          caption:
            "Placeholder study — ideal for a trailside frame through the tea plantations or morning mist.",
          locationNote: "Tea Gardens Trail · Study Plate",
          aspectRatio: "16 / 10",
          isPlaceholder: true
        },
        {
          plateNumber: "Plate 03",
          src: "assets/images/placeholders/ciwidey-plate-2.png",
          alt: "Volcanic highland forest canopy framing a misty turquoise-jade crater glow under a clear pale-blue mountain sky",
          caption:
            "Placeholder study — swap with your crater, highland forest canopy, or mountain sky photograph.",
          locationNote: "Highland Forest & Crater · Study Plate",
          aspectRatio: "4 / 3",
          isPlaceholder: true
        }
      ]
    },
    {
      numeral: "III",
      heading: "Quiet Reflections",
      slotLabel: "Manuscript Slot III · Closing Reflection",
      isPrompt: true,
      paragraphs: [
        "[Writing slot — Gather what stayed with you after leaving the hills. What rhythm or clarity did Ciwidey offer that feels worth keeping once the road turns back downhill?]",
        "[Writing slot — Close with a lingering image, a line dated from your notebook, or a gentle bridge toward the next horizon.]"
      ],
      pullQuote: null,
      platesAfter: []
    }
  ]
};
