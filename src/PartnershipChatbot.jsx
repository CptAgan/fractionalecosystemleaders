import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, RotateCcw, Send, Calendar } from "lucide-react";
import { FORMSPREE_ENDPOINT, CAL_URL, LogoMark } from "./shared.jsx";

/* ==================================================================
   PartnershipChatbot, the Fractional Ecosystem Leaders diagnostic
   assistant. Scripted flow, no AI backend. Leads POST to
   FORMSPREE_ENDPOINT when set (see shared.jsx); otherwise they are
   console.log'd with a TODO for HubSpot / Airtable / Supabase.
===================================================================*/

const OPENING =
  "Hi, I'm the Fractional Ecosystem Leaders assistant. I can help you work out whether your company needs partner ecosystem strategy, channel development, integration partner strategy, or market-entry support. Want to run a quick diagnostic?";

const ABOUT =
  "Fractional Ecosystem Leaders helps B2B SaaS, Fintech, AI, and technology companies build partner ecosystems that create measurable pipeline and revenue. We support partner strategy, reseller and channel development, tech integrations, ISV ecosystems, market expansion, and fractional partnerships leadership.";

const COMPANY_TYPES = ["SaaS company", "Fintech company", "AI company", "B2B software company", "Consulting or services company", "Other"];

const CHALLENGES = [
  { label: "We have partners but no real pipeline", key: "pipeline" },
  { label: "We need to recruit better partners", key: "recruit" },
  { label: "We need a reseller or channel strategy", key: "channel" },
  { label: "We need technology or API integration partners", key: "tech" },
  { label: "We need a partner program structure", key: "program" },
  { label: "We need to launch or expand in a new market", key: "market" },
  { label: "We need temporary or fractional partnerships leadership", key: "fractional" },
  { label: "We are not sure yet", key: "unsure" },
];

const STAGES = [
  "No partner program yet",
  "Early partner experiments",
  "Some active partners but no structure",
  "Existing partner program needs growth",
  "Mature ecosystem but needs optimization",
];

const PRIORITIES = [
  "Generate partner-sourced pipeline",
  "Enter a new market",
  "Build a repeatable partner program",
  "Improve internal sales and partner alignment",
  "Build integrations and ecosystem positioning",
  "Replace or support a missing partnerships leader",
];

const RECOMMENDATIONS = {
  pipeline: "Based on your answers, you may not need more partners yet. You may need a sharper partner operating system: better segmentation, partner activation, sales alignment, enablement, and clear partner-sourced revenue plays.",
  recruit: "Based on your answers, the gap may be partner quality, not quantity. We can help sharpen your ideal partner profile, build a recruitment engine, and qualify for commercial fit before you invest in onboarding.",
  channel: "Based on your answers, your company may benefit from a structured reseller or channel motion: partner tiers, commercial model, onboarding, enablement, and joint pipeline generation.",
  tech: "Based on your answers, your opportunity may sit in technology partnerships and integrations: strategic integration partners, marketplace opportunities, API-led GTM plays, and co-marketing angles.",
  program: "Based on your answers, the missing piece may be program structure: tiers, attribution, enablement, cadence, and the management routines that hold a partner program together.",
  market: "Based on your answers, your priority seems to be partner-led market entry. We can help define your ideal partner profile, target countries or regions, recruitment strategy, enablement model, and first co-selling motions.",
  fractional: "Based on your answers, fractional partnerships leadership could be the right fit. We can step in to design the strategy, build the operating rhythm, align sales and leadership, and execute without a full-time senior hire.",
  unsure: "Based on your answers, the first step should be a partnership diagnostic. This clarifies your GTM model, partner maturity, ICP, market opportunity, and the best partnership motion to prioritize.",
};
const REC_ORDER = ["market", "pipeline", "channel", "tech", "fractional", "program", "recruit", "unsure"];

const FALLBACK =
  "I may not be the best assistant for that. I can help with partner ecosystem strategy, channel development, tech partnerships, API integrations, market entry, and fractional partnerships leadership.";

