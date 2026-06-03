/* Firm content — Bisara & Co. Advocates */
const FIRM = {
  name: "Bisara & Co.",
  full: "Bisara & Co. Advocates",
  city: "Jakarta, Indonesia",
  address: "Menara Sentosa, Level 31 · Jl. Jend. Sudirman Kav. 52 · Jakarta 12190",
  phone: "+62 21 5099 7400",
  email: "counsel@bisara.co.id",
  hours: "Mon–Fri · 09:00–18:00 WIB",
};

const NAV = [
  { id: "firm",     label: "Firm",     href: "firm.html" },
  { id: "practice", label: "Practice", href: "practice.html" },
  { id: "counsel",  label: "Counsel",  href: "counsel.html" },
  { id: "contact",  label: "Contact",  href: "contact.html" },
];
const HOME_HREF = "Bisara & Co. Advocates.html";

const PRACTICE = [
  { n:"01", title:"Corporate & Commercial", desc:"M&A, joint ventures, foreign investment and board-level governance for companies that move first.", tags:["M&A","Joint Ventures","FDI","Governance"] },
  { n:"02", title:"Litigation & Disputes", desc:"Commercial litigation and arbitration argued with conviction — from the district court to BANI and SIAC.", tags:["Arbitration","Commercial","Enforcement"] },
  { n:"03", title:"Banking & Finance", desc:"Syndicated lending, project finance and capital markets, structured to close on time and on terms.", tags:["Lending","Capital Markets","Project Finance"] },
  { n:"04", title:"Real Estate & Property", desc:"Acquisitions, development and land-rights strategy across Indonesia's fastest-growing corridors.", tags:["Acquisition","Development","Land Rights"] },
  { n:"05", title:"Employment & Labour", desc:"Workforce structuring, executive exits and union negotiation — pragmatic counsel for sensitive matters.", tags:["Restructuring","Disputes","Compliance"] },
  { n:"06", title:"Intellectual Property", desc:"Brand, technology and trade-secret protection, with enforcement that bites when it has to.", tags:["Trademark","Tech","Enforcement"] },
];

const TEAM = [
  { initials:"AB", name:"Arif Bisara, S.H., LL.M.", role:"Founding & Managing Partner", focus:"Corporate · Cross-border M&A", bar:"Admitted 1999 · PERADI" },
  { initials:"SW", name:"Sari Wijaya, S.H.", role:"Partner · Dispute Resolution", focus:"Arbitration · Commercial Litigation", bar:"Admitted 2006 · BANI Arbitrator" },
  { initials:"DT", name:"Daniel Tanuwijaya, LL.M.", role:"Partner · Banking & Finance", focus:"Capital Markets · Project Finance", bar:"Admitted 2008 · PERADI" },
  { initials:"MH", name:"Maya Hartono, S.H.", role:"Senior Associate · IP & Technology", focus:"Brand Protection · Data & Tech", bar:"Admitted 2014 · PERADI" },
];

const WHY = [
  { k:"Senior-led, always", d:"A partner owns your matter end to end. You will never be handed to the bench." },
  { k:"Built for cross-border", d:"Fluent across Indonesian law and international practice, with a network in Singapore and beyond." },
  { k:"Litigation firepower", d:"We prepare every deal as if it will be tested — and try every case as if it will be won." },
  { k:"Discreet & responsive", d:"Confidentiality is absolute and access is direct. Your call is answered, not triaged." },
];

const STATS = [
  { value:850, suffix:"+", label:"Matters resolved" },
  { value:25,  suffix:" yrs", label:"At the bar" },
  { value:98,  suffix:"%", label:"Client retention" },
  { value:45,  prefix:"IDR ", suffix:"T+", label:"Transactions advised" },
];

const MUX_ID = "4IMYGcL01xjs7ek5ANO17JC4VQVUTsojZlnw4fXzwSxc";
const MUX_HLS = `https://stream.mux.com/${MUX_ID}.m3u8`;
const MUX_POSTER = `https://image.mux.com/${MUX_ID}/thumbnail.jpg?time=3`;

Object.assign(window, { FIRM, NAV, HOME_HREF, PRACTICE, TEAM, WHY, STATS, MUX_ID, MUX_HLS, MUX_POSTER });
