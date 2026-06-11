import { useState, useCallback } from "react";
import { ArrowRight, Check, Download, FileText, ArrowLeft } from "lucide-react";
import { BRAND, EMAIL, FORMSPREE_ENDPOINT, isWorkEmail, mailto, LogoMark, ThemeToggle } from "./shared.jsx";

/* ==================================================================
   White paper landing page (served at /whitepaper.html).
   - Summary of the paper + gated download form (work email only).
   - Lead source is differentiated: formType "whitepaper-download"
     and the form title differs from the main contact form.
   - TODO: drop the actual PDF at public/whitepaper.pdf
===================================================================*/

const PDF_PATH = "/whitepaper.pdf"; // TODO: add your PDF to /public with this name

const TAKEAWAYS = [
  "Why most partner programs stall: activity without an operating system",
  "The seven-stage ecosystem operating model, from audit to executive cadence",
  "How to connect integrations, ISVs and marketplaces to measurable pipeline",
  "Partner-sourced vs partner-influenced revenue: attribution that boards trust",
  "Market entry through ecosystems: countries, partners and first proof points",
  "When to hire a full-time partnerships leader, and what to install first",
];

export default function WhitePaper() {
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "" });
  const [status, setStatus] = useState("idle"); // idle | error-email | sending | done | error
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!isWorkEmail(form.email)) {
        setStatus("error-email");
        return;
      }
      const payload = { formType: "whitepaper-download", ...form, submittedAt: new Date().toISOString() };
      if (FORMSPREE_ENDPOINT) {
        try {
          setStatus("sending");
          const res = await fetch(FORMSPREE_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error("bad status");
          setStatus("done");
        } catch {
          setStatus("error");
        }
      } else {
        /* Fallback while no backend: log + open mail draft, then unlock. */
        console.log("[FractionalEcosystemLeaders whitepaper lead]", payload);
        window.location.href = mailto(
          EMAIL,
          "White paper download",
          `Name: ${form.name}\nWork email: ${form.email}\nCompany: ${form.company}\nRole: ${form.role}`
        );
        setStatus("done");
      }
    },
    [form]
  );

  const field =
    "w-full rounded-xl border border-[var(--hair)] bg-[var(--fill-1)] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors focus:border-[var(--accent)]/60 focus:bg-[var(--fill-2)] focus:outline-none";

  return (
    <div className="relative min-h-screen">
      {/* minimal header */}
      <header className="border-b border-[var(--hair)]">
        <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-2.5" aria-label={`${BRAND}, home`}>
            <LogoMark className="h-8 w-8" />
            <span className="text-sm font-semibold tracking-tight">
              Fractional Ecosystem <span className="text-[var(--text-dim)]">Leaders</span>
            </span>
          </a>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a href="/" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-dim)] transition-colors hover:text-[var(--text)]">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to site
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* summary */}
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" /> White paper
            </span>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              The Ecosystem Operating System:{" "}
              <span className="serif-accent bg-gradient-to-br from-[var(--accent)] via-[var(--accent-mid)] to-[var(--accent-deep)] bg-clip-text text-transparent">
                from partner activity to a connected revenue engine.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-dim)]">
              A practical playbook for B2B SaaS, fintech and AI leaders. How to turn partnerships,
              integrations and market entry into one operated system, with the attribution,
              cadence and plays that make partner revenue forecastable.
            </p>

            <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-faint)]">
              What's inside
            </h2>
            <ul className="mt-5 space-y-3.5">
              {TAKEAWAYS.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--accent)]/15">
                    <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                  </span>
                  <span className="text-[15px] leading-relaxed text-[var(--text-dim)]">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* gated form */}
          <div>
            <div className="glass sticky top-10 rounded-2xl p-7 sm:p-8">
              {status === "done" ? (
                <div className="fade-in text-center">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--accent)]/15">
                    <Check className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-xl font-semibold tracking-tight">You're in.</h2>
                  <p className="mt-2 text-[15px] text-[var(--text-dim)]">Your copy is ready to download.</p>
                  <a
                    href={PDF_PATH}
                    download
                    className="shine mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--on-accent)] transition-all hover:brightness-105"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" /> Download the white paper
                  </a>
                </div>
              ) : (
                <>
                  {/* Different title from the main contact form, for lead-source separation */}
                  <h2 className="text-xl font-semibold tracking-tight">Get the white paper</h2>
                  <p className="mt-2 text-[14px] text-[var(--text-dim)]">
                    Free download. Work email only.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-6 grid gap-4" aria-label="White paper download form">
                    <div>
                      <label htmlFor="wp-name" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">Name</label>
                      <input id="wp-name" required value={form.name} onChange={update("name")} className={field} placeholder="Your name" autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="wp-email" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">Work email</label>
                      <input id="wp-email" required type="email" value={form.email} onChange={update("email")} className={field} placeholder="you@company.com" autoComplete="email" />
                      {status === "error-email" && (
                        <p className="mt-1.5 text-[12.5px] text-[#f87171]">Please use your work email; personal addresses aren't accepted.</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="wp-company" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">Company</label>
                      <input id="wp-company" required value={form.company} onChange={update("company")} className={field} placeholder="Company name" autoComplete="organization" />
                    </div>
                    <div>
                      <label htmlFor="wp-role" className="mb-1.5 block text-[13px] text-[var(--text-dim)]">Role</label>
                      <input id="wp-role" value={form.role} onChange={update("role")} className={field} placeholder="e.g. CRO, Head of Partnerships" autoComplete="organization-title" />
                    </div>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="shine magnetic group mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--on-accent)] transition-all hover:brightness-105 disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending…" : "Send me the white paper"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                    {status === "error" && (
                      <p className="text-center text-[12.5px] text-[#f87171]">Something went wrong. Please try again, or email {EMAIL}.</p>
                    )}
                    <p className="text-center text-xs text-[var(--text-faint)]">No spam. One useful document.</p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--hair)]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-8 text-xs text-[var(--text-faint)] sm:flex-row sm:items-center sm:px-8">
          <p>© {new Date().getFullYear()} Fractional Ecosystem Leaders. All rights reserved.</p>
          <a href="/" className="text-[var(--text-dim)] hover:text-[var(--text)]">ecosystemleaders.io</a>
        </div>
      </footer>
    </div>
  );
}