function keywordAnswer(text) {
  const q = text.toLowerCase();
  if (/(price|pricing|cost|fee|rate|budget)/.test(q))
    return "Pricing depends on scope, maturity, region, and the level of execution required. The team can review your situation and suggest the right model. The 90-minute Urgent Working Session is fixed at €500.";
  if (/partnerengine/.test(q))
    return "Fractional Ecosystem Leaders is the current brand. PartnerEngine was an earlier name for the same idea: helping technology companies build stronger partner ecosystems.";
  if (/(who is this for|who.*for\?|target|audience)/.test(q))
    return "Mainly B2B SaaS, Fintech, AI, and software companies that want to build, fix, or scale partnerships as a revenue channel.";
  if (/(seo|ats|llm visibility)/.test(q))
    return "The main focus is partner ecosystem growth, but the website and positioning can support SEO, LLM visibility, and clear ICP messaging where relevant.";
  if (/(book|call|meeting|talk|schedule)/.test(q))
    return "You can book a 20-minute intro call with the team via the booking button below, or run the diagnostic first and I'll point you to the best starting point.";
  return FALLBACK;
}

let MSG_ID = 0;
const msg = (from, text) => ({ id: ++MSG_ID, from, text });

const BookButton = ({ label = "Book a 20-minute call" }) => (
  <a
    href={CAL_URL}
    target="_blank"
    rel="noopener"
    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-[12.5px] font-semibold text-[var(--on-accent)] transition-all hover:brightness-105"
  >
    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
    {label}
  </a>
);

