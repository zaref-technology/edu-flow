import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { AiShowcase } from "./_components/ai-showcase";
import { PricingSection } from "./_components/pricing-section";
import { ICONS, Icon, cx } from "@/components/ui";
import { SITE, SITE_URL } from "@/lib/site";

const TRIAL_DAYS = 7;

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  keywords: [
    "Zaref Campus",
    "Zia AI assistant",
    "school management software",
    "school ERP India",
    "fee management software",
    "student attendance app",
    "report card software",
    "tuition centre software",
    "coaching institute management",
    "school WhatsApp messages",
    "AI for schools",
  ],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: SITE.name, title: SITE.title, description: SITE.description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
};

// Quiet chrome: one dark button, one outlined one, the blue ink kept for the stamp and the selection
const CTA =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-background transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-foreground/85 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const CTA_GHOST =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-foreground/15 px-6 text-[15px] font-medium text-foreground transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-foreground/[0.05] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const H2 = "font-display text-[32px] leading-[1.1] tracking-[-0.01em] text-balance sm:text-[44px] sm:leading-[1.08] sm:tracking-[-0.015em]";
const ARROW = "M5 12h14M13 6l6 6-6 6";
const CHECK = "M5 12.5l4.5 4.5L19 7.5";
const WHATSAPP = "M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-3.9-1L4 20z";

// ---------------------------------------------------------------------------
// Content (every feature listed here exists in the product)
// ---------------------------------------------------------------------------

