/* Shared config + brand mark, used by the main page, the chatbot and the white-paper page. */

export const BRAND = "Fractional Ecosystem Leaders";
export const EMAIL = "xavier@ecosystemleaders.io";
export const FORM_EMAIL = "xavier@ecosystemleaders.io";

/* Booking links (Cal.com). NOTE: create the 90min event type in Cal.com,
   or update URGENT_URL to its real slug. */
export const CAL_URL = "https://cal.com/xavier-fractionalecoystemleaders/20min";
export const URGENT_URL = "https://cal.com/xavier-fractionalecoystemleaders/90min";

/* Form backend. Create a free form at https://formspree.io and paste the
   endpoint here, e.g. "https://formspree.io/f/XXXXXXXX". While empty, the
   contact form falls back to mailto and the chatbot logs to console. */
export const FORMSPREE_ENDPOINT = "";

export const mailto = (to, subject, body) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;

/* Work-email check for gated content (white paper). */
const FREE_DOMAINS = ["gmail.", "googlemail.", "outlook.", "hotmail.", "live.", "msn.", "yahoo.", "icloud.", "me.com", "mac.com", "aol.", "proton.", "protonmail.", "gmx.", "mail.com", "yandex.", "zoho.", "tutanota."];
export const isWorkEmail = (email) => {
  const at = email.indexOf("@");
  if (at < 1) return false;
  const domain = email.slice(at + 1).toLowerCase();
  return !FREE_DOMAINS.some((d) => domain.startsWith(d) || domain === d.replace(/\.$/, ".com"));
};

/* Brand mark: rounded square, two dots on top, accent dot below, connected.
   Colors are theme tokens so the mark adapts to light/dark. */
export const LogoMark = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 38 38" className={className} role="img" aria-label="Fractional Ecosystem Leaders logo">
    <rect x="1.5" y="1.5" width="35" height="35" rx="9" fill="none" stroke="var(--accent, #a9803d)" strokeOpacity="0.6" strokeWidth="2" />
    <line x1="12" y1="13" x2="19" y2="24" stroke="var(--accent, #a9803d)" strokeOpacity="0.6" strokeWidth="1.5" />
    <line x1="26" y1="13" x2="19" y2="24" stroke="var(--accent, #a9803d)" strokeOpacity="0.6" strokeWidth="1.5" />
    <circle cx="12" cy="13" r="3.2" fill="var(--text, #23211d)" />
    <circle cx="26" cy="13" r="3.2" fill="var(--text, #23211d)" />
    <circle cx="19" cy="24" r="3.8" fill="var(--accent, #a9803d)" />
  </svg>
);

/* ---------------- Theme system ----------------
   Light is the default. Preference persists in localStorage("theme").
   index.html sets data-theme before paint to avoid a flash. */
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export const getTheme = () =>
  (typeof document !== "undefined" && document.documentElement.dataset.theme) || "light";

export function useTheme() {
  const [theme, setTheme] = useState(getTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

export const ThemeToggle = ({ className = "" }) => {
  const [theme, toggle] = useTheme();
  const dark = theme === "dark";
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`grid h-9 w-9 place-items-center rounded-full border border-[var(--hair)] text-[var(--text-dim)] transition-colors hover:border-[var(--hair-strong)] hover:text-[var(--text)] ${className}`}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
};
