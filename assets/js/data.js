/* ==========================================================================
   ABLKOV LAB — Site Content Configuration
   Edit this file to update prices, packages, process copy and contact info.
   No build step required — this file is loaded directly by the browser.
   ========================================================================== */

/* Text in the page language. English is the source; nl/ and fr/ load assets/js/lang-*.js,
   which tools/build_languages.py writes. Prices are formatted for the language as well. */
function t(text) {
  var lang = window.LANG, s = String(text == null ? "" : text);
  if (!lang) return s;
  if (Object.prototype.hasOwnProperty.call(lang.text, s)) return lang.text[s];
  return s.replace(/\u20ac(\d[\d,]*)/g, function (_, n) {
    return lang.code === "fr" ? n.replace(/,/g, "\u202f") + "\u00a0\u20ac" : "\u20ac" + n.replace(/,/g, ".");
  });
}
/* Pages in nl/ and fr/ are one folder deeper. */
function asset(path) { return (window.LANG ? "../" : "") + path; }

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
    price: "€2,000",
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
    price: "€3,600",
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
    price: "€6,500",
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
/* Video Editing packages                                                */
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
/* Automation & Integrations                                             */
/* -------------------------------------------------------------------- */
var DIGITAL_SOLUTIONS = {
  title: "Built around your workflow",
  desc: "We connect the tools you already use and automate the steps you now do by hand. Tell us how you work, and we will suggest a solution.",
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
/* Price calculator on the pricing page (assets/js/calc.js)              */
/* price: euros added to the total. A list of three gives the price for  */
/* one page, up to 5 pages and 6 to 10 pages.                            */
/* quote: true means "priced separately", nothing is added to the total. */
/* say: the wording in the message to the studio, when name is not enough. */
/* The page sizes repeat the starting prices in WEB_PACKAGES, and        */
/* "ten" + "bold" equals Custom Website: change them together.           */
/* -------------------------------------------------------------------- */
var CALC = [
  {
    title: "Size",
    groups: [
      { id: "size", label: "How many pages do you need?", options: [
        { id: "one", name: "One page", text: "A launch, an offer or a campaign.", price: 2000 },
        { id: "five", name: "Up to 5 pages", text: "Home, services, about, work, contact.", price: 3600 },
        { id: "ten", name: "6 to 10 pages", text: "More services, more to explain.", price: 5000 },
        { id: "more", name: "More than 10 pages", text: "We price this one with you.", quote: true }
      ] },
      { id: "start", label: "Do you have a website now?", options: [
        { id: "new", say: "new website", name: "No, this is the first", price: 0 },
        { id: "redesign", say: "redesign of the current website", name: "Yes, it needs a redesign", price: 400 }
      ] }
    ]
  },
  {
    title: "Style",
    groups: [
      { id: "look", label: "How should it look and move?", options: [
        { id: "calm", say: "calm style", name: "Calm", text: "A clear custom layout with little motion.", price: 0 },
        { id: "bold", say: "bold style", name: "Bold", text: "Advanced layouts, custom sections and scroll animation.", price: [1000, 1200, 1500] }
      ] }
    ]
  },
  {
    title: "Features",
    groups: [
      { id: "extra", many: true, label: "What should it do?", hint: "A contact section and basic SEO are already included. Pick any number, or none.", options: [
        { id: "request", name: "Quote request form", text: "Guided questions instead of a blank message.", price: 500 },
        { id: "booking", name: "Bookings", text: "Connected to a booking service you use.", price: 300 },
        { id: "gallery", name: "Gallery or projects", text: "Your work with pictures and details.", price: 500 },
        { id: "events", name: "Events calendar", text: "Dates that visitors can browse.", price: 600 },
        { id: "blog", name: "News or blog", text: "Articles with their own pages.", price: 1400 },
        { id: "local", name: "Local search setup", text: "Help people nearby find you on Google.", price: 700 },
        { id: "shop", name: "Online shop or payments", quote: true },
        { id: "connect", name: "Link to other software", text: "Accounting, CRM, stock.", quote: true }
      ] }
    ]
  },
  {
    title: "Content",
    groups: [
      { id: "langs", label: "How many languages?", hint: "You supply the text in each language.", options: [
        { id: "lang1", say: "one language", name: "One", price: 0 },
        { id: "lang2", say: "two languages", name: "Two", price: 600 },
        { id: "lang3", say: "three languages", name: "Three", price: 900 }
      ] },
      { id: "edit", label: "Who updates the site later?", options: [
        { id: "studio", say: "the studio updates the site", name: "The studio", text: "You send us the changes.", price: 0 },
        { id: "small", say: "client makes small changes", name: "We do, small changes", text: "Text, photos, opening hours.", price: 600 },
        { id: "pages", say: "client edits whole pages", name: "We do, whole pages", text: "New pages and articles.", price: 1600 }
      ] }
    ]
  }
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
    image: "assets/img/work/home.webp?v=1229i",
    text: "The studio's own site: one variable typeface, three colours and an emblem that sets every angle.",
    pages: [["assets/img/work/home-full.webp?v=1229i", 1440, 6696, "The whole home page of the ABLKOV LAB website"]]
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
var SERVICE_OPTIONS = ["Web Development", "Video Editing", "Automation & Integrations", "Other"];
var BUDGET_OPTIONS = ["Under €500", "€500–€1,000", "€1,000–€2,500", "€2,500–€5,000", "€5,000+"];
