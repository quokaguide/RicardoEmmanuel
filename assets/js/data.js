// ─────────────────────────────────────────────────────────────
//  SITE CONTENT: edit this file to update the site.
// ─────────────────────────────────────────────────────────────

const CDN =
  "https://images.squarespace-cdn.com/content/v1/5f922f70ee01f815da592137/";

window.SITE = {
  name: "Ricardo Emmanuel",
  email: "me@ricardoemmanuel.com",
  instagram: {
    handle: "@rickydirects",
    url: "https://instagram.com/rickydirects",
  },
  linkedin: "https://linkedin.com/in/ricardo-emmanuel",
  city: "Los Angeles",
  signoff: "A Modo Mio",

  // The two reels on the home page
  reels: {
    creative: {
      vimeo: "935616426",
      client: "Ricardo Emmanuel",
      title: "Creative Director Reel",
      year: 2024,
    },
    director: {
      vimeo: "933836470",
      client: "Ricardo Emmanuel",
      title: "Directors Reel",
      year: 2024,
    },
  },

  // Press kit: private. Visitors see the cover and request it by email.
  pressKit: {
    cover: "press-kit-cover.jpg", // in assets/img/
    title: "Portfolio & Press Kit",
    note: "The full press kit is shared on request.",
    emailSubject: "Press Kit Request",
    emailBody:
      "Hi Ricardo,\n\nI'd love to see your press kit.\n\nName:\nCompany / project:\n\nThanks!",
  },

  photoOfMe: "photo-of-me.jpg", // in assets/img/

  // Text under the center photo, and the About page it opens (/about)
  about: {
    tagline: "A storyteller, when it all boils down.",
    bio: [
      "Ricardo Emmanuel is a Los Angeles-based creative director, and director. His work sits where music, fashion, sport and internet culture meet, for Nike, Jordan, Amazon Music, Jack Daniel's, Cadillac, MLB and Instagram, among others.",
      "He works as a hybrid. He writes the idea, builds the team, directs the shoot and produces it through delivery. Today he currently leads social creative for Amazon Music and Amazon Music Latin at Movement Strategy.",
    ],
  },

  // "Selected Clients" box on the home page
  clients: [
    "Amazon Music",
    "Cadillac",
    "Capitol Records",
    "Clarks",
    "Dior",
    "Facebook",
    "Footlocker",
    "Highsnobiety",
    "Hypebeast",
    "Instagram",
    "Jack Daniels",
    "Jordan",
    "Lyft",
    "Lenovo",
    "MLB",
    "Merit",
    "Native Son",
    "Nike",
    "Paper Magazine",
    "Reebok",
    "Usher",
    "Woodford Reserve",
  ],

  // Small text boxes on the home page. Add an `href` to make one a link.
  extras: {
    grass: { label: "“Touch Grass”", href: "" },
  },

  // Hidden pages (not linked from the home page, but the URLs work):
  //   /motion   /stills   /press-kit

  motion: [
    {
      vimeo: "933836470",
      client: "Ricardo Emmanuel",
      title: "Directors Reel",
      year: 2024,
    },
    {
      vimeo: "935616426",
      client: "Ricardo Emmanuel",
      title: "Creative Director Reel",
      year: 2024,
    },
    {
      vimeo: "969276332",
      client: "MLB",
      title: "Echoes — Rickwood Field",
      year: 2024,
    },
    {
      vimeo: "963416824",
      client: "Cadillac × Native Son",
      title: "Cadillac × Native Son",
      year: 2024,
    },
    {
      vimeo: "1094788344",
      client: "Lenovo Legion",
      title: "A Very LAN-tastic Holiday",
      year: 2025,
    },
    { vimeo: "933540641", client: "EVEN", title: "Manifesto", year: 2024 },
    {
      vimeo: "906907254",
      client: "Jack Daniel’s",
      title: "Classic Remix Grant Program",
      year: 2024,
    },
    {
      vimeo: "957476347",
      client: "Karibbean Cuisine",
      title: "Karibbean Cuisine",
      year: 2024,
    },
    {
      vimeo: "870145457",
      client: "Woodford Reserve",
      title: "Joshua Kissi",
      year: 2023,
    },
    { vimeo: "929096262", client: "Driplab", title: "Driplab", year: 2024 },
    { vimeo: "926140599", client: "Ggiata", title: "Ggiata", year: 2024 },
    { vimeo: "834223551", client: "Merit", title: "Great Skin", year: 2023 },
    {
      vimeo: "928292414",
      client: "Nike Football",
      title: "Extra Time with Jazzy Guerra (S1E1)",
      year: 2024,
    },
    {
      vimeo: "928288029",
      client: "Nike Football",
      title: "Extra Time with Tekkerz Kid (S1E3)",
      year: 2024,
    },
    {
      vimeo: "834230088",
      client: "Kids Foot Locker",
      title: "Winter Boots",
      year: 2023,
    },
    {
      vimeo: "914874174",
      client: "Pure Leaf × Revolt",
      title: "Pure Leaf × Revolt",
      year: 2024,
    },
    {
      vimeo: "834223924",
      client: "Nike",
      title: "Día de los Muertos",
      year: 2023,
    },
    {
      vimeo: "834226316",
      client: "Jack Daniel’s",
      title: "Classic Remix",
      year: 2023,
    },
    { vimeo: "834252306", client: "Nike", title: "NYFW ’22", year: 2022 },
    {
      vimeo: "912767607",
      client: "Jordan Brand",
      title: "NFL × Wings",
      year: 2024,
    },
    { vimeo: "834236818", client: "Usher", title: "I Cry", year: 2023 },
    {
      vimeo: "834233571",
      client: "Nike × SNKRS",
      title: "The Drop Off",
      year: 2023,
    },
    {
      vimeo: "834232148",
      client: "Kids Foot Locker",
      title: "Back to School",
      year: 2023,
    },
    {
      vimeo: "834246040",
      client: "Facebook × Giveon",
      title: "Black History Month",
      year: 2023,
    },
    {
      vimeo: "834253383",
      client: "Rit × Nike",
      title: "How to Ice Dye",
      year: 2023,
    },
    {
      vimeo: "834257810",
      client: "Adidas",
      title: "Road to Coachella × Sean Wotherspoon",
      year: 2023,
    },
    {
      vimeo: "383701226",
      client: "Soulection Supply",
      title: "FW ’19",
      year: 2019,
    },
  ],

  stills: [
    "1709269947442-Q09JEF04L1UW21O8YE0R/rica185-014.jpg",
    "1686185683121-JL945C9JBC1MC90FD1P0/R1-07510-0009.jpg",
    "1687205123465-0UCED6WF0NALQ91GQ1KC/Look3_0554-2.jpg",
    "1669936892297-4245OF6676MGJI5E9DKE/clarks.jpg",
    "1669937450574-KCB36T9QKZ4UYFHN27VB/TCL_S3_revolt+206.jpg",
    "1669937091490-2XY6W4S1K4BBQPVL4LHO/rica042-046.jpg",
    "1669936937826-BTW31ZADF86JQZQR299O/A%24APRocky.jpeg",
    "1669937072408-7J5YXG7D9RZ4Z6N792JL/IMG_14801%2Bcopy.jpg",
    "1686185395910-IYVFSF33WYN234VOQU4X/feedpost-first.jpg",
    "1669936972800-K1TQWAGQMWCRB8M6N4ZP/badbunny.jpg",
    "1669936955364-MI6SSBESQ9IZQBIXDXQI/bella+dona.jpg",
    "1669937760279-ZUL8H98L59IXLQQU75UR/_DSC5179.jpg",
    "1669937760858-WAKLWAQGJAQUR321FAZO/_DSC6464.jpg",
    "1669937319488-TTXZ4Q2T0YPKH7RGPLFR/DOTD2-10.jpg",
  ].map((p) => CDN + p),
};
