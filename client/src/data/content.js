export const SERVICES = [
  { name: "Performance Marketing", desc: "Full-funnel campaigns designed to bring in qualified enquiries and measurable sales.", points: ["Meta & Google Ads", "SEO & Google Business", "Lead generation & WhatsApp funnels", "E-commerce ads"] },
  { name: "Content & Social Media", desc: "Content systems that keep your brand visible, relevant, and credible across platforms.", points: ["Social media handling", "Video production", "UGC videos", "Influencer marketing"] },
  { name: "Branding & Design", desc: "Identity and design assets that make every customer touchpoint feel consistent.", points: ["Logo & brand guide", "Posts, ads & menus", "Brochures & catalogues", "Packaging design"] },
  { name: "Websites & E-commerce", desc: "Conversion-led digital experiences that help momentum turn into action.", points: ["Business websites", "E-commerce stores", "Landing pages", "Mobile-first experiences built for enquiries"] },
  { name: "Print, Signage & Promotion", desc: "Physical, in-person marketing that keeps your presence visible even after the scroll ends.", points: ["Lit & non-lit signage", "Flyers, standees & banners", "Office branding", "Activations & store launches"] },
];

export const SERVICE_OPTIONS = ["Performance Marketing", "Content & Social Media", "Branding & Design", "Websites & E-commerce", "Print & Signage"];
export const BUDGET_OPTIONS = ["Under ₹25k", "₹25k - ₹50k", "₹50k - ₹1L", "₹1L - ₹3L", "₹3L+"];

/** The 11 page sections — drives the HUD counter and the scroll-spy. */
export const SECTIONS = [
  ["home", "HOME"], ["about", "FOUNDERS DESK"], ["services", "SERVICES"], ["work", "WORK"], ["print", "PRINT & SIGNAGE"], ["engagement", "ENGAGEMENT"],
  ["process", "PROCESS"], ["whyus", "WHY US"], ["clients", "CLIENTS"], ["faq", "FAQ"], ["contact", "CONTACT"],
];

export const MENU_LINKS = [["home", "Home"], ["about", "Founders Desk"], ["services", "Services"], ["work", "Work"], ["print", "Print & Signage"], ["process", "Process"], ["engagement", "Engagement"], ["contact", "Contact"]];

export const TICKER_A = ["ROAS 4.8x", "CTR 3.2%", "Sponsored", "Leads +212%", "Reach 1.2M", "Online se offline tak", "Now Open", "50+ Brands"];
export const TICKER_B = ["Ads", "Content", "Design", "Websites", "Print", "Signage", "Launches"];

export const STATS = [[50, "+", "BRANDS SERVED"], [7, "", "INDUSTRIES"], [15, "+", "SERVICES IN-HOUSE"], [1, "", "POINT OF CONTACT"]];

export const ENGAGEMENT = [
  { tag: "MONTHLY RETAINER", title: "For brands that need marketing running every day.", sub: "", points: ["Social media handling", "Ad management", "Monthly creatives & reels", "Dedicated manager"] },
  { tag: "RECOMMENDED", title: "Growth Partnership", sub: "For brands focused on leads and sales.", points: ["Full-funnel ad campaigns", "Landing pages", "Weekly optimisation", "Sales-linked reporting"], dark: true },
  { tag: "PROJECT BASED", title: "For one-time needs with a clear finish line.", sub: "", points: ["Branding or website", "Video shoot or UGC", "Printing & signage", "Launch campaigns"] },
];

export const PROCESS = [
  { title: "Audit", text: "Your business, pages, ads and store — honestly assessed.", icon: "🔍", pos: { left: 0, top: "4%" } },
  { title: "Plan", text: "Channels, budget split, content calendar and creative direction.", icon: "📅", pos: { right: 0, top: "36%" } },
  { title: "Launch", text: "Ads, content and print go live together, tracked from day one.", icon: "🚀", pos: { left: 0, top: "58%" } },
  { title: "Review", text: "What's working, what isn't, and where to put more money.", icon: "📊", pos: { right: 0, top: "80%" } },
];

export const WHY = [
  ["End-to-End Partner", "Ads, content, design, website, print and signage under one roof."],
  ["Leads & Sales, Not Likes", "Every enquiry tracked to its source; what does not pay gets cut."],
  ["Accounts Stay Yours", "Ads, pages and files remain in the client's name."],
  ["One Dedicated Manager", "One person who knows the brand; no vendor chaos."],
  ["Honest Advice", "If it will not work, we'll say so first."],
  ["In-house Execution", "From design to signage, delivered by the in-house team."],
];

export const FAQ = [
  ["Can I work with Ad Prime Media for only one service?", "Yes. We can support a single need such as ads, signage, branding or website design, while still connecting it to the rest of your growth system."],
  ["Do you handle both online marketing and physical branding?", "Yes. Ads, content and websites run online while signage, print and on-ground promotion cover the physical side — one team, one plan."],
  ["Will I own my ad accounts, website and design files?", "Yes. Ads, pages and files remain in your name."],
  ["What happens during the free marketing audit?", "Thirty minutes — we review your Instagram, Google listing, ads, website and storefront, and hand you a clear list of what to fix first."],
  ["Do you work with businesses outside Delhi?", "Yes. Digital work runs from anywhere in India, and print and signage execution is coordinated locally."],
];

export const ABOUT_TEXT =
  "Ad Prime Media is a full-stack digital and brand growth agency helping businesses build visibility, generate leads and increase sales — online and offline. We combine strategy, creative and on-ground execution to give your brand one consistent presence at every touchpoint — from the first scroll to the front door.";
