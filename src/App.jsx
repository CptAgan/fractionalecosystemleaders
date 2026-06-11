import { useEffect, useRef, useState, useCallback } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Mail,
  Network,
  Workflow,
  BarChart3,
  Plug,
  Sparkles,
  Users,
  Compass,
  Building2,
  Briefcase,
  LineChart,
  Search,
  Handshake,
  GraduationCap,
  GitBranch,
  Gauge,
  Globe,
  Plus,
  Check,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import PartnershipChatbot from "./PartnershipChatbot.jsx";

/* ------------------------------------------------------------------
   CONFIG
-------------------------------------------------------------------*/
import { BRAND, EMAIL, FORM_EMAIL, CAL_URL, URGENT_URL, FORMSPREE_ENDPOINT, mailto, LogoMark, ThemeToggle } from "./shared.jsx";
export { FORMSPREE_ENDPOINT, LogoMark };

const BOOKING_LINK = CAL_URL;

const REDUCED =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------
   CONTENT, tightened
-------------------------------------------------------------------*/
const NAV_LINKS = [
  { label: "Problem", href: "#problem" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Services", href: "#services" },
  { label: "Impact", href: "#proof" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const PROBLEMS = [
  { icon: Compass, title: "Unclear thesis", body: "No sharp view of which partners, integrations and markets actually create leverage.", span: "lg:col-span-2" },
  { icon: Network, title: "Dormant networks", body: "Signed partners. Logos on a slide. Silence in the pipeline." },
  { icon: Users, title: "Sales misalignment", body: "AEs don’t know when, or how, to involve a partner." },
  { icon: BarChart3, title: "No attribution", body: "Partner influence invisible in the CRM. Nothing reaches the board." },
  { icon: Globe, title: "EMEA without local credibility", body: "Launching or scaling in Europe without the partners, references and routes that make buyers trust you." },
  { icon: Plug, title: "Integrations without revenue", body: "Best-of-breed integrations shipped. No commercial motion around them.", span: "lg:col-span-2" },
  { icon: Sparkles, title: "Vanity partnerships", body: "Press releases. No tiering, cadence or traction underneath." },
];

const ETHOS = [
  ["Connected ecosystems", "over isolated channels"],
  ["Operators", "not theorists"],
  ["Systems", "not slide decks"],
  ["Revenue contribution", "not vanity logos"],
  ["Partner quality", "over partner quantity"],
  ["Execution rhythm", "over strategy theatre"],
  ["EMEA nuance", "over copy-paste GTM"],
  ["Integration-led GTM", "over technical checkboxes"],
];

const OS_STEPS = [
  { n: "01", icon: Search, title: "Audit", does: "Map partners, integrations and markets. Score maturity.", gets: "Opportunity map and the real leverage points." },
  { n: "02", icon: Compass, title: "Strategy", does: "Set the ecosystem thesis.", gets: "Partner ICP, integration priorities, market routes." },
  { n: "03", icon: Handshake, title: "Build", does: "Recruit the right partners. Stand up ISV and marketplace motions.", gets: "Qualified partners. A live commercial motion." },
  { n: "04", icon: GraduationCap, title: "Enablement", does: "Equip partners and AEs.", gets: "Plays, content, one shared narrative." },
  { n: "05", icon: GitBranch, title: "Co-sell & referral", does: "Build joint account maps and referral systems.", gets: "A motion Sales actually uses." },
  { n: "06", icon: BarChart3, title: "Attribution", does: "Wire partner tracking into the CRM.", gets: "Sourced and influenced revenue, visible." },
  { n: "07", icon: Gauge, title: "Executive cadence", does: "Run QBRs and the KPI pack.", gets: "A board-level rhythm that compounds." },
];

const SERVICES = [
  {
    icon: Search,
    name: "Diagnostic Sprint",
    duration: "2–4 weeks",
    badge: "Best Starting Point",
    fit: "Unsure where the ecosystem can create leverage.",
    outcome: "Audit, maturity score, opportunity map and a 90-day roadmap.",
    deliverables: ["Ecosystem audit report", "Partner maturity score", "Opportunity map", "Quick-win plan", "90-day roadmap"],
    micro: "Start with clarity",
  },
  {
    icon: Workflow,
    name: "90-Day Partner Revenue Sprint",
    duration: "12 weeks",
    badge: "Top Choice",
    fit: "Ready to execute and test commercial contribution.",
    outcome: "Thesis, recruited partners, enablement, co-sell and the first pipeline rhythm.",
    deliverables: ["Partner thesis & ICP", "Recruited partner shortlist", "Enablement kit", "Co-sell process", "Pipeline rhythm & dashboard"],
    micro: "Prove the motion",
    featured: true,
  },
  {
    icon: Briefcase,
    name: "Fractional Head of Partnerships",
    duration: "3–9 months",
    fit: "Senior execution needed before a full-time hire.",
    outcome: "Ongoing leadership: recruitment, QBRs, governance and executive reporting.",
    deliverables: ["Senior operating lead, embedded", "Partner recruitment engine", "QBR cadence", "Co-sell governance", "Board reporting pack", "Permanent-hire handover"],
    micro: "Lead without the premature hire",
  },
  {
    icon: Globe,
    name: "EMEA Ecosystem Launchpad",
    duration: "8–16 weeks",
    map: true,
    fit: "SaaS, fintech and AI companies launching or scaling in Europe.",
    outcome: "A commercial springboard: right countries, right partners, local routes, first proof points, before hiring a European team.",
    deliverables: ["Country prioritisation", "Regional partner & integration map", "Localised GTM narrative", "Target partner outreach", "First ecosystem proof points"],
    micro: "Land with local credibility",
  },
  {
    icon: Gauge,
    name: "Urgent Partnership Working Session",
    duration: "90 min",
    badge: "\u20AC500 \u00B7 Same week",
    href: URGENT_URL,
    fit: "Companies that need fast external support while the iron is hot.",
    outcome: "A paid, high-intensity session for urgent partner, channel, ecosystem or market-entry matters. Not a discovery call; we work the issue live: a critical opportunity, a market decision, partner conflict, pipeline acceleration, an executive narrative, or a stalled motion.",
    deliverables: ["90-minute live working session", "Direct review of your urgent situation", "Practical recommendations during the call", "Clear next actions and decision points", "Written working notes within 24 hours"],
    micro: "Book the 90-min session",
  },
  {
    icon: Network,
    name: "Partner Operating System Build",
    duration: "6–12 weeks",
    fit: "Partners and integrations exist. Operating discipline doesn’t.",
    outcome: "Attribution, tiering, enablement, KPI pack and the routines that hold it together.",
    deliverables: ["CRM attribution setup", "Partner tiering model", "Enablement & templates", "KPI pack", "Management cadence"],
    micro: "Install the system",
  },
];

const PERSONAS = [
  {
    icon: Building2,
    role: "CEO / Founder",
    cares: "Predictable growth levers. A credible ecosystem story for the board.",
    buys: "A proven motion before committing headcount.",
    objection: "“Is this real revenue, or another experiment?”",
    shift: "Partnerships move from experiment to forecastable growth lever.",
  },
  {
    icon: LineChart,
    role: "CRO / CCO",
    cares: "Pipeline coverage, attribution, channels that complement direct Sales.",
    buys: "Partner-sourced SQLs and influenced ARR they can defend.",
    objection: "“Will this distract my AEs or feed them?”",
    shift: "Partner pipeline shows up in the forecast, sourced and influenced.",
  },
  {
    icon: Briefcase,
    role: "VP Sales / Country Manager",
    cares: "Quota, regional traction, partners that shorten deal cycles.",
    buys: "Co-sell plays that make partners a deal accelerant.",
    objection: "“I don’t have time to manage another channel.”",
    shift: "Partners shorten cycles instead of adding work.",
  },
  {
    icon: Plug,
    role: "Product / Integrations",
    cares: "Integrations that are adopted and tied to commercial outcomes.",
    buys: "A GTM wrapper that turns integrations into pipeline.",
    objection: "“We built it, why isn’t it driving revenue?”",
    shift: "Integrations earn pipeline, not just a logo wall.",
  },
  {
    icon: Users,
    role: "Investor / Board",
    cares: "Capital-efficient growth. De-risked expansion.",
    buys: "A measurable system that reduces execution risk.",
    objection: "“Can the team execute this without a full hire?”",
    shift: "The ecosystem becomes a measurable, de-risked growth asset.",
  },
];

const TIMELINE = [
  { when: "30 days", title: "Audit & quick wins", body: "Maturity score, opportunity map, first momentum." },
  { when: "90 days", title: "Revenue sprint", body: "Thesis, partners, enablement, first pipeline rhythm." },
  { when: "3–9 months", title: "Fractional leadership", body: "QBRs, governance, board-level cadence." },
  { when: "EMEA-ready", title: "Ecosystem Launchpad", body: "Right countries, local partners, first proof points." },
  { when: "Optional", title: "Permanent handover", body: "Clean transition once the system is repeatable." },
];

const METRICS = [
  { group: "Input", items: ["Target partners identified", "Partner meetings booked", "Partners qualified", "Enablement sessions delivered"] },
  { group: "Activation", items: ["Partners onboarded", "Joint account maps completed", "Partner campaigns launched", "AEs enabled"] },
  { group: "Pipeline", items: ["Partner-sourced SQLs", "Partner-influenced opportunities", "Partner-assisted acceleration", "Pipeline value"] },
  { group: "Revenue", items: ["Closed-won partner-sourced revenue", "Influenced ARR", "Implementation capacity unlocked", "Expansion support"] },
  { group: "Operating", items: ["CRM attribution quality", "QBR completion", "Partner tier movement", "Dormant partner reduction"] },
];

const COVERAGE = [
  "Strategic partnerships",
  "Integrations & best-of-breed ecosystems",
  "Implementation partners",
  "ISV / ERP / marketplace motions",
  "Co-sell & referral systems",
  "EMEA market entry",
  "Local ecosystem credibility",
  "Partner-sourced & influenced revenue",
];

const MARQUEE = ["B2B SaaS", "Fintech", "AI", "ERP / ISV", "Enterprise Software", "EMEA Market Entry", "Integrations", "Marketplaces", "Co-sell", "Implementation Partners"];

const FAQS = [
  { q: "What is Fractional Ecosystem Leaders?", a: "Fractional experts who build the partner, integration and market-entry ecosystems behind modern B2B growth, senior leadership and hands-on execution, without the risk or cost of a premature full-time hire." },
  { q: "Who is it for?", a: "B2B SaaS, fintech, AI, ERP/ISV and enterprise software companies, typically 50 to 300 employees, including companies growing or launching in EMEA. Buyers: CEOs, CROs, CCOs, VPs of Sales, Country Managers, Product leaders and investors." },
  { q: "How is it different from a channel consultant?", a: "We cover the whole ecosystem, partnerships, integrations, implementation partners, ISV/ERP/marketplace motions, co-sell and EMEA entry, not just channel. Operator-led, execution-first, measured on partner-sourced and partner-influenced revenue. You own the system we install." },
  { q: "Is this consulting or execution?", a: "Both; execution comes first. Our operators run the motion alongside your Sales and Product teams, then transition ownership to you." },
  { q: "Do we need a full-time Head of Partnerships instead?", a: "Often not yet. Hiring a VP before the motion is proven is expensive and risky. We install and validate the system first, then support a clean transition to a permanent hire." },
  { q: "Can you guarantee pipeline?", a: "No responsible operator guarantees revenue. We commit to the right thesis and disciplined execution that materially improve the odds, and the visibility, of partner pipeline. An ecosystem is not a substitute for product-market fit." },
  { q: "What does the ecosystem cover?", a: "Strategic partnerships; integrations and best-of-breed software; implementation partners; ISV, ERP and marketplace motions; co-sell and referral; EMEA market entry; local credibility; partner-sourced and influenced revenue." },
  { q: "How fast can we see progress?", a: "Audit, maturity score and roadmap in 2–4 weeks. First thesis, recruited partners and pipeline rhythm within 12 weeks." },
  { q: "How does the EMEA Ecosystem Launchpad work?", a: "A commercial springboard for non-European SaaS, fintech and AI companies entering Europe: right countries, right partners and integrations, local go-to-market routes and first proof points, before hiring a European team." },
  { q: "How do you connect integrations to revenue?", a: "We wrap a commercial motion around them, joint value narrative, co-sell plays, account mapping, AE enablement and attribution, so integrations generate pipeline instead of sitting as a checkbox." },
  { q: "How do we contact Fractional Ecosystem Leaders?", a: `Book a 20-minute call, or email ${EMAIL}.` },
];

/* ------------------------------------------------------------------
   HOOKS & PRIMITIVES
-------------------------------------------------------------------*/
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (ref.current) ref.current.style.setProperty("--p", p.toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={ref} className="progress-bar" aria-hidden="true" />;
}

function tiltHandlers(max = 5) {
  if (REDUCED) return {};
  return {
    onMouseMove: (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    },
    onMouseLeave: (e) => {
      const el = e.currentTarget;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    },
  };
}

function magneticHandlers(strength = 0.25) {
  if (REDUCED) return {};
  return {
    onMouseMove: (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", `${(e.clientX - r.left - r.width / 2) * strength}px`);
      el.style.setProperty("--tyy", `${(e.clientY - r.top - r.height / 2) * strength}px`);
    },
    onMouseLeave: (e) => {
      e.currentTarget.style.setProperty("--tx", "0px");
      e.currentTarget.style.setProperty("--tyy", "0px");
    },
  };
}

/* Brand mark: three connected nodes in a rounded square (matches the og-image) */


const Eyebrow = ({ children }) => (
  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
    <span className="h-px w-6 bg-[var(--accent)]/60" aria-hidden="true" />
    {children}
  </span>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
    <Sparkles className="h-3 w-3" aria-hidden="true" />
    {children}
  </span>
);

const Button = ({ as = "a", variant = "primary", className = "", children, ...rest }) => {
  const Tag = as;
  const base =
    "magnetic group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-colors duration-300 focus-visible:outline-none";
  const styles = {
    primary: "bg-[var(--contrast)] text-[var(--contrast-text)] hover:opacity-90",
    accent: "shine bg-[var(--accent)] text-[var(--on-accent)] hover:brightness-105",
    ghost: "glass text-[var(--text)] hover:border-[var(--hair-strong)]",
  };
  return (
    <Tag className={`${base} ${styles[variant]} ${className}`} {...magneticHandlers()} {...rest}>
      {children}
    </Tag>
  );
};

const canvasPalette = () => {
  const dark = (document.documentElement.dataset.theme || "light") === "dark";
  return dark
    ? { accent: (a) => `rgba(210,169,111,${a})`, node: (a) => `rgba(240,237,231,${a})`, grey: (a) => `rgba(150,148,142,${a})`, green: (a) => `rgba(110,231,183,${a})`, glow: 0.85 }
    : { accent: (a) => `rgba(169,128,61,${a})`, node: (a) => `rgba(35,33,29,${a})`, grey: (a) => `rgba(141,135,121,${a})`, green: (a) => `rgba(22,163,74,${a})`, glow: 0.8 };
};

/* ------------------------------------------------------------------
   3D ECOSYSTEM GLOBE (hero)
-------------------------------------------------------------------*/
function EcosystemGlobe() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");

    const NODES = [];
    const bands = [
      { lat: 0.95, count: 8 },
      { lat: 0.0, count: 14 },
      { lat: -0.95, count: 8 },
    ];
    bands.forEach(({ lat, count }, b) => {
      for (let i = 0; i < count; i++) {
        const phi = (i / count) * Math.PI * 2 + b * 0.4;
        const cosLat = Math.cos(lat);
        NODES.push({
          x: Math.cos(phi) * cosLat,
          y: Math.sin(lat),
          z: Math.sin(phi) * cosLat,
          band: b,
          tw: Math.random() * Math.PI * 2,
        });
      }
    });
    const LINKS = [];
    NODES.forEach((n, i) => {
      const next = NODES.find((m, j) => j !== i && m.band === n.band && j === i + 1);
      if (next) LINKS.push([i, NODES.indexOf(next)]);
    });

    let rotY = 0.6, rotX = -0.28;
    let velY = REDUCED ? 0 : 0.0028;
    let dragging = false, lastX = 0, lastY = 0, raf = 0, running = true, t = 0;

    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      canvas.width = r.width * DPR;
      canvas.height = r.height * DPR;
      canvas.style.width = `${r.width}px`;
      canvas.style.height = `${r.height}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const vis = new IntersectionObserver(
      ([e]) => {
        running = e.isIntersecting;
        if (running && !raf) raf = requestAnimationFrame(frame);
      },
      { threshold: 0.05 }
    );
    vis.observe(wrap);

    const project = (p) => {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      let x = p.x * cy + p.z * sy;
      let z = -p.x * sy + p.z * cy;
      let y = p.y * cx - z * sx;
      z = p.y * sx + z * cx;
      const W = canvas.width, H = canvas.height;
      const R = Math.min(W, H) * 0.34;
      const persp = 2.6 / (2.6 + z);
      return { sx: W / 2 + x * R * persp, sy: H / 2 + y * R * persp, z, persp };
    };

    function frame() {
      const pal = canvasPalette();
      const accent = (a) => pal.accent(a * pal.glow);
      const bone = pal.node;
      raf = 0;
      if (!running) return;
      t += 1;
      if (!dragging) {
        velY += ((REDUCED ? 0 : 0.0028) - velY) * 0.02;
        rotY += velY;
      }
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const ringPts = [];
      for (let i = 0; i <= 90; i++) {
        const a = (i / 90) * Math.PI * 2;
        ringPts.push(project({ x: Math.cos(a), y: 0, z: Math.sin(a) }));
      }
      const drawRing = (front) => {
        ctx.beginPath();
        let started = false;
        ringPts.forEach((p) => {
          const isFront = p.z < 0;
          if (isFront === front) {
            if (!started) { ctx.moveTo(p.sx, p.sy); started = true; }
            else ctx.lineTo(p.sx, p.sy);
          } else started = false;
        });
        ctx.strokeStyle = accent(front ? 0.3 : 0.1);
        ctx.lineWidth = DPR;
        ctx.stroke();
      };
      drawRing(false);

      const core = project({ x: 0, y: 0, z: 0 });
      const coreR = Math.min(W, H) * 0.055;
      const g = ctx.createRadialGradient(core.sx, core.sy, 0, core.sx, core.sy, coreR * 3.2);
      g.addColorStop(0, accent(0.5));
      g.addColorStop(0.4, accent(0.12));
      g.addColorStop(1, accent(0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(core.sx, core.sy, coreR * 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = accent(0.95);
      ctx.beginPath();
      ctx.arc(core.sx, core.sy, coreR * 0.42, 0, Math.PI * 2);
      ctx.fill();

      const proj = NODES.map((n) => ({ ...project(n), tw: n.tw, band: n.band }));

      LINKS.forEach(([a, b]) => {
        const A = proj[a], B = proj[b];
        const back = A.z > 0 && B.z > 0;
        ctx.beginPath();
        ctx.moveTo(A.sx, A.sy);
        ctx.lineTo(B.sx, B.sy);
        ctx.strokeStyle = bone(back ? 0.05 : 0.13);
        ctx.lineWidth = DPR * 0.8;
        ctx.stroke();
      });

      proj.forEach((p, i) => {
        if (i % 3 !== 0) return;
        const phase = (t * 0.008 + i * 0.37) % 1;
        const px = p.sx + (core.sx - p.sx) * phase;
        const py = p.sy + (core.sy - p.sy) * phase;
        const fade = Math.sin(phase * Math.PI);
        ctx.beginPath();
        ctx.moveTo(p.sx, p.sy);
        ctx.lineTo(core.sx, core.sy);
        ctx.strokeStyle = accent(p.z < 0 ? 0.07 : 0.03);
        ctx.lineWidth = DPR * 0.7;
        ctx.stroke();
        ctx.fillStyle = accent(0.85 * fade * (p.z < 0 ? 1 : 0.35));
        ctx.beginPath();
        ctx.arc(px, py, DPR * 1.6, 0, Math.PI * 2);
        ctx.fill();
      });

      [...proj]
        .sort((a, b) => b.z - a.z)
        .forEach((p) => {
          const front = p.z < 0;
          const twinkle = 0.65 + Math.sin(t * 0.03 + p.tw) * 0.35;
          const r = DPR * (front ? 2.4 : 1.5) * p.persp * twinkle;
          ctx.fillStyle = p.band === 1 ? accent(front ? 0.9 : 0.3) : bone(front ? 0.85 : 0.25);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(r, 0.6), 0, Math.PI * 2);
          ctx.fill();
        });

      drawRing(true);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    const down = (e) => {
      dragging = true;
      lastX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      lastY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    };
    const move = (e) => {
      if (!dragging) return;
      const cx = e.clientX ?? e.touches?.[0]?.clientX ?? lastX;
      const cyy = e.clientY ?? e.touches?.[0]?.clientY ?? lastY;
      rotY += (cx - lastX) * 0.005;
      rotX += (cyy - lastY) * 0.003;
      rotX = Math.max(-1.1, Math.min(1.1, rotX));
      lastX = cx;
      lastY = cyy;
    };
    const up = () => (dragging = false);
    canvas.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      vis.disconnect();
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative aspect-square w-full cursor-grab active:cursor-grabbing">
      <div className="halo pointer-events-none absolute inset-[8%] rounded-full" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="relative h-full w-full"
        role="img"
        aria-label="Interactive 3D visual: partner, integration and market nodes orbiting a central operating system, with signals flowing inward, drag to rotate."
      />
    </div>
  );
}

/* ------------------------------------------------------------------
   BEFORE / AFTER ECOSYSTEM SWITCHER (Impact)
   Same projection language as the hero. mix 0 = dormant, 1 = operated.
-------------------------------------------------------------------*/
function BeforeAfter() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [state, setState] = useState("before");
  const target = useRef(0);

  useEffect(() => {
    target.current = state === "after" ? 1 : 0;
  }, [state]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");

    /* flat-ish 3D field: nodes on a tilted disc with slight depth */
    const TYPES = ["ISV", "VAR", "ERP", "Advisory", "SI", "Marketplace", "Referral", "Reseller", "API", "MSP", "Consultancy", "Platform", "Fintech", "GSI", "PSP", "Unified API", "CRM", "Distributor", "Agency", "OEM", "Accounting", "Integrator", "Alliance", "HRIS", "Payments", "BPO"];
    /* Best-of-breed cluster: connected to each other (green) in the After state */
    const BOB = ["ERP", "CRM", "SI", "Advisory", "Unified API"];
    const N = 26;
    const NODES = [];
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < N; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 0.35 + rnd() * 0.62;
      NODES.push({
        x: Math.cos(a) * r,
        y: (rnd() - 0.5) * 0.5,
        z: Math.sin(a) * r,
        tw: rnd() * Math.PI * 2,
        label: i < TYPES.length ? TYPES[i] : null,
      });
    }

    let mix = 0, rotY = 0.3, raf = 0, running = true, t = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      canvas.width = r.width * DPR;
      canvas.height = r.height * DPR;
      canvas.style.width = `${r.width}px`;
      canvas.style.height = `${r.height}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const vis = new IntersectionObserver(
      ([e]) => {
        running = e.isIntersecting;
        if (running && !raf) raf = requestAnimationFrame(frame);
      },
      { threshold: 0.05 }
    );
    vis.observe(wrap);

    const project = (p) => {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(-0.42), sx = Math.sin(-0.42);
      let x = p.x * cy + p.z * sy;
      let z = -p.x * sy + p.z * cy;
      let y = p.y * cx - z * sx;
      z = p.y * sx + z * cx;
      const W = canvas.width, H = canvas.height;
      const R = Math.min(W, H) * 0.42;
      const persp = 2.8 / (2.8 + z);
      return { sx: W / 2 + x * R * persp, sy: H / 2 + y * R * persp * 0.86, z, persp };
    };

    function frame() {
      const pal = canvasPalette();
      const accent = (a) => pal.accent(a * pal.glow);
      const grey = pal.grey;
      raf = 0;
      if (!running) return;
      t += 1;
      mix += (target.current - mix) * (REDUCED ? 1 : 0.045);
      if (!REDUCED) rotY += 0.0012 + mix * 0.0012;

      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const core = project({ x: 0, y: 0, z: 0 });
      const proj = NODES.map((n) => ({ ...project(n), tw: n.tw, label: n.label }));

      /* links + pulses fade in with mix */
      if (mix > 0.02) {
        /* best-of-breed cluster: green links between ERP, CRM, SI, Advisory, Unified API and the core */
        const bobIdx = NODES.map((n, i) => (n.label && BOB.includes(n.label) ? i : -1)).filter((i) => i >= 0);
        const green = pal.green;
        for (let a = 0; a < bobIdx.length; a++) {
          for (let b = a + 1; b < bobIdx.length; b++) {
            const A = proj[bobIdx[a]], B = proj[bobIdx[b]];
            ctx.beginPath();
            ctx.moveTo(A.sx, A.sy);
            ctx.lineTo(B.sx, B.sy);
            ctx.strokeStyle = green(0.22 * mix);
            ctx.lineWidth = DPR * 0.9;
            ctx.stroke();
          }
          const A = proj[bobIdx[a]];
          ctx.beginPath();
          ctx.moveTo(A.sx, A.sy);
          ctx.lineTo(core.sx, core.sy);
          ctx.strokeStyle = green(0.3 * mix);
          ctx.lineWidth = DPR;
          ctx.stroke();
        }
        proj.forEach((p, i) => {
          ctx.beginPath();
          ctx.moveTo(p.sx, p.sy);
          ctx.lineTo(core.sx, core.sy);
          ctx.strokeStyle = accent(0.1 * mix);
          ctx.lineWidth = DPR * 0.7;
          ctx.stroke();

          if (i % 2 === 0) {
            const phase = (t * 0.009 + i * 0.31) % 1;
            const px = p.sx + (core.sx - p.sx) * phase;
            const py = p.sy + (core.sy - p.sy) * phase;
            ctx.fillStyle = accent(0.9 * Math.sin(phase * Math.PI) * mix);
            ctx.beginPath();
            ctx.arc(px, py, DPR * 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        /* core glow grows with mix */
        const coreR = Math.min(W, H) * 0.05 * (0.4 + mix);
        const g = ctx.createRadialGradient(core.sx, core.sy, 0, core.sx, core.sy, coreR * 3.4);
        g.addColorStop(0, accent(0.55 * mix));
        g.addColorStop(0.4, accent(0.14 * mix));
        g.addColorStop(1, accent(0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(core.sx, core.sy, coreR * 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = accent(0.95 * mix);
        ctx.beginPath();
        ctx.arc(core.sx, core.sy, coreR * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      /* nodes: grey + dim → amber + lively, with partner-type labels */
      const fontPx = Math.max(9 * DPR, Math.min(W, H) * 0.024);
      ctx.font = `500 ${fontPx}px "Geist Mono", ui-monospace, monospace`;
      ctx.textBaseline = "middle";
      proj.forEach((p) => {
        const twinkle = 0.7 + Math.sin(t * (0.008 + 0.025 * mix) + p.tw) * 0.3 * (0.3 + 0.7 * mix);
        const r = DPR * (1.6 + 1.3 * mix) * p.persp * twinkle;
        const cGrey = grey(0.45 * (1 - mix) + 0.05);
        const cAcc = accent(0.85 * mix);
        ctx.fillStyle = mix > 0.5 ? cAcc : cGrey;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(r, 0.6), 0, Math.PI * 2);
        ctx.fill();

        if (p.label) {
          const depthFade = 0.45 + 0.55 * p.persp; // nearer = clearer
          const labelAlpha = (0.4 + 0.45 * mix) * depthFade;
          ctx.fillStyle = mix > 0.5 ? accent(labelAlpha) : grey(labelAlpha * 0.9);
          ctx.fillText(p.label.toUpperCase(), p.sx + r + 6 * DPR, p.sy);
        }
      });

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      vis.disconnect();
    };
  }, []);

  return (
    <div className="reveal glass mt-14 overflow-hidden rounded-2xl">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--hair)] p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <h3 className="text-lg font-medium tracking-tight">
            {state === "before" ? "Your ecosystem today" : "Your ecosystem, operated"}
          </h3>
          <p className="mt-1 text-sm text-[var(--text-dim)]">
            {state === "before"
              ? "Partners signed. Nothing connected. Nothing measured."
              : "Connected, enabled, attributed, revenue flowing to the core."}
          </p>
        </div>
        {/* segmented toggle */}
        <div className="glass flex rounded-full p-1" role="group" aria-label="Toggle ecosystem state">
          {["before", "after"].map((s) => (
            <button
              key={s}
              onClick={() => setState(s)}
              aria-pressed={state === s}
              className={`rounded-full px-5 py-2 text-sm font-medium capitalize transition-all duration-300 ${
                state === s
                  ? "bg-[var(--accent)] text-[var(--on-accent)]"
                  : "text-[var(--text-dim)] hover:text-[var(--text)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div ref={wrapRef} className="relative h-[420px] w-full sm:h-[540px]">
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          role="img"
          aria-label={
            state === "before"
              ? "Visual: scattered grey dormant partner nodes, ISVs, VARs, ERPs, advisories, SIs, marketplaces, with no connections."
              : "Visual: the same partner types lit amber, connected, with revenue signals flowing to a glowing core."
          }
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   EMEA MINI MAP (Launchpad card)
-------------------------------------------------------------------*/
const EMEA_DOTS = [
  { n: "United Kingdom", x: 30, y: 34 },
  { n: "Netherlands", x: 47, y: 38 },
  { n: "Belgium", x: 44, y: 44 },
  { n: "France", x: 38, y: 56 },
  { n: "Germany", x: 56, y: 44 },
  { n: "Austria", x: 60, y: 56 },
  { n: "Spain", x: 26, y: 74 },
  { n: "Sweden", x: 60, y: 16 },
];

function EmeaMap() {
  return (
    <svg viewBox="0 0 100 90" className="h-16 w-20" role="img" aria-label="Map of key EMEA markets: UK, Netherlands, Belgium, France, Germany, Austria, Spain and Sweden.">
      {/* faint connective arcs */}
      {EMEA_DOTS.slice(1).map((d, i) => (
        <line key={i} x1={EMEA_DOTS[0].x} y1={EMEA_DOTS[0].y} x2={d.x} y2={d.y} stroke="var(--accent)" strokeOpacity="0.18" strokeWidth="0.6" />
      ))}
      {EMEA_DOTS.map((d, i) => (
        <g key={d.n} className="emea-dot" style={{ animationDelay: `${i * 0.35}s` }}>
          <title>{d.n}</title>
          <circle cx={d.x} cy={d.y} r="3.4" fill="var(--accent)" fillOpacity="0.18" />
          <circle cx={d.x} cy={d.y} r="1.6" fill="var(--accent)" fillOpacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------
   NAV
-------------------------------------------------------------------*/
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-[var(--hair)] bg-[var(--veil)] backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${BRAND}, home`}>
          <LogoMark className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-tight">
            Fractional Ecosystem <span className="text-[var(--text-dim)]">Leaders</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="group relative text-sm text-[var(--text-dim)] transition-colors hover:text-[var(--text)]">
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button as="a" href={BOOKING_LINK} target="_blank" rel="noopener" variant="accent" className="px-5 py-2.5">
            Book a Call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
        <ThemeToggle />
        <button
          className="grid h-10 w-10 place-items-center rounded-md border border-[var(--hair)]"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-[var(--hair)] bg-[var(--veil)] px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-[var(--hair)] py-3 text-[var(--text-dim)]">
                {l.label}
              </a>
            ))}
            <Button as="a" href={BOOKING_LINK} target="_blank" rel="noopener" variant="accent" className="mt-4">
              Book a 20-minute call
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------
   HERO
-------------------------------------------------------------------*/
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 sm:pt-44">
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[var(--accent)]/[0.06] blur-[150px]" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_1fr]">
          <div>
            <div className="rise" style={{ animationDelay: "0.05s" }}>
              <Eyebrow>Fractional ecosystem leadership</Eyebrow>
            </div>

            <h1 className="rise mt-6 text-balance text-[2.9rem] font-semibold leading-[1.0] tracking-[-0.035em] sm:text-6xl lg:text-7xl" style={{ animationDelay: "0.12s" }}>
              Partnerships, integrations and market entry, turned into{" "}
              <span className="serif-accent bg-gradient-to-br from-[var(--accent)] via-[var(--accent-mid)] to-[var(--accent-deep)] bg-clip-text text-transparent">
                a connected revenue engine.
              </span>
            </h1>

            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-[var(--text-dim)]" style={{ animationDelay: "0.2s" }}>
              We build the partner, integration and market-entry ecosystems behind modern B2B
              growth, without the cost or risk of a premature full-time hire.
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.28s" }}>
              <Button as="a" href={BOOKING_LINK} target="_blank" rel="noopener" variant="accent">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a 20-minute call
              </Button>
              <Button as="a" href="#ecosystem" variant="ghost">
                See how it works
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Button>
            </div>

            <p className="rise mt-6 max-w-md text-sm text-[var(--text-faint)]" style={{ animationDelay: "0.34s" }}>
              Operator-led. Execution-first. EMEA-ready.
            </p>
          </div>

          <div className="rise relative mx-auto w-full max-w-[480px]" style={{ animationDelay: "0.3s" }}>
            <EcosystemGlobe />
            <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-faint)]">
                Partners · Integrations · Markets → One system
              </span>
            </div>
          </div>
        </div>

        <div className="mt-20 border-y border-[var(--hair)] py-5 marquee-mask" aria-label="Industries served">
          <div className="drift gap-12">
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className="flex items-center gap-12 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-faint)]">
                {m}
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]/50" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   SECTION SHELL
-------------------------------------------------------------------*/
const Section = ({ id, children, className = "", alt = false }) => (
  <section
    id={id}
    className={`relative scroll-mt-24 ${alt ? "border-y border-[var(--hair)] bg-[var(--ink-2)]/70" : ""}`}
  >
    <div className={`mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 ${className}`}>{children}</div>
  </section>
);

const SectionHead = ({ eyebrow, title, lede, center }) => (
  <div className={`reveal max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h2>
    {lede && <p className="mt-5 text-lg leading-relaxed text-[var(--text-dim)]">{lede}</p>}
  </div>
);

/* ------------------------------------------------------------------
   PROBLEM
-------------------------------------------------------------------*/
function Problem() {
  return (
    <Section id="problem">
      <SectionHead
        eyebrow="The real problem"
        title={<>Partnerships aren’t broken. The ecosystem around them is <span className="serif-accent text-[var(--accent)]">under-operated.</span></>}
        lede="More partner activity isn’t the answer. A sharper system is: the right partners, integrations and markets, operated as one."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROBLEMS.map(({ icon: Icon, title, body, span }, i) => (
          <article
            key={title}
            className={`reveal glow-card glass group rounded-2xl p-7 transition-colors duration-300 hover:border-[var(--hair-strong)] ${span || ""}`}
            style={{ "--d": `${(i % 3) * 0.08}s` }}
            {...tiltHandlers(3)}
          >
            <Icon className="h-6 w-6 text-[var(--accent)] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-medium tracking-tight">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-dim)]">{body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------
   ETHOS
-------------------------------------------------------------------*/
function Ethos() {
  return (
    <section className="relative border-y border-[var(--hair)] bg-[var(--ink-2)]/70">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="reveal">
          <Eyebrow>What makes us different</Eyebrow>
        </div>
        <div className="mt-10 divide-y divide-[var(--hair)]">
          {ETHOS.map(([lead, tail], i) => (
            <div key={lead} className="ethos-row reveal flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8" style={{ "--d": `${i * 0.05}s` }}>
              <h3 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl lg:text-5xl">{lead}</h3>
              <p className="text-lg text-[var(--text-dim)] sm:text-right">{tail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   ECOSYSTEM OS, sequential animated flow
-------------------------------------------------------------------*/
function OperatingSystem() {
  const [active, setActive] = useState(-1);
  const played = useRef(false);
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !played.current) {
          played.current = true;
          io.disconnect();
          if (REDUCED) {
            setActive(OS_STEPS.length - 1);
            return;
          }
          let i = 0;
          setActive(0);
          const id = setInterval(() => {
            i += 1;
            if (i >= OS_STEPS.length) clearInterval(id);
            else setActive(i);
          }, 600);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  const current = OS_STEPS[Math.max(active, 0)];

  return (
    <Section id="ecosystem">
      <SectionHead
        eyebrow="The ecosystem operating system"
        title={<>A repeatable operating model, <span className="serif-accent text-[var(--accent)]">not generic consulting.</span></>}
        lede="Seven stages. One connected system, running from scattered network to board-reported revenue your team owns."
      />

      <div ref={hostRef} className="reveal mt-14">
        {/* stage rail */}
        <div className="relative">
          <div
            className="absolute left-0 top-1/2 hidden h-px bg-gradient-to-r from-[var(--accent-deep)] to-[var(--accent)] transition-all duration-700 lg:block"
            style={{ width: `${((Math.max(active, 0) + 1) / OS_STEPS.length) * 100}%`, opacity: 0.4 }}
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-4 gap-2 sm:grid-cols-7 sm:gap-3">
            {OS_STEPS.map(({ n, icon: Icon, title }, i) => {
              const lit = i <= active;
              const isActive = i === active;
              return (
                <button
                  key={n}
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  aria-label={`Stage ${n}: ${title}`}
                  className={`group flex flex-col items-center gap-2 rounded-xl border p-3 transition-all duration-400 sm:p-4 ${
                    isActive
                      ? "border-[var(--accent)]/50 bg-[var(--accent)]/10"
                      : lit
                      ? "border-[var(--hair-strong)] bg-[var(--fill-2)]"
                      : "border-[var(--hair)] bg-transparent opacity-50"
                  } hover:opacity-100`}
                >
                  <Icon className={`h-5 w-5 transition-colors duration-300 ${lit ? "text-[var(--accent)]" : "text-[var(--text-faint)]"}`} aria-hidden="true" />
                  <span className={`text-center text-[11px] font-medium leading-tight tracking-tight sm:text-xs ${lit ? "text-[var(--text)]" : "text-[var(--text-faint)]"}`}>
                    {title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* active stage detail */}
        <div className="glass mt-4 rounded-2xl p-7 sm:p-8" aria-live="polite">
          {active >= 0 ? (
            <div key={current.n} className="fade-in grid gap-6 sm:grid-cols-[auto_1fr_1fr] sm:items-start">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10">
                  <current.icon className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-[11px] text-[var(--text-faint)]">{current.n} / 07</span>
                  <h3 className="text-xl font-semibold tracking-tight">{current.title}</h3>
                </div>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-faint)]">What we do</span>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text-dim)]">{current.does}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">What you get</span>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text)]">{current.gets}</p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--text-faint)]">Scroll to see the system in motion.</p>
          )}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------
   SERVICES, tilt cards + badges + deliverables expander + EMEA map
-------------------------------------------------------------------*/
function ServiceCard({ service, delay }) {
  const [openList, setOpenList] = useState(false);
  const { icon: Icon, name, duration, fit, outcome, micro, featured, badge, map, deliverables, href } = service;

  return (
    <article
      className={`reveal tilt glow-card flex flex-col rounded-2xl border p-7 ${
        featured ? "border-[var(--accent)]/40 bg-gradient-to-b from-[var(--accent)]/[0.09] to-transparent" : "glass hover:border-[var(--hair-strong)]"
      }`}
      style={{ "--d": `${delay}s` }}
      {...tiltHandlers(4)}
    >
      <div className="tilt-inner flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          {map ? (
            <EmeaMap />
          ) : (
            <span className={`grid h-11 w-11 place-items-center rounded-xl border ${featured ? "border-[var(--accent)]/40 bg-[var(--accent)]/10" : "border-[var(--hair)] bg-[var(--fill-2)]"}`}>
              <Icon className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            </span>
          )}
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-faint)]">{duration}</span>
        </div>

        {badge && <div className="mt-4"><Badge>{badge}</Badge></div>}

        <h3 className="mt-4 text-xl font-semibold tracking-tight">{name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-dim)]">{outcome}</p>

        {/* deliverables expander */}
        <div className="mt-4">
          <button
            onClick={() => setOpenList((v) => !v)}
            aria-expanded={openList}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-dim)] transition-colors hover:text-[var(--text)]"
          >
            What’s included
            <ChevronDown className={`h-4 w-4 text-[var(--accent)] transition-transform duration-300 ${openList ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          <div className="grid transition-all duration-400" style={{ gridTemplateRows: openList ? "1fr" : "0fr" }}>
            <div className="overflow-hidden">
              <ul className="mt-3 space-y-2">
                {deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-[13px] text-[var(--text-dim)]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <div className="border-t border-[var(--hair)] pt-4">
            <p className="text-[13px] text-[var(--text-faint)]">
              <span className="font-medium text-[var(--text-dim)]">Best fit:</span> {fit}
            </p>
          </div>
          <a href={href || "#contact"} {...(href ? { target: "_blank", rel: "noopener" } : {})} className="group/link mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--text)]">
            {micro}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function Services() {
  return (
    <Section id="services" alt>
      <SectionHead
        eyebrow="Engagements"
        title={<>Five ways to build <span className="serif-accent text-[var(--accent)]">the ecosystem.</span></>}
        lede="Execution-first, outcome-defined. Start narrow, prove contribution, scale what works."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.name} service={s} delay={(i % 3) * 0.08} />
        ))}

        <article className="reveal flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--hair)] bg-[var(--ink-2)] p-7 sm:p-8 lg:col-span-3 lg:flex-row lg:items-center" style={{ "--d": "0.16s" }}>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Not sure which fits?</h3>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[var(--text-dim)]">
              Start with a free 20-minute call for a candid read on where the leverage is. Or, if it can't wait, book the 90-minute working session and we solve it live.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button as="a" href={BOOKING_LINK} target="_blank" rel="noopener" variant="accent">
              <Calendar className="h-4 w-4" aria-hidden="true" /> Book a 20-minute call
            </Button>
            <Button as="a" href={URGENT_URL} target="_blank" rel="noopener" variant="ghost">
              <Gauge className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> 90-min urgent session
            </Button>
          </div>
        </article>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------
   PERSONAS, interactive selector
-------------------------------------------------------------------*/
function Personas() {
  const [active, setActive] = useState(0);
  const p = PERSONAS[active];

  return (
    <Section id="who-its-for">
      <SectionHead
        eyebrow="Who it is for"
        title="Built for the people accountable for growth."
        lede="50–300 employee B2B SaaS, fintech, AI and enterprise software companies, including teams growing or launching in EMEA."
      />

      <div className="reveal mt-14">
        {/* selector */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select a role">
          {PERSONAS.map(({ icon: Icon, role }, i) => (
            <button
              key={role}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                active === i
                  ? "border-[var(--accent)]/50 bg-[var(--accent)]/10 text-[var(--text)]"
                  : "border-[var(--hair)] text-[var(--text-dim)] hover:border-[var(--hair-strong)] hover:text-[var(--text)]"
              }`}
            >
              <Icon className={`h-4 w-4 ${active === i ? "text-[var(--accent)]" : "text-[var(--text-faint)]"}`} aria-hidden="true" />
              {role}
            </button>
          ))}
        </div>

        {/* active panel */}
        <div key={p.role} className="fade-in glass mt-4 rounded-2xl p-7 sm:p-8" role="tabpanel" aria-label={p.role}>
          <div className="grid gap-6 lg:grid-cols-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-faint)]">Cares about</span>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text-dim)]">{p.cares}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-faint)]">Why they buy</span>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text-dim)]">{p.buys}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-faint)]">Main objection</span>
              <p className="mt-1.5 text-[15px] italic leading-relaxed text-[var(--text-dim)]">{p.objection}</p>
            </div>
          </div>
          <div className="mt-6 border-t border-[var(--hair)] pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">What changes for them</span>
            <p className="mt-1.5 text-lg font-medium tracking-tight text-[var(--text)]">{p.shift}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------
   IMPACT, before/after switcher + metrics
-------------------------------------------------------------------*/
function Impact() {
  return (
    <Section id="proof" alt>
      <SectionHead
        eyebrow="Impact"
        title={<>From anecdotal activity to <span className="serif-accent text-[var(--accent)]">measurable revenue.</span></>}
        lede="The transformation is operational, not cosmetic. See it, then see exactly what we measure."
      />

      <BeforeAfter />

      <div className="reveal mt-4 rounded-2xl border border-[var(--hair)] bg-[var(--ink-2)] p-8" style={{ "--d": "0.1s" }}>
        <h3 className="text-sm font-mono uppercase tracking-[0.18em] text-[var(--text-faint)]">What we measure</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {METRICS.map(({ group, items }) => (
            <div key={group}>
              <h4 className="text-sm font-semibold text-[var(--accent)]">{group}</h4>
              <ul className="mt-3 space-y-2">
                {items.map((it) => (
                  <li key={it} className="text-[13px] leading-snug text-[var(--text-dim)]">{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="reveal mt-6 text-xs text-[var(--text-faint)]">
        Outcomes depend on product-market fit, market and execution; we do not guarantee revenue.
      </p>
    </Section>
  );
}

/* ------------------------------------------------------------------
   HOW WE WORK, visual timeline
-------------------------------------------------------------------*/
function HowWeWork() {
  return (
    <Section id="how-we-work">
      <SectionHead
        eyebrow="How we work"
        title="Start narrow. Prove contribution. Hand over a system."
        lede="From first audit to a system your team owns, with an optional clean handover to a permanent hire."
      />

      <div className="reveal relative mt-16">
        {/* horizontal draw line (desktop) */}
        <div className="timeline-line absolute left-0 top-[13px] hidden h-px w-full lg:block" aria-hidden="true" />
        {/* vertical draw line (mobile) */}
        <div className="timeline-line-v absolute left-[13px] top-0 h-full w-px lg:hidden" aria-hidden="true" />

        <ol className="grid gap-10 lg:grid-cols-5 lg:gap-4">
          {TIMELINE.map(({ when, title, body }, i) => (
            <li key={title} className="reveal relative pl-10 lg:pl-0 lg:pt-10" style={{ "--d": `${i * 0.12}s` }}>
              {/* node */}
              <span className="absolute left-0 top-0 grid h-7 w-7 place-items-center rounded-full border border-[var(--accent)]/50 bg-[var(--ink)] font-mono text-[10px] text-[var(--accent)] lg:left-0 lg:top-0">
                {i + 1}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">{when}</span>
              <h3 className="mt-2 text-base font-medium leading-snug tracking-tight">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-dim)]">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------
   ABOUT THE TEAM
-------------------------------------------------------------------*/
function Team() {
  return (
    <section className="border-y border-[var(--hair)] bg-[var(--ink-2)]/70">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="reveal">
            <Eyebrow>About the team</Eyebrow>
            <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Fractional experts. <span className="serif-accent text-[var(--accent)]">Operator-led.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[var(--text-dim)]">
              Senior partnership, alliances, integration and GTM operators, across B2B SaaS,
              fintech, ERP/ISV ecosystems and EMEA market entry.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-faint)]">
              We embed with your Sales, Product and executive teams, build in the open, and leave
              you a motion you own.
            </p>
          </div>

          <div className="reveal" style={{ "--d": "0.1s" }}>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-faint)]">What we cover</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {COVERAGE.map((d) => (
                <div key={d} className="glass glow-card rounded-xl p-4 text-sm text-[var(--text-dim)] transition-colors hover:border-[var(--hair-strong)] hover:text-[var(--text)]">
                  {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   FAQ
-------------------------------------------------------------------*/
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Straight <span className="serif-accent text-[var(--accent)]">answers.</span>
          </h2>
          <p className="mt-5 text-[var(--text-dim)]">
            Still curious? Email{" "}
            <a href={mailto(EMAIL, `Question about ${BRAND}`)} className="text-[var(--accent)] underline-offset-4 hover:underline">
              {EMAIL}
            </a>
            .
          </p>
        </div>

        <div className="reveal divide-y divide-[var(--hair)] border-y border-[var(--hair)]">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="text-[16px] font-medium tracking-tight">{item.q}</span>
                    <Plus className={`h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <div className="grid transition-all duration-300" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-[15px] leading-relaxed text-[var(--text-dim)]">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------
   CONTACT, mailto v1 (form → xavier@), backend-ready
-------------------------------------------------------------------*/
function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", problem: "", method: "Email" });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (FORMSPREE_ENDPOINT) {
        try {
          setStatus("sending");
          const res = await fetch(FORMSPREE_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ ...form, source: "contact-form" }),
          });
          setStatus(res.ok ? "sent" : "error");
        } catch {
          setStatus("error");
        }
        return;
      }
      /* Fallback (no endpoint configured yet): mailto → FORM_EMAIL */
      const subject = `Ecosystem inquiry, ${form.company || form.name || "new lead"}`;
      const body = [
        `Name: ${form.name}`,
        `Company: ${form.company}`,
        `Work email: ${form.email}`,
        `Preferred contact method: ${form.method}`,
        ``,
        `What they are trying to solve:`,
        form.problem,
      ].join("\n");
      window.location.href = mailto(FORM_EMAIL, subject, body);
    },
    [form]
  );

  const field =
    "w-full rounded-xl border border-[var(--hair)] bg-[var(--fill-1)] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors focus:border-[var(--accent)]/60 focus:bg-[var(--fill-2)] focus:outline-none";

  return (
    <Section id="contact" alt>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Let’s find where the <span className="serif-accent text-[var(--accent)]">leverage</span> really is.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--text-dim)]">
            Tell us what you’re solving. You’ll get a candid read on where your ecosystem can, and
            can’t, move the numbers.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <div className="flex flex-wrap gap-3">
              <Button as="a" href={BOOKING_LINK} target="_blank" rel="noopener" variant="accent">
                <Calendar className="h-4 w-4" aria-hidden="true" /> Book a 20-minute call
              </Button>
              <Button as="a" href={URGENT_URL} target="_blank" rel="noopener" variant="ghost">
                <Gauge className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> 90-min urgent session
              </Button>
            </div>
            <a href={mailto(FORM_EMAIL, "Hello from your website")} className="inline-flex w-fit items-center gap-2 text-sm text-[var(--text-dim)] transition-colors hover:text-[var(--text)]">
              <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Or email us directly, {EMAIL}
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="reveal glass rounded-2xl p-7 sm:p-8" aria-label="Contact form" style={{ "--d": "0.1s" }}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <label htmlFor="name" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">Name</label>
              <input id="name" name="name" required value={form.name} onChange={update("name")} className={field} placeholder="Your name" autoComplete="name" />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="company" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">Company</label>
              <input id="company" name="company" value={form.company} onChange={update("company")} className={field} placeholder="Company name" autoComplete="organization" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="email" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">Work email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={update("email")} className={field} placeholder="you@company.com" autoComplete="email" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="problem" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">What are you trying to solve?</label>
              <textarea id="problem" name="problem" required value={form.problem} onChange={update("problem")} rows={4} className={`${field} resize-none`} placeholder="Dormant partners, no attribution, EMEA entry, integrations without revenue…" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="method" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">Preferred contact method</label>
              <select id="method" name="method" value={form.method} onChange={update("method")} className={field}>
                <option>Email</option>
                <option>20-minute call</option>
                <option>LinkedIn</option>
              </select>
            </div>
          </div>

          {status === "sent" ? (
            <div className="fade-in mt-6 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-4 text-center">
              <p className="text-sm font-medium text-[var(--text)]">Message sent.</p>
              <p className="mt-1 text-[13px] text-[var(--text-dim)]">We reply within one business day.</p>
            </div>
          ) : (
            <>
              <Button as="button" type="submit" variant="accent" className="mt-6 w-full" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
                {status !== "sending" && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
              </Button>
              {status === "error" && (
                <p className="mt-3 text-center text-xs text-red-400">
                  Something went wrong, email us directly at {FORM_EMAIL}.
                </p>
              )}
              <p className="mt-3 text-center text-xs text-[var(--text-faint)]">
                {FORMSPREE_ENDPOINT ? "We reply within one business day." : "Opens your email client. We reply within one business day."}
              </p>
            </>
          )}
        </form>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------
   FINAL CTA
-------------------------------------------------------------------*/
function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-[var(--hair)]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[460px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/[0.07] blur-[160px]" aria-hidden="true" />
      <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-5 py-28 text-center sm:px-8">
        <div className="reveal">
          <Eyebrow>Ready when you are</Eyebrow>
          <h2 className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            Turn your ecosystem into{" "}
            <span className="serif-accent bg-gradient-to-br from-[var(--accent)] via-[var(--accent-mid)] to-[var(--accent-deep)] bg-clip-text text-transparent">
              a connected revenue engine.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-[var(--text-dim)]">
            If partnerships, integrations or market entry are on your agenda, let’s find the leverage.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button as="a" href={BOOKING_LINK} target="_blank" rel="noopener" variant="accent">
              <Calendar className="h-4 w-4" aria-hidden="true" /> Book a 20-minute call
            </Button>
            <Button as="a" href={mailto(FORM_EMAIL, "Hello from your website")} variant="ghost">
              <Mail className="h-4 w-4" aria-hidden="true" /> Email us directly
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   FOOTER
-------------------------------------------------------------------*/
function Footer() {
  return (
    <footer className="border-t border-[var(--hair)] bg-[var(--ink-2)]/70">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <span className="text-sm font-semibold tracking-tight">Fractional Ecosystem Leaders</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-dim)]">
              Fractional experts building partner, integration and market-entry ecosystems for B2B
              SaaS, fintech and AI companies.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-[var(--text-dim)]">
              <Globe className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> Service area: Global
            </p>
          </div>

          <nav aria-label="Footer" className="text-sm">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-faint)]">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[var(--text-dim)] transition-colors hover:text-[var(--text)]">{l.label}</a>
                </li>
              ))}
              <li>
                <a href="/whitepaper.html" className="text-[var(--accent)] transition-colors hover:text-[var(--text)]">White paper</a>
              </li>
            </ul>
          </nav>

          <div className="text-sm">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-faint)]">Contact</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={mailto(FORM_EMAIL, "Hello from your website")} className="inline-flex items-center gap-2 text-[var(--text-dim)] transition-colors hover:text-[var(--text)]">
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> {EMAIL}
                </a>
              </li>
              <li>
                <a href={BOOKING_LINK} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-[var(--text-dim)] transition-colors hover:text-[var(--text)]">
                  <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> Book a 20-minute call
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--hair)] pt-6 text-xs text-[var(--text-faint)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Fractional Ecosystem Leaders. All rights reserved.</p>
          <p>Operator-led · Execution-first · EMEA-ready</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------
   APP
-------------------------------------------------------------------*/
export default function App() {
  useReveal();
  return (
    <div className="relative min-h-screen">
      <a href="#problem" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--contrast)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--contrast-text)]">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Ethos />
        <OperatingSystem />
        <Services />
        <Personas />
        <Impact />
        <HowWeWork />
        <Team />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <PartnershipChatbot />
    </div>
  );
}