export default function PartnershipChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([msg("bot", OPENING)]);
  const [step, setStep] = useState("intro"); // intro | company | challenge | stage | priority | rec | leadForm | done
  const [answers, setAnswers] = useState({});
  const [selChallenges, setSelChallenges] = useState([]);
  const [selPriorities, setSelPriorities] = useState([]);
  const [lead, setLead] = useState({ name: "", email: "", company: "", website: "", message: "" });
  const [sending, setSending] = useState(false);
  const [freeText, setFreeText] = useState("");
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, step, open]);

  const say = (from, text) => setMessages((m) => [...m, msg(from, text)]);

  const restart = () => {
    setMessages([msg("bot", OPENING)]);
    setAnswers({});
    setSelChallenges([]);
    setSelPriorities([]);
    setLead({ name: "", email: "", company: "", website: "", message: "" });
    setStep("intro");
  };

  /* ---------- flow ---------- */
  const pickIntro = (choice) => {
    say("user", choice);
    if (choice === "Tell me what Fractional Ecosystem Leaders does") {
      say("bot", ABOUT);
      say("bot", "What best describes your company?");
      setStep("company");
    } else if (choice === "I already know what I need") {
      say("bot", "Great. What are your main partnership challenges right now? Pick all that apply.");
      setStep("challenge");
    } else {
      say("bot", "What best describes your company?");
      setStep("company");
    }
  };

  const pickCompany = (choice) => {
    say("user", choice);
    setAnswers((a) => ({ ...a, company: choice }));
    say("bot", "What are your main partnership challenges right now? Pick all that apply.");
    setStep("challenge");
  };

  const confirmChallenges = () => {
    if (!selChallenges.length) return;
    say("user", selChallenges.map((c) => c.label).join(" + "));
    setAnswers((a) => ({ ...a, challenges: selChallenges }));
    say("bot", "What stage are you at?");
    setStep("stage");
  };

  const pickStage = (choice) => {
    say("user", choice);
    setAnswers((a) => ({ ...a, stage: choice }));
    say("bot", "What are your priorities for the next 3 to 6 months? Pick all that apply.");
    setStep("priority");
  };

  const confirmPriorities = () => {
    if (!selPriorities.length) return;
    say("user", selPriorities.join(" + "));
    setAnswers((a) => ({ ...a, priorities: selPriorities }));
    const keys = selChallenges.map((c) => c.key);
    const primary = REC_ORDER.find((k) => keys.includes(k)) || "unsure";
    say("bot", RECOMMENDATIONS[primary]);
    const others = selChallenges.filter((c) => c.key !== primary && c.key !== "unsure");
    if (others.length) {
      say("bot", `You also flagged: ${others.map((o) => o.label.replace("We need ", "").replace("We have ", "")).join("; ")}. These usually get scoped together in a diagnostic.`);
    }
    say("bot", "From here you can book a 20-minute call with the team, or leave your details so they can review your situation first.");
    setStep("rec");
  };

  const pickLeadOffer = (yes) => {
    say("user", yes ? "I'll leave my details" : "Not now");
    if (yes) setStep("leadForm");
    else {
      say("bot", "No problem. You can book a call anytime with the button below, restart the diagnostic, or use the contact form on this page.");
      setStep("done");
    }
  };

  const submitLead = async (e) => {
    e.preventDefault();
    const payload = {
      formType: "chatbot-diagnostic",
      ...lead,
      companyType: answers.company || null,
      challenges: (answers.challenges || []).map((c) => c.label).join("; "),
      stage: answers.stage || null,
      priorities: (answers.priorities || []).join("; "),
      submittedAt: new Date().toISOString(),
    };
    if (FORMSPREE_ENDPOINT) {
      try {
        setSending(true);
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        setSending(false);
        if (!res.ok) throw new Error("bad status");
      } catch {
        setSending(false);
        say("bot", "Something went wrong sending that. Please try again, or use the contact form on this page.");
        return;
      }
    } else {
      /* TODO: set FORMSPREE_ENDPOINT in src/shared.jsx, or POST to
         HubSpot / Airtable / Supabase / your own API here. */
      console.log("[FractionalEcosystemLeaders chatbot lead]", payload);
    }
    say("user", `${lead.name} · ${lead.company}`);
    say("bot", "Thanks. Your details have been saved. A member of the team will review this and get back to you. If you'd rather talk sooner, book a slot directly below.");
    setStep("done");
  };

  const sendFree = (e) => {
    e.preventDefault();
    const text = freeText.trim();
    if (!text) return;
    say("user", text);
    say("bot", keywordAnswer(text));
    setFreeText("");
  };

  /* ---------- per-step UI ---------- */
  const singleOptions =
    step === "intro"
      ? ["Yes, run the diagnostic", "Tell me what Fractional Ecosystem Leaders does", "I already know what I need"].map((label) => ({ label, on: () => pickIntro(label) }))
      : step === "company"
      ? COMPANY_TYPES.map((label) => ({ label, on: () => pickCompany(label) }))
      : step === "stage"
      ? STAGES.map((label) => ({ label, on: () => pickStage(label) }))
      : step === "rec"
      ? [
          { label: "I'll leave my details", on: () => pickLeadOffer(true) },
          { label: "Not now", on: () => pickLeadOffer(false) },
        ]
      : [];

  const multi =
    step === "challenge"
      ? { items: CHALLENGES.map((c) => ({ key: c.key, label: c.label, obj: c })), sel: selChallenges.map((c) => c.key), toggle: (it) => setSelChallenges((s) => (s.find((x) => x.key === it.key) ? s.filter((x) => x.key !== it.key) : [...s, it.obj])), confirm: confirmChallenges }
      : step === "priority"
      ? { items: PRIORITIES.map((p) => ({ key: p, label: p, obj: p })), sel: selPriorities, toggle: (it) => setSelPriorities((s) => (s.includes(it.key) ? s.filter((x) => x !== it.key) : [...s, it.obj])), confirm: confirmPriorities }
      : null;

  const showBook = step === "rec" || step === "done";

  const field =
    "w-full rounded-lg border border-[var(--hair)] bg-[var(--fill-2)] px-3 py-2 text-[13px] text-[var(--text)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)]/60 focus:outline-none";

  return createPortal(
    <>
      {/* launcher: speech bubble with tail */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close the assistant" : "Open the assistant"}
        style={{ position: "fixed", bottom: "1.4rem", right: "1.4rem", zIndex: 9999 }}
        className="chat-launcher chat-tail relative rounded-2xl bg-[var(--accent)] px-6 py-4 text-[var(--on-accent)] shadow-[0_12px_40px_-8px_var(--accent-shadow)] transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <span className="text-base font-bold tracking-tight">Hey!?</span>}
      </button>

      {/* panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Fractional Ecosystem Leaders assistant"
          style={{ position: "fixed", bottom: "6.5rem", right: "1.4rem", zIndex: 9999 }}
          className="chat-panel glass flex w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
        >
          {/* header */}
          <div className="flex items-center justify-between border-b border-[var(--hair)] bg-[var(--veil)] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <div>
                <p className="text-sm font-semibold tracking-tight">Fractional Ecosystem Leaders</p>
                <p className="text-[11px] text-[var(--text-faint)]">Diagnostic assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={restart} aria-label="Restart diagnostic" className="grid h-8 w-8 place-items-center rounded-md text-[var(--text-dim)] transition-colors hover:bg-[var(--fill-hover)] hover:text-[var(--text)]">
                <RotateCcw className="h-4 w-4" />
              </button>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="grid h-8 w-8 place-items-center rounded-md text-[var(--text-dim)] transition-colors hover:bg-[var(--fill-hover)] hover:text-[var(--text)]">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* transcript */}
          <div ref={bodyRef} className="flex max-h-[44vh] min-h-[200px] flex-col gap-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.from === "bot"
                    ? "self-start rounded-bl-md border border-[var(--hair)] bg-[var(--bubble)] text-[var(--text-dim)]"
                    : "self-end rounded-br-md bg-[var(--accent)]/90 text-[var(--on-accent)]"
                }`}
              >
                {m.text}
              </div>
            ))}

            {step === "leadForm" && (
              <form onSubmit={submitLead} className="fade-in mt-1 flex flex-col gap-2.5 rounded-xl border border-[var(--hair)] bg-[var(--fill-2)] p-3.5">
                <input required value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} className={field} placeholder="Name" autoComplete="name" aria-label="Name" />
                <input required type="email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} className={field} placeholder="Work email" autoComplete="email" aria-label="Work email" />
                <input required value={lead.company} onChange={(e) => setLead({ ...lead, company: e.target.value })} className={field} placeholder="Company" autoComplete="organization" aria-label="Company" />
                <input value={lead.website} onChange={(e) => setLead({ ...lead, website: e.target.value })} className={field} placeholder="Website (optional)" inputMode="url" aria-label="Website" />
                <textarea value={lead.message} onChange={(e) => setLead({ ...lead, message: e.target.value })} className={`${field} resize-none`} rows={2} placeholder="Anything else? (optional)" aria-label="Optional message" />
                <button type="submit" disabled={sending} className="mt-1 rounded-lg bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-[var(--on-accent)] transition-all hover:brightness-105 disabled:opacity-60">
                  {sending ? "Sending…" : "Send to the team"}
                </button>
              </form>
            )}
          </div>

          {/* booking CTA (recommendation + done) */}
          {showBook && (
            <div className="flex justify-center border-t border-[var(--hair)] p-3">
              <BookButton />
            </div>
          )}

          {/* single-select options */}
          {singleOptions.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-[var(--hair)] p-3.5">
              {singleOptions.map((o) => (
                <button key={o.label} onClick={o.on} className="rounded-full border border-[var(--hair-strong)] px-3.5 py-2 text-left text-[12.5px] font-medium text-[var(--text-dim)] transition-all hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/10 hover:text-[var(--text)]">
                  {o.label}
                </button>
              ))}
            </div>
          )}

          {/* multi-select options */}
          {multi && (
            <div className="border-t border-[var(--hair)] p-3.5">
              <div className="flex flex-wrap gap-2">
                {multi.items.map((it) => {
                  const on = multi.sel.includes(it.key);
                  return (
                    <button
                      key={it.key}
                      onClick={() => multi.toggle(it)}
                      aria-pressed={on}
                      className={`rounded-full border px-3.5 py-2 text-left text-[12.5px] font-medium transition-all ${
                        on
                          ? "border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--text)]"
                          : "border-[var(--hair-strong)] text-[var(--text-dim)] hover:border-[var(--accent)]/40 hover:text-[var(--text)]"
                      }`}
                    >
                      {on ? "✓ " : ""}{it.label}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={multi.confirm}
                disabled={!multi.sel.length}
                className="mt-3 w-full rounded-lg bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-[var(--on-accent)] transition-all hover:brightness-105 disabled:opacity-40"
              >
                Continue{multi.sel.length ? ` (${multi.sel.length} selected)` : ""}
              </button>
            </div>
          )}

          {/* free-text fallback */}
          <form onSubmit={sendFree} className="flex items-center gap-2 border-t border-[var(--hair)] bg-[var(--veil)] p-3">
            <input value={freeText} onChange={(e) => setFreeText(e.target.value)} className={`${field} flex-1`} placeholder="Or ask a quick question…" aria-label="Ask a quick question" />
            <button type="submit" aria-label="Send question" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--accent)]/15 text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/25">
              <Send className="h-4 w-4" />
            </button>
          </form>

          <p className="border-t border-[var(--hair)] bg-[var(--veil)] px-4 py-2 text-center text-[10.5px] text-[var(--text-faint)]">
            AI assistant. For strategic advice, the team will review your situation.
          </p>
        </div>
      )}
    </>,
    document.body
  );
}