/** Smaller features, listed together in one tile of the features grid. */
const ALSO_INCLUDED = [
  { title: "Students & Excel import", body: "Profiles, guardians and classes; bring your list (and fees already paid) from Excel.", icon: ICONS.users },
  { title: "Homework & syllabus", body: "Post homework to a class and send it to parents; track syllabus per subject.", icon: "M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5v14zM8 7h8M8 11h6" },
  { title: "Timetable & notices", body: "Every teacher sees today's periods; notices for staff or parents.", icon: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3M13 14h3" },
  { title: "Reports in Excel", body: "Collections, dues by class, concessions and registers, ready to download.", icon: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
  { title: "The right access", body: "Owners, admins, teachers and accountants each see only what their job needs.", icon: "M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7l8-4z" },
  { title: "Several branches", body: "One login for every institute you run, with a different role in each.", icon: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" },
];

const AUDIENCES = ["Schools", "Tuition centres", "Coaching institutes", "Academies"];

const STEPS = [
  { title: "Create your institute", body: "Sign up with your name and your school's name. You're the owner, ready in under a minute." },
  { title: "Bring in your students", body: "Upload your existing Excel sheet. Columns like “Adm No”, “Class” and “Father Name” are recognised automatically." },
  { title: "Run your day", body: "Take attendance, collect fees, enter marks, send receipts and results on WhatsApp. Invite your staff whenever you're ready." },
];

const INCLUDED = [
  "Your whole team, each with their own login",
  "Daily attendance, even without internet",
  "Fee plans, concessions, receipts and reminders",
  "Tests, report cards and class rankings",
  "Receipts and report cards with your logo, as PDF",
  "WhatsApp messages to parents",
  "Excel import & export for students and marks",
  "Works on phone, tablet and computer, or as an app",
];

const FAQ = [
  {
    q: `How does the ${TRIAL_DAYS}-day free trial work?`,
    a: `Create an account and start using Zaref Campus straight away. The trial lasts ${TRIAL_DAYS} days, needs no credit card, and everything you add stays when you choose a plan.`,
  },
  {
    q: "Do I need to install anything?",
    a: "No. Zaref Campus runs in the browser on any phone, tablet or computer. If you like, install it as an app from the browser (Android: Install app; iPhone: Share → Add to Home Screen) for an icon and full-screen use.",
  },
  {
    q: "Does it work without internet?",
    a: "Attendance can be marked offline and is sent as soon as you're back online, and pages you've opened before still open. Everything else needs an internet connection.",
  },
  {
    q: "Can I bring my existing student list?",
    a: "Yes. Upload the Excel (.xlsx, .xls) or CSV file you already have. Common column names are matched automatically, and you see a preview before anything is saved. Add a “Fees paid” column for fees collected before you joined.",
  },
  {
    q: "Is it only for schools?",
    a: "No. Tuition centres and coaching institutes use it too: a class can be a batch, and everything else (attendance, fees, tests, WhatsApp) works the same.",
  },
  {
    q: "How do WhatsApp messages reach parents?",
    a: "Out of the box, Zaref Campus opens WhatsApp with the message ready and you tap Send. Free, no setup. Schools with a WhatsApp Business account can switch on automatic sending with delivered and read ticks.",
  },
  {
    q: "Can we use our own logo on receipts and report cards?",
    a: "Yes. Upload your logo, then choose the colour, title, what's shown, signatures and receipt numbering. Every receipt and report card follows it, on screen, as a PDF and in print.",
  },
  {
    q: "Can staff sign in with their mobile number?",
    a: "Yes. They can sign in with a one-time code sent by SMS to the number on their account, or with their email and password.",
  },
  {
    q: "What is Zia, and who can use it?",
    a: "An assistant inside Zaref Campus that answers questions from your records (in English, Hindi or Marathi), records fees or attendance after you confirm, writes report-card remarks and parent messages, and makes presentations. It's part of the Pro plan; an owner or admin turns it on. To answer, the records needed are sent to Google's Gemini AI, and each member only gets answers from what their role can see.",
  },
  {
    q: "Is our data safe?",
    a: "Every school's data is kept separate, passwords are hashed, sessions expire automatically, and sensitive keys are stored encrypted. Only the roles you choose can see fees.",
  },
  {
    q: "We have more than one branch. Does that work?",
    a: "Yes. One login can belong to several institutes with a different role in each, and switching between them takes a click.",
  },
];

/** Structured data for search engines and AI assistants: who makes Zaref Campus, what it is, and the FAQ. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE.name,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icons/icon-512.png`,
      parentOrganization: { "@type": "Organization", name: SITE.maker.name, url: SITE.maker.url },
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE.name, url: `${SITE_URL}/`, inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#organization` } },
    {
      "@type": "SoftwareApplication",
      name: SITE.name,
      url: `${SITE_URL}/`,
      description: SITE.description,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "School management software",
      operatingSystem: "Web, Android, iOS, Windows, macOS",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR", description: `${TRIAL_DAYS}-day free trial, no credit card needed` },
      featureList: [
        "Fee plans, concessions, receipts and reminders",
        "Daily attendance, also offline",
        "Tests, grades, ranks and report cards",
        "WhatsApp messages to parents",
        "Excel import and export",
        "Zia, an AI assistant in English, Hindi and Marathi",
        "AI presentations and report-card remarks",
      ],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function Check({ className }: { className?: string }) {
  return <Icon d={CHECK} strokeWidth={1.75} className={cx("mt-1 size-4", className)} />;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-medium text-faint">{children}</p>;
}

function SectionTitle({ eyebrow, title, body, center }: { eyebrow: string; title: string; body?: string; center?: boolean }) {
  return (
    <div className={cx("max-w-2xl", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={cx(H2, "mt-3")}>{title}</h2>
      {body && <p className="mt-4 text-lg leading-[30px] text-pretty text-muted">{body}</p>}
    </div>
  );
}

/** A framed piece of product UI, used as illustration. */
function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-[20px] border border-border bg-surface", className)}>
      <div className="flex h-9 items-center gap-1.5 border-b border-border px-4">
        <span className="size-2.5 rounded-full bg-foreground/10" />
        <span className="size-2.5 rounded-full bg-foreground/10" />
        <span className="size-2.5 rounded-full bg-foreground/10" />
      </div>
      {children}
    </div>
  );
}

/** WhatsApp's double tick. */
function Ticks() {
  return <Icon d="M2 13l4 4 9-10M10 17l9-10" strokeWidth={1.75} className="size-3.5" />;
}

/** The school's rubber stamp in blue ink, pressed on every receipt (the signature of this page). */
function Stamp({ id, date, className }: { id: string; date: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cx("pointer-events-none text-[#0a5fe6]", className)} aria-hidden>
      <defs>
        <path id={id} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" />
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="56" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="38" strokeWidth="1.25" />
      </g>
      <text fill="currentColor" fontSize="9" fontWeight="600" letterSpacing="1.6" fontFamily="var(--font-geist-sans), sans-serif">
        <textPath href={`#${id}`}>SUNRISE PUBLIC SCHOOL · ACCOUNTS</textPath>
      </text>
      <text x="60" y="61" textAnchor="middle" fill="currentColor" fontSize="17" fontWeight="500" fontFamily="var(--font-newsreader), serif">
        Received
      </text>
      <text x="60" y="76" textAnchor="middle" fill="currentColor" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
        {date}
      </text>
    </svg>
  );
}

