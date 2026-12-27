/* ==========================================================================
   ABLKOV LAB — Site Content Configuration
   Edit this file to update prices, packages, process copy and contact info.
   No build step required — this file is loaded directly by the browser.
   ========================================================================== */

var SITE = {
  brand: "ABLKOV LAB",
  founder: "Ali Alibekov",
  email: "alialibekov982@gmail.com",
  tagline: "Independent Digital & Creative Studio"
};

/* Address of the contact form at un-static.com, for example
   "https://forms.un-static.com/forms/abc123". Empty: the form opens the visitor's email app. */
var FORM_ENDPOINT = "https://forms.un-static.com/forms/e105e54405350fb8e9d95883f54f0314f20c4c16";

/* Pricing note shown wherever packages are displayed. */
var PRICING_NOTE = "All prices are starting estimates. Final pricing depends on project complexity, scope and agreed deliverables. Third-party services, hosting, domain registration and paid licenses are billed separately unless stated otherwise.";

/* -------------------------------------------------------------------- */
/* Web Development packages                                              */
/* -------------------------------------------------------------------- */
var WEB_PACKAGES = [
  {
    id: "landing-page",
    name: "Landing Page",
    price: "€490",
    desc: "One focused page for a launch, an offer or a campaign.",
    features: [
      "One custom-designed landing page",
      "Responsive desktop and mobile layouts",
      "Clear content structure",
      "Contact or inquiry section",
      "Basic on-page SEO",
      "Two revision rounds"
    ]
  },
  {
    id: "business-website",
    name: "Business Website",
    price: "€990",
    desc: "A complete website that presents your business clearly.",
    features: [
      "Up to 5 pages",
      "Custom visual design",
      "Responsive implementation",
      "Contact form",
      "Basic SEO structure",
      "Two revision rounds"
    ]
  },
  {
    id: "custom-website",
    name: "Custom Website",
    price: "€1,490",
    desc: "A larger site with custom sections and room to expand.",
    features: [
      "Up to 10 pages",
      "More advanced visual layouts",
      "Custom sections and interactions",
      "Content structure suitable for future expansion",
      "Basic SEO foundations",
      "Two revision rounds"
    ]
  }
];

var WEB_FOOTNOTE = "Complex integrations, e-commerce functionality and additional requirements are quoted separately.";

/* -------------------------------------------------------------------- */
/* Video Production packages                                             */
/* -------------------------------------------------------------------- */
var VIDEO_PACKAGES = [
  {
    id: "short-form-video",
    name: "Short-form Video",
    price: "€50",
    desc: "One clip for social channels or ads.",
    features: [
      "One video up to 60 seconds",
      "Professional editing",
      "Basic colour correction",
      "Audio cleanup",
      "Simple subtitles or captions",
      "One revision round"
    ]
  },
  {
    id: "youtube-video",
    name: "YouTube Video",
    price: "€180",
    desc: "A longer edit, cut for pace and clarity.",
    features: [
      "One edited video up to 10 minutes",
      "Cutting and pacing",
      "Basic colour correction",
      "Audio cleanup",
      "One revision round"
    ]
  },
  {
    id: "social-media-pack",
    name: "Social Media Pack",
    price: "€180",
    desc: "A consistent set of short videos for your channels.",
    features: [
      "Four short-form videos",
      "Consistent visual style",
      "Social media-ready exports",
      "Basic captions",
      "One revision round per video"
    ]
  },
  {
    id: "promotional-video",
    name: "Promotional Video",
    price: "€250",
    desc: "A more advanced edit for a product or brand.",
    features: [
      "One promotional video up to 60 seconds",
      "More advanced editing",
      "Motion text where appropriate",
      "Colour correction",
      "Sound design",
      "One revision round"
    ]
  }
];

var VIDEO_FOOTNOTE = "All video packages assume the client supplies the original footage and required materials unless otherwise agreed.";

/* -------------------------------------------------------------------- */
/* Digital Solutions                                                     */
/* -------------------------------------------------------------------- */
var DIGITAL_SOLUTIONS = {
  title: "Custom Digital Projects",
  desc: "Every business has different requirements. Let's discuss your idea and explore the right digital solution.",
  examples: [
    "Workflow improvements",
    "Digital integrations",
    "Business process automation",
    "Tailored digital tools"
  ],
  cta: "Discuss Your Project",
  price: "€45 / hour"
};

/* -------------------------------------------------------------------- */
/* Optional extras                                                       */
/* -------------------------------------------------------------------- */
var EXTRAS = [
  { name: "Additional website page", price: "€90" },
  { name: "Additional video revision", price: "€15" },
  { name: "Additional video export format", price: "€25" }
];

/* -------------------------------------------------------------------- */
/* Process                                                                */
/* -------------------------------------------------------------------- */
var PROCESS = [
  { num: "01", title: "Discovery", desc: "Understanding the client's goals, needs and requirements." },
  { num: "02", title: "Strategy", desc: "Planning the right approach, scope and deliverables." },
  { num: "03", title: "Creation", desc: "Designing, developing and refining the project." },
  { num: "04", title: "Delivery", desc: "Testing, final adjustments and project handover." }
];

/* -------------------------------------------------------------------- */
/* Projects, shown in Selected Work on the home page.                    */
/* title, type, image (1440x900), text, pages (pictures in the viewer)   */
/* link instead of pages turns the row into a link.                      */
/* Work that nobody commissioned must keep the type "Concept project".   */
/* -------------------------------------------------------------------- */
var PROJECTS = [
  {
    title: "ABLKOV LAB website",
    type: "Studio project",
    image: "assets/img/work/home.webp?v=1227c",
    text: "The studio's own site: one variable typeface, three colours and an emblem that sets every angle.",
    pages: [["assets/img/work/home-full.webp?v=1227c", 1440, 6296, "The whole home page of the ABLKOV LAB website"]]
  },
  {
    title: "Constructed city",
    type: "Concept project",
    image: "assets/img/work/city.svg",
    text: "A poster study built from the studio's own shapes: disc, beam, steps and towers.",
    pages: [["assets/img/work/city.svg", 1440, 900, "Red poster with towers, a striped disc and stairs"], ["assets/img/work/city-dark.svg", 720, 720, "The same city on a dark ground"]]
  },
  {
    title: "Your project",
    type: "Start here",
    image: "assets/img/work/next.svg",
    link: "contact.html"
  }
];

/* -------------------------------------------------------------------- */
/* Contact form options                                                  */
/* -------------------------------------------------------------------- */
var SERVICE_OPTIONS = ["Web Development", "Video Production", "Digital Solutions", "Other"];
var BUDGET_OPTIONS = ["Under €500", "€500–€1,000", "€1,000–€2,500", "€2,500–€5,000", "€5,000+"];
