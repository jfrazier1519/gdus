import privacyPolicyBodyHtml from "./privacyPolicyBody.html?raw";

/**
 * GDUS — Game Developers of Utah Summit. Public copy from gdus.net.
 */
/** Official fundraiser: gofundme.com/f/support-utahs-first-game-dev-summit */
const GOFUNDME_URL =
  "https://www.gofundme.com/f/support-utahs-first-game-dev-summit";

const IMG = {
  heroMesh:
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80",
  dev: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  team: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  venue:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
};

export const siteContent = {
  privacyPolicy: {
    bodyHtml: privacyPolicyBodyHtml,
  },

  nav: {
    logo: "GDUS",
    donateUrl: GOFUNDME_URL,
    links: [
      { path: "/", label: "Home" },
      { path: "/#about", label: "About" },
      { path: "/#schedule", label: "Schedule" },
      { path: "/#speakers", label: "Speakers" },
      { path: "/#organizer", label: "Organizer" },
      { path: "/#venue", label: "Venue" },
      { path: "/contact", label: "Reserve" },
      { href: GOFUNDME_URL, label: "Go Fund Me" },
    ],
    bookAppointment: "Reserve your spot",
  },

  footer: {
    brandInitial: "G",
    brandName: "GDUS",
    tagline:
      "The Game Developers of Utah Summit connects local game developers, creatives, and students—so Utah’s game community can grow together.",
    quickLinksTitle: "Explore",
    quickLinks: [
      { path: "/", label: "Home" },
      { path: "/#about", label: "About" },
      { path: "/#schedule", label: "Schedule" },
      { path: "/#speakers", label: "Speakers" },
      { path: "/#organizer", label: "Organizer" },
      { path: "/#venue", label: "Venue" },
      { path: "/contact", label: "Contact & reserve" },
    ],
    servicesTitle: "Presented by",
    services: [
      "Game Developers of Utah LLC (GDU)",
      "Origins: SLC Game Devs & Utah Game Audio",
    ],
    copyright: "© 2026 Game Developers of Utah Summit. All rights reserved.",
    privacyPolicy: "Privacy",
    termsAndConditions: null,
  },

  home: {
    hero: {
      heroBackdrop: IMG.heroMesh,
      kicker: "GDUS 2026 · Game dev summit",
      imageAlt: "Developers collaborating at a conference",
      title: "Game Developers of Utah Summit",
      subtitle:
        "Bringing together local game developers, creatives, and students to connect, learn, and create—and strengthen Utah’s game industry.",
      primaryCta: "Reserve your spot",
      secondaryCta: "View schedule",
    },
    eventStrip: {
      line1: "Saturday, May 16, 2026",
      line2: "Neumont University · Salt Lake City",
      line3: "9:00 AM – 5:30 PM",
      badge: "Free · venue capacity limited",
    },
    interstitials: [
      {
        image: IMG.team,
        alt: "Team collaborating around a table",
        caption: "Talks, panels, and space to breathe between sessions.",
      },
    ],
    featuredWork: {
      title: "One day, full schedule",
      subtitle:
        "We’re packing the day with content and community—so you leave with ideas and contacts.",
      leadBlurb:
        "GDUS 2026 is free. Capacity is limited by the venue—please reserve a spot. Donations help cover venue, staffing, insurance, and equipment.",
      lead: {
        image: IMG.heroMesh,
        alt: "Esports and games atmosphere",
        label: "Salt Lake City · May 16, 2026",
      },
      galleryCta: "Reserve your spot",
      galleryPath: "/contact",
      eventsCta: "Support the event",
      supportUrl: GOFUNDME_URL,
    },
  },

  servicesSection: {
    eyebrow: "Why we gather",
    title: "Why this event exists",
    subtitle:
      "Utah’s creative talent keeps growing. GDUS is a space to meet each other, share knowledge, and support the people making games here.",
    services: [
      {
        title: "Connection",
        description:
          "Meet developers, artists, audio folks, and students who care about the same weird, wonderful medium you do.",
      },
      {
        title: "Education",
        description:
          "Talks and panels that respect your time—actionable insight from people in the trenches.",
      },
      {
        title: "Collaboration",
        description:
          "The backbone of any community: helping each other ship, learn, and grow.",
      },
      {
        title: "Access",
        description:
          "In 2026 the summit is free—limited only by venue capacity. Reserve so we can plan for you.",
      },
    ],
  },

  requestQuoteSection: {
    title: "Stay in the loop",
    intro:
      "Get updates from the GDUS team: schedule releases, speaker announcements, and logistics as we get closer to event day.",
    quote:
      "“GDU’s role is to run GDUS, which gives opportunities for other communities to meet each other, a place to network, and to grow and learn from industry professionals.” — Jacob Anderson, GDU Team Lead",
  },

  testimonials: {
    title: "Voices from the community",
    subtitle:
      "We’re building something for everyone who makes games in Utah—here’s the spirit we’re designing for.",
    items: [
      {
        name: "Local indie dev",
        title: "Ships in Unity",
        text: "I want a place to compare notes with other Utah devs without having to fly to a coast.",
      },
      {
        name: "Student",
        title: "Game program",
        text: "Meeting working devs in person beats a hundred LinkedIn cold messages.",
      },
      {
        name: "Audio designer",
        title: "Utah Game Audio",
        text: "Cross-discipline hangouts are where the weird collaborations happen.",
      },
      {
        name: "Community organizer",
        title: "SLC Game Devs",
        text: "Utah’s scene punches above its weight. A summit helps the whole state see that.",
      },
    ],
  },

  finalCta: {
    title: "Join us in Salt Lake City",
    subtitle:
      "Saturday May 16, 2026 · 9:00 AM–5:30 PM · Neumont University. Free admission—reserve your spot and consider supporting costs via GoFundMe.",
    primaryCta: "Reserve your spot",
    secondaryCta: "Venue & details",
  },

  about: {
    eyebrow: "Just a few words",
    storyTitle: "About the event",
    storyParagraphs: [
      "Our event is built for connection and education. The number of talented creative people in our local community grows every day. Hosting a space where those people can meet and share knowledge is invaluable.",
      "Collaboration and support are the backbone of any community. GDUS exists to help local artists and developers collaborate, support each other, and grow together—presented by Game Developers of Utah LLC (GDU), with roots in SLC Game Devs and Utah Game Audio.",
    ],
    portraitSrc: IMG.team,
    portraitAlt: "People collaborating at a conference",
    whyTitle: "",
    whyIntro: "",
    pillars: [],
    ctaTitle: "Save your spot",
    ctaSubtitle:
      "Capacity is limited. Tell us you’re coming, or reach out with questions.",
    getInTouch: "Contact & reserve",
    viewGallery: "See schedule",
  },

  schedulePage: {
    eyebrow: "Have a look at",
    title: "Event schedule",
    intro:
      "We’re building a full day: talks, panels, networking, and a planned lunch break. Exact times and session titles will be announced as we finalize the lineup—check back or sign up for updates.",
    bullets: [
      "Delivered talks",
      "Panels and discussion",
      "Networking slot",
      "Planned break for lunch",
    ],
    note: "Final schedule TBA. Follow the GDUS newsletter for the first drop.",
  },

  speakersPage: {
    title: "Speakers",
    subtitle: "Under NDA",
    body: "We’re assembling a diverse list of presenters behind the scenes. Out of respect for prospective speakers and public expectations, names and details will be announced once everything is finalized.",
  },

  organizerPage: {
    title: "Organizer",
    intro:
      "The Game Developers of Utah Summit (GDUS) is presented by Game Developers of Utah LLC (GDU). GDU was initiated by members of locally organized groups, namely “SLC Game Devs” and “Utah Game Audio.”",
    quote:
      "\u201cGDU\u2019s role is to run GDUS, which gives opportunities for other communities to meet each other, a place to network, and to grow and learn from industry professionals.\u201d",
    quoteAttribution: "Jacob Anderson, GDU Team Lead",
    teamTitle: "Team",
    team: [
      { name: "Jacob Anderson", role: "Organizer" },
      { name: "Josh Jones", role: "Organizer" },
      { name: "Emma Jackson", role: "Organizer" },
      { name: "Kandon Carter", role: "Organizer" },
      { name: "Michelle Fuzari", role: "Organizer" },
    ],
  },

  venuePage: {
    title: "Venue",
    placeName: "Neumont University",
    addressLines: ["143 S Main St", "Salt Lake City, UT 84111"],
    whenTitle: "When",
    whenDate: "Saturday, May 16, 2026",
    whenTime: "9:00 AM – 5:30 PM",
    mapHint:
      "Downtown Salt Lake City—plan for parking or transit; we’ll share any venue-specific notes in the newsletter.",
  },

  contact: {
    heroTitle: "Contact & reserve",
    heroSubtitle:
      "Questions about the summit, accessibility, or sponsorship? Want to reserve a spot for the free 2026 event? Send a message—we’ll get back to you.",
    connectTitle: "Event details",
    blocks: [
      {
        icon: "📍",
        title: "Where",
        body: "Neumont University, 143 S Main St, Salt Lake City, UT 84111.",
      },
      {
        icon: "🗓️",
        title: "When",
        body: "Saturday May 16, 2026 · 9:00 AM–5:30 PM.",
      },
      {
        icon: "💬",
        title: "Stay updated",
        body: "Follow the GDUS newsletter and social channels for schedule and speaker announcements.",
      },
      {
        icon: "🎟️",
        title: "Reserve",
        body: "The 2026 event is free—limited by venue capacity. Use the form to let us know you’re coming.",
      },
    ],
    formColumnTitle: "Send a message",
  },

  faq: {
    heroTitle: "FAQ",
    introBefore: "Questions? ",
    contactLinkText: "Contact us",
    introAfter: " or check back as we publish more details.",
    questions: [
      {
        question: "Is the event really free?",
        answer:
          "Yes—GDUS 2026 is free to attend. Capacity is limited by the venue, so please reserve a spot so we can plan.",
      },
      {
        question: "When will speakers be announced?",
        answer:
          "We’re finalizing agreements first; names and sessions will be posted when ready. Sign up for updates so you don’t miss it.",
      },
    ],
  },

  gallery: {
    heroTitle: "Gallery",
    heroSubtitle: "",
    categories: [],
    items: [],
  },

  eventsPage: {
    heroTitle: "Events",
    heroSubtitle: "",
    filterLegend: "",
    filterLegendSub: "",
    filterAllId: "all",
    categories: [],
    sectionUpcoming: "",
    sectionPast: "",
    emptyFiltered: "",
    readDetails: "",
    viewEventSite: "",
    backToEvents: "",
    detailFallbackTitle: "",
    notFoundTitle: "",
    notFoundBody: "",
    notFoundCta: "",
    noDetailPageBody: "",
    linksHeading: "",
    items: [],
  },

  notFound: {
    code: "404",
    message: "This page doesn’t exist. Head back to the summit home.",
    goHome: "Back to home",
  },

  forms: {
    contact: {
      labels: {
        name: "Name *",
        email: "Email *",
        phone: "Phone (optional)",
        topic: "Topic *",
        message: "Message *",
      },
      placeholders: {
        name: "Your name",
        email: "you@example.com",
        phone: "Optional",
        message:
          "Reserve my spot, ask a question, or note accessibility needs…",
      },
      selectPlaceholder: {
        topic: "Select a topic",
      },
      topicOptions: [
        { value: "reserve", label: "Reserve my spot" },
        { value: "general", label: "General question" },
        { value: "sponsor", label: "Sponsorship / partnership" },
        { value: "press", label: "Press / media" },
      ],
      submit: "Send message",
      success: "Thanks—we’ll be in touch soon.",
      footerNote:
        "This demo form logs locally. Wire it to email or your backend when you deploy.",
    },
    quote: {
      title: "Newsletter",
      subtitle: "Email updates from the GDUS team—no spam, just event news.",
      success: "You’re on the list (demo).",
      fields: {
        firstName: "First name",
        lastName: "Last name",
        email: "Email *",
      },
      placeholders: {
        firstName: "First name",
        lastName: "Last name",
        email: "Email",
        message: "",
      },
      chooseOne: "",
      terms: "",
      submit: "Subscribe",
      tattooTypeOptions: [],
      placementOptions: [],
      sizeOptions: [],
      styleOptions: [],
    },
  },
};