/** A handwritten signature over the line. */
function Signature() {
  return (
    <svg viewBox="0 0 96 28" className="h-7 w-24 text-[#24305e]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
      <path d="M3 20c6-14 10-14 9-4s4 8 9-2 6-9 7 0 5 7 10-3c2-4 5-5 6 0s3 6 8 1c3-3 6-2 8 0s8 1 13-3 9-3 12-2" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Illustrations (built from the same styles as the real app)
// ---------------------------------------------------------------------------

/** The hero: a fee receipt from the receipt book, and the WhatsApp message that went to the parents with it. */
function HeroReceipt() {
  const lines = [
    ["Q3 (Oct–Dec) · Tuition", "₹12,000"],
    ["Q3 (Oct–Dec) · Transport", "₹2,000"],
  ];
  return (
    <div aria-hidden className="relative">
      <div className="relative mx-auto max-w-[420px] -rotate-[1.5deg] lg:ml-auto lg:mr-4">
        {/* The paper's shadow sits on its own layer, since the torn edge below is cut with a mask */}
        <div className="absolute inset-x-0 bottom-0 top-2 rounded-md shadow-[0_20px_40px_-12px_rgb(0_0_0/0.22),0_2px_6px_rgb(0_0_0/0.06)]" />
        {/* Torn from the book: a perforated top edge */}
        <div className="relative rounded-b-md bg-[#fffdf8] px-6 pb-6 pt-8 text-[13px] leading-5 text-[#1f1b16] [mask-image:radial-gradient(circle_at_7px_0,transparent_4px,black_4.5px)] [mask-repeat:repeat-x] [mask-size:14px_100%] sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-md bg-[#7a1f2b] font-display text-[15px] text-white">SP</span>
              <div>
                <p className="text-[15px] font-semibold">Sunrise Public School</p>
                <p className="text-xs text-[#7b7266]">Fee receipt</p>
              </div>
            </div>
            <div className="text-right font-mono text-xs text-[#5e554a]">
              <p className="text-[13px] font-medium text-[#1f1b16]">R00041</p>
              <p>12 Nov 2026</p>
            </div>
          </div>
          <dl className="mt-5 grid grid-cols-[72px_1fr] gap-y-1 border-t border-[#1f1b16]/15 pt-4">
            <dt className="text-[#7b7266]">Student</dt>
            <dd>Navya Kulkarni</dd>
            <dt className="text-[#7b7266]">Class</dt>
            <dd>5-A · Adm 1042</dd>
          </dl>
          <ul className="mt-4 space-y-1.5 border-t border-[#1f1b16]/15 pt-4">
            {lines.map(([item, amount]) => (
              <li key={item} className="flex justify-between gap-4">
                <span>{item}</span>
                <span className="tabular-nums">{amount}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t-2 border-[#1f1b16] pt-3 text-[15px] font-semibold">
            <span>Total received</span>
            <span className="tabular-nums">₹14,000</span>
          </div>
          <p className="mt-1 text-xs text-[#5e554a]">Rupees Fourteen Thousand Only · Paid by UPI</p>
          <div className="mt-4 flex items-end justify-end gap-6">
            <Stamp id="stamp-hero" date="12 NOV 2026" className="-my-3 size-[112px] -rotate-[14deg] opacity-85" />
            <div className="w-28">
              <Signature />
              <p className="border-t border-[#1f1b16]/40 pt-1 text-[11px] text-[#7b7266]">Accountant</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-4 w-full max-w-[296px] rounded-2xl border border-border bg-surface p-3 shadow-[0_12px_32px_rgb(31_27_22/0.12)] sm:-mt-12 lg:-ml-2">
        <div className="flex items-center gap-2 px-1 text-xs">
          <span className="grid size-6 place-items-center rounded-full bg-[#128c4a] text-white">
            <Icon d={WHATSAPP} strokeWidth={1.75} className="size-3.5" />
          </span>
          <span className="font-medium">Navya&apos;s parents</span>
          <span className="ml-auto font-mono text-[11px] text-faint">10:42</span>
        </div>
        <div className="mt-2 rounded-xl rounded-tl-[4px] bg-wa-bubble px-3 py-2.5 text-[13px] leading-5">
          We have received <strong className="font-semibold">₹14,000</strong> towards the fees of <strong className="font-semibold">Navya</strong>. Receipt{" "}
          <strong className="font-semibold">R00041</strong>. Thank you.
          <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-success">
            Read
            <Ticks />
          </span>
        </div>
      </div>
    </div>
  );
}

function FeesVisual() {
  return (
    <Frame>
      <div className="p-6" aria-hidden>
        <div className="relative mx-auto max-w-sm rounded-lg border border-[#1f1b16]/10 bg-[#fffdf8] p-4 text-[12px] text-[#1f1b16]">
          <div className="flex items-start justify-between border-b-2 border-[#1f1b16] pb-2">
            <div>
              <p className="font-semibold">Sunrise Public School</p>
              <p className="text-[11px] text-[#7b7266]">Fee receipt</p>
            </div>
            <p className="font-mono font-medium">R00038</p>
          </div>
          <div className="flex justify-between py-2">
            <span>Q2 (Jul–Sep) · Tuition</span>
            <span className="tabular-nums">₹9,000</span>
          </div>
          <div className="flex justify-between border-t-2 border-[#1f1b16] pt-2 font-semibold">
            <span>Total received</span>
            <span className="tabular-nums">₹9,000</span>
          </div>
          <p className="mt-1.5 pb-12 text-[#5e554a]">Rupees Nine Thousand Only</p>
          <Stamp id="stamp-fees" date="08 JUL 2026" className="absolute -bottom-3 right-6 size-[88px] rotate-[10deg] opacity-80" />
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs">
          {["Cash", "UPI", "Cheque"].map((m, i) => (
            <span key={m} className={cx("rounded-lg border py-2 font-medium", i === 1 ? "border-accent bg-accent-soft text-accent" : "border-border text-muted")}>
              {m}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function AttendanceVisual() {
  const rows: [string, string, number][] = [
    ["1", "Aarav Sharma", 0],
    ["2", "Zara Khan", 1],
    ["3", "Vihaan Patel", 0],
    ["4", "Ananya Iyer", 2],
  ];
  const opts = ["Present", "Absent", "Late"];
  const on = ["border-success/40 bg-success-soft text-success", "border-danger/40 bg-danger-soft text-danger", "border-warning/40 bg-warning-soft text-warning"];
  return (
    <Frame>
      <ul className="divide-y divide-border" aria-hidden>
        {rows.map(([roll, name, sel]) => (
          <li key={roll} className="flex h-14 items-center gap-3 px-4">
            <span className="w-4 text-right font-mono text-xs text-faint">{roll}</span>
            <span className="min-w-0 flex-1 truncate text-sm">{name}</span>
            <span className="flex gap-1.5">
              {opts.map((o, i) => (
                <span key={o} className={cx("rounded-md border px-2 py-1 text-[11px] font-medium", i === sel ? on[i] : "border-border text-faint")}>
                  {o}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex h-12 items-center justify-between border-t border-border bg-surface-muted/50 px-4 text-xs">
        <span className="text-muted">All students marked · 90% present</span>
        <span className="rounded-md bg-accent px-2.5 py-1 font-medium text-accent-foreground">Save attendance</span>
      </div>
    </Frame>
  );
}

function WhatsAppVisual() {
  const messages = [
    <>
      Dear Ravi Rao, <strong className="font-semibold">Asha</strong> was marked <strong className="font-semibold">absent</strong> today. Remark: Fever.
    </>,
    <>
      Attendance report of <strong className="font-semibold">Asha</strong> for <strong className="font-semibold">October</strong>: Present 20 · Absent 2 ·{" "}
      <strong className="font-semibold">90.9%</strong>
    </>,
    <>
      Gentle reminder: fees of <strong className="font-semibold">₹9,000</strong> are pending, overdue since 10 Oct.
    </>,
  ];
  return (
    <Frame>
      <div className="space-y-3 p-6 text-[13px] leading-5" aria-hidden>
        {messages.map((m, i) => (
          <div key={i} className="max-w-[85%] rounded-xl rounded-tl-[4px] bg-wa-bubble px-3 py-2.5">
            {m}
            {i === messages.length - 1 && (
              <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-success">
                Delivered
                <Ticks />
              </span>
            )}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function ResultsVisual() {
  const rows: [string, number, string][] = [
    ["English", 86, "A2"],
    ["Mathematics", 92, "A1"],
    ["Science", 78, "B1"],
    ["Social Science", 81, "A2"],
  ];
  return (
    <Frame>
      <div className="p-6" aria-hidden>
        <div className="mx-auto max-w-sm rounded-lg border border-[#1f1b16]/10 bg-[#fffdf8] p-4 text-[12px] text-[#1f1b16]">
          <div className="flex items-start justify-between border-b-2 border-[#1e2a5e] pb-2">
            <div>
              <p className="font-semibold">Sunrise Public School</p>
              <p className="text-[11px] text-[#1e2a5e]">Report card</p>
            </div>
            <div className="text-right">
              <p className="font-medium">Half-yearly</p>
              <p className="text-[11px] text-[#7b7266]">Aarav Sharma · 5-A</p>
            </div>
          </div>
          <table className="mt-2 w-full">
            <tbody>
              {rows.map(([subject, marks, grade]) => (
                <tr key={subject} className="border-b border-[#1f1b16]/[0.07]">
                  <td className="py-1">{subject}</td>
                  <td className="py-1 text-right tabular-nums">{marks}/100</td>
                  <td className="w-10 py-1 text-right font-medium">{grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              ["Percentage", "84.3%", "border-[#1f1b16]/10"],
              ["Rank", "4 / 38", "border-[#1f1b16]/10"],
              ["Result", "Pass", "border-emerald-300 bg-emerald-50 text-emerald-800"],
            ].map(([k, v, tone]) => (
              <div key={k} className={cx("rounded border p-1.5", tone)}>
                <p className="text-[11px] text-[#7b7266]">{k}</p>
                <p className="text-sm font-semibold tabular-nums">{v}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
          {["Download PDF", "Share on WhatsApp", "Print"].map((m, i) => (
            <span key={m} className={cx("rounded-lg border px-3 py-1.5 font-medium", i === 1 ? "border-[#128c4a] bg-[#128c4a] text-white" : "border-border text-muted")}>
              {m}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

// ---------------------------------------------------------------------------
// Features: tiles of different sizes, each with a small preview of the real thing
// ---------------------------------------------------------------------------

function Tile({ title, body, className, children }: { title: string; body: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cx("flex flex-col rounded-2xl border border-border bg-surface p-6", className)}>
      <h3 className="text-lg leading-6 font-medium">{title}</h3>
      <p className="mt-2 text-[15px] leading-6 text-pretty text-muted">{body}</p>
      {children && (
        <div aria-hidden className="mt-6 flex-1">
          {children}
        </div>
      )}
    </div>
  );
}

const TAG = "rounded-md border border-border px-2 py-0.5 text-xs text-muted";

function FeatureGrid() {
  const marks: [string, "P" | "A" | "L"][] = [
    ["Aarav Sharma", "P"],
    ["Zara Khan", "A"],
    ["Vihaan Patel", "P"],
    ["Ananya Iyer", "L"],
    ["Kabir Singh", "P"],
    ["Myra Das", "P"],
  ];
  const mark = { P: "bg-success-soft text-success", A: "bg-danger-soft text-danger", L: "bg-warning-soft text-warning" };
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Tile className="sm:col-span-2" title="Fees without the chasing" body="Fee plans with installments, one-tap concessions, advance and part payments, and a live list of who owes what.">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["Collected this month", "₹4,69,250", ""],
            ["Overdue", "₹83,750", "text-danger"],
            ["Concessions given", "₹41,200", ""],
          ].map(([k, v, tone]) => (
            <div key={k} className="rounded-[10px] border border-border bg-background p-3">
              <p className="text-xs text-muted">{k}</p>
              <p className={cx("mt-1 text-xl font-medium tabular-nums", tone)}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Sibling 10%", "Staff child 50%", "RTE · free", "Scholarship 25%"].map((c) => (
            <span key={c} className={TAG}>
              {c}
            </span>
          ))}
        </div>
      </Tile>

      <Tile className="lg:row-span-2" title="Attendance in a minute" body="Mark everyone present, fix the few who aren't, save. Works without internet.">
        <ul className="divide-y divide-border rounded-[10px] border border-border bg-background">
          {marks.map(([name, st]) => (
            <li key={name} className="flex h-10 items-center justify-between px-3 text-sm">
              <span className="truncate">{name}</span>
              <span className={cx("grid size-6 place-items-center rounded font-mono text-[11px] font-medium", mark[st])}>{st}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-muted tabular-nums">28 / 30 present</span>
          <span className="inline-flex items-center gap-1.5 text-success">
            <span className="size-1.5 rounded-full bg-success" />
            Saved offline
          </span>
        </div>
      </Tile>

      <Tile title="Tests & report cards" body="Type marks or upload the class's Excel template. Grades, ranks and report cards are made for you.">
        <ul className="divide-y divide-border rounded-[10px] border border-border bg-background text-sm">
          {[
            ["Maths", "A1"],
            ["English", "A2"],
            ["Science", "B1"],
          ].map(([sub, g]) => (
            <li key={sub} className="flex h-9 items-center justify-between px-3">
              {sub}
              <span className="font-mono text-xs text-muted">{g}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">
          Class rank <span className="font-medium text-accent tabular-nums">4 of 38</span>
        </p>
      </Tile>

      <Tile title="Parents on WhatsApp" body="Receipts, reminders, absence alerts and results, from your phone or the school's number.">
        <div className="rounded-xl rounded-tl-[4px] bg-wa-bubble px-3 py-2.5 text-[13px] leading-5">
          Received <strong className="font-semibold">₹9,000</strong> for <strong className="font-semibold">Navya</strong>. Receipt <strong className="font-semibold">R00041</strong>. Thank you.
          <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-success">
            Read
            <Ticks />
          </span>
        </div>
      </Tile>

      <Tile title="Performance leaderboards" body="Top students of every class by marks and attendance, shared with parents in a tap.">
        <div className="flex items-end justify-center gap-2">
          {[
            ["Myra", "2", "h-14", "bg-foreground/10 text-foreground"],
            ["Aarav", "1", "h-20", "bg-accent text-accent-foreground"],
            ["Zara", "3", "h-10", "bg-foreground/[0.06] text-foreground"],
          ].map(([name, place, h, tone]) => (
            <div key={name} className="flex w-16 flex-col items-center gap-1">
              <span className="text-xs text-muted">{name}</span>
              <span className={cx("grid w-full justify-center rounded-t-md pt-1.5 font-mono text-sm font-medium", h, tone)}>{place}</span>
            </div>
          ))}
        </div>
      </Tile>

      <Tile className="sm:col-span-2" title="Your logo on everything" body="Receipts and report cards with your logo, colours, signatures and numbering. Download as PDF, share as an image, or print two copies.">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="w-full max-w-xs rounded-[10px] border border-[#1f1b16]/10 bg-[#fffdf8] p-3 text-[11px] text-[#1f1b16]">
            <div className="flex items-center justify-between border-b-2 border-[#7a1f2b] pb-1.5">
              <span className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded bg-[#7a1f2b] font-display text-[11px] text-white">SP</span>
                <span className="font-semibold">Sunrise Public School</span>
              </span>
              <span className="font-mono font-medium">SPS-00042</span>
            </div>
            <div className="mt-2 flex justify-between rounded-md border border-[#7a1f2b]/20 bg-[#7a1f2b]/[0.05] px-2 py-1.5">
              <span className="text-[#7b7266]">Amount received</span>
              <span className="font-semibold tabular-nums">₹15,000</span>
            </div>
            <div className="mt-3 flex justify-end">
              <span className="border-t border-[#1f1b16]/40 pt-0.5 text-[11px] text-[#7b7266]">Principal</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex gap-2">
              {["bg-indigo-700", "bg-emerald-700", "bg-teal-700", "bg-[#7a1f2b] ring-2 ring-offset-2 ring-[#7a1f2b] ring-offset-surface", "bg-orange-600", "bg-zinc-900"].map((c) => (
                <span key={c} className={cx("size-6 rounded-full", c)} />
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["PDF", "Image", "2 copies"].map((x) => (
                <span key={x} className={TAG}>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Tile>

      <Tile title="Works like an app" body="Install it from the browser, open it full screen, sign in with a one-time code.">
        <div className="mx-auto w-36 rounded-[22px] border-4 border-foreground/80 bg-background p-2">
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-foreground/20" />
          <p className="text-center text-[11px] text-muted">Your code</p>
          <p className="text-center font-mono text-lg font-medium tracking-[0.15em] tabular-nums">482 913</p>
          <div className="mt-2 rounded-lg bg-accent py-1 text-center text-[11px] font-medium text-accent-foreground">Sign in</div>
        </div>
      </Tile>

      <div className="rounded-2xl border border-border bg-surface p-6 sm:col-span-2">
        <h3 className="text-lg leading-6 font-medium">Also included</h3>
        <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {ALSO_INCLUDED.map((f) => (
            <li key={f.title} className="flex gap-3">
              <Icon d={f.icon} strokeWidth={1.5} className="mt-0.5 size-[18px] text-faint" />
              <span className="min-w-0">
                <span className="block text-sm font-medium">{f.title}</span>
                <span className="mt-0.5 block text-sm leading-5 text-muted">{f.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Spotlight({ eyebrow, title, body, points, visual, flip }: { eyebrow: string; title: string; body: string; points: string[]; visual: ReactNode; flip?: boolean }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div className={cx(flip && "lg:order-2")}>
        <SectionTitle eyebrow={eyebrow} title={title} body={body} />
        <ul className="mt-8 space-y-3 text-[15px] leading-6">
          {points.map((p) => (
            <li key={p} className="flex gap-3">
              <Check className="text-faint" />
              <span className="text-pretty">{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={cx(flip && "lg:order-1")}>{visual}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function Home() {
  return (
    <div className="landing flex min-h-dvh flex-1 flex-col bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <SiteNav />
      <main className="flex-1 overflow-x-clip">
        {/* Hero */}
        <section>
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:min-h-[min(calc(100dvh-128px),720px)] lg:grid-cols-2 lg:gap-12 lg:py-12">
            <div>
              <h1 className="landing-rise font-display text-[40px] leading-[1.06] tracking-[-0.015em] text-balance sm:text-[56px] lg:text-[64px] lg:leading-[1.04] lg:tracking-[-0.02em]">
                Fees collected, registers marked, parents told
              </h1>
              <p className="landing-rise mt-6 max-w-[34rem] text-lg leading-[30px] text-pretty text-muted" style={{ animationDelay: "60ms" }}>
                Zaref Campus runs the daily office work of schools, tuition centres and coaching institutes: fee receipts, attendance, report cards and WhatsApp messages to
                parents, from any phone or computer. Free for {TRIAL_DAYS} days, no credit card needed.
              </p>
              <div className="landing-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "120ms" }}>
                <Link href="/register" className={CTA}>
                  Start your {TRIAL_DAYS}-day free trial
                  <Icon d={ARROW} strokeWidth={1.75} />
                </Link>
                <a href="#features" className={CTA_GHOST}>
                  See what&apos;s inside
                </a>
              </div>
            </div>
            <div className="landing-rise" style={{ animationDelay: "180ms" }}>
              <HeroReceipt />
            </div>
          </div>
        </section>

        {/* Built for */}
        <section className="border-y border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:gap-10 sm:px-6">
            <p className="text-sm text-faint">Made for</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] font-medium text-foreground/80">
              {AUDIENCES.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32">
          <SectionTitle
            eyebrow="Features"
            title="One app for the work that fills your day"
            body="No more registers, receipt books and WhatsApp groups to keep in sync. Your staff learn it in an afternoon."
          />
          <FeatureGrid />
        </section>

        {/* Zia */}
        <AiShowcase />

        {/* Spotlights */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl space-y-32 px-4 py-24 sm:px-6 sm:py-32">
            <Spotlight
              eyebrow="Fees"
              title="Collect fees on time, without the paperwork"
              body="Set up a fee plan once and every student's dues follow. Record a payment in seconds and the receipt is ready to print or send."
              points={[
                "Monthly, quarterly or yearly installments with one-tap concessions",
                "Cash, UPI, card, bank transfer or cheque, with part payments and advance",
                "Receipts with your logo and the amount in words, as PDF, image or print",
                "Fees paid before Zaref Campus carried over, so nobody is asked twice",
                "One tap to see every overdue student and remind their parents",
              ]}
              visual={<FeesVisual />}
            />
            <Spotlight
              flip
              eyebrow="Attendance"
              title="A whole class marked in under a minute"
              body="Built for the morning rush. Mark everyone present, fix the few exceptions, and save. On a phone or a computer."
              points={[
                "Big tap targets on phones, keyboard shortcuts on computers",
                "See which classes are done today at a glance",
                "Monthly report per class, ready to download as Excel",
                "Students under 75% attendance flagged automatically",
              ]}
              visual={<AttendanceVisual />}
            />
            <Spotlight
              eyebrow="WhatsApp"
              title="Parents hear from you the moment it matters"
              body="Every message is written for you from your records, so the amount, date and name are always right."
              points={[
                "Fee receipts the moment a payment is recorded",
                "Polite reminders for pending and overdue fees",
                "Absence and late alerts straight from the register",
                "Free click-to-send, or automatic from your school's number",
              ]}
              visual={<WhatsAppVisual />}
            />
            <Spotlight
              flip
              eyebrow="Tests & results"
              title="Marks in, report cards out"
              body="Enter marks on the sheet or upload the class template from Excel. Totals, grades and ranks are worked out for you, and every report card is ready to share."
              points={[
                "Spreadsheet-style entry, or an Excel template for the whole class with checks before anything is saved",
                "Grades (CBSE or simple), pass marks and class ranks, worked out automatically",
                "Report cards and monthly progress reports with your logo and signatures",
                "Download as PDF or send to parents on WhatsApp",
              ]}
              visual={<ResultsVisual />}
            />
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="border-t border-border">
          <div className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32">
            <SectionTitle eyebrow="How it works" title="Up and running today" />
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {STEPS.map((s, i) => (
                <li key={s.title} className="border-t border-foreground/20 pt-6">
                  <span className="font-display text-[32px] leading-none text-faint tabular-nums">{i + 1}</span>
                  <h3 className="mt-6 text-lg leading-6 font-medium">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-pretty text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-24 sm:px-6 sm:pb-32">
          <SectionTitle center eyebrow="Pricing" title="Simple plans, less when you pay yearly" body="Start free, then choose the plan that fits your school. Pay online with UPI, card or netbanking." />
          <div className="mt-12">
            <PricingSection trialDays={TRIAL_DAYS} />
          </div>
          <p className="mt-4 text-center">
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline">
              Compare plans in detail
              <Icon d={ARROW} strokeWidth={1.75} className="size-3.5" />
            </Link>
          </p>
        </section>

        {/* Free trial */}
        <section id="trial" className="scroll-mt-20 px-4 pb-24 sm:px-6 sm:pb-32">
          <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-[20px] border border-border bg-surface px-6 py-12 sm:px-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Eyebrow>Free trial</Eyebrow>
              <h2 className={cx(H2, "mt-3")}>Try Zaref Campus free for {TRIAL_DAYS} days</h2>
              <p className="mt-4 max-w-md text-[15px] leading-6 text-muted">
                Set up your institute, import your students and collect your first fee before the week is out. No credit card needed.
              </p>
              <Link href="/register" className={cx(CTA, "mt-8")}>
                Start your free trial
                <Icon d={ARROW} strokeWidth={1.75} />
              </Link>
            </div>
            <ul className="space-y-3 border-border text-sm leading-5 lg:border-l lg:pl-10">
              {INCLUDED.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 pb-24 sm:px-6 sm:pb-32">
          <SectionTitle center eyebrow="FAQ" title="Questions, answered" />
          <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-surface">
            {FAQ.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-border text-faint transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45">
                    <Icon d={ICONS.plus} strokeWidth={1.75} className="size-3.5" />
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-pretty text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-24 text-center sm:px-6 sm:py-32">
            <h2 className={cx(H2, "max-w-3xl sm:text-[52px]")}>Less time on registers and receipt books, more on teaching</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className={CTA}>
                Start your {TRIAL_DAYS}-day free trial
              </Link>
              <Link href="/login" className={CTA_GHOST}>
                Log in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
