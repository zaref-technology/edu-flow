// Landing page: Zia. The chat window is the section's one rich object; everything around it stays
// quiet. Every mock-up shows a feature that exists in the product. Server component, no motion.
import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { cx } from "@/components/ui";

// A real picture for the slide mock-up (e.g. one made with "Make with AI" in Zaref Campus), if it's there
const SLIDE_PHOTO = "/images/landing/slide-plants.jpg";

const CHAT = "M4 5h16v11H9l-5 4V5z";

function Glyph({ d, className }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cx("size-4 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

/** A card with a title and a small product mock-up underneath. */
function Card({ title, body, children, className }: { title: string; body: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx("flex flex-col rounded-2xl border border-border bg-surface p-6", className)}>
      <h3 className="text-lg leading-6 font-medium text-foreground">{title}</h3>
      <p className="mt-2 max-w-md text-[15px] leading-6 text-pretty text-muted">{body}</p>
      <div aria-hidden className="mt-6 flex-1">
        {children}
      </div>
    </div>
  );
}

const Bubble = ({ children, me }: { children: ReactNode; me?: boolean }) => (
  <div className={cx("max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-6", me ? "ml-auto rounded-br-[4px] bg-accent text-accent-foreground" : "rounded-bl-[4px] bg-surface-muted text-foreground")}>
    {children}
  </div>
);

/** The chat window under the headline. */
function ChatHero() {
  const rows = [
    ["Aarav Sharma", "5-A", "₹6,500", "Overdue"],
    ["Zara Khan", "5-A", "₹5,000", "Overdue"],
    ["Vihaan Patel", "5-A", "₹4,500", "Due 20 Nov"],
    ["Ananya Iyer", "5-A", "₹2,500", "Due 20 Nov"],
  ];
  return (
    <div className="mx-auto mt-12 max-w-3xl rounded-[20px] border border-border bg-surface p-5 shadow-[0_24px_48px_-24px_rgb(31_27_22/0.18)] sm:p-6">
      <div className="flex items-center gap-2.5 border-b border-border pb-4">
        <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent">
          <Glyph d={CHAT} />
        </span>
        <span className="text-sm font-medium text-foreground">Ask Zia</span>
        <span className="ml-auto text-xs text-faint">English · हिंदी · मराठी</span>
      </div>
      <div className="space-y-4 pt-5">
        <Bubble me>Who in Class 5-A hasn&apos;t paid fees yet?</Bubble>
        <div className="max-w-[92%] space-y-3">
          <Bubble>
            <strong className="font-semibold">4 students</strong> in Class 5-A have <strong className="font-semibold tabular-nums">₹18,500</strong> pending. Two are overdue.
          </Bubble>
          <div className="overflow-hidden rounded-xl border border-border text-[13px]">
            {rows.map(([name, cls, amt, status]) => (
              <div key={name} className="flex h-11 items-center gap-3 border-b border-border px-4 last:border-0">
                <span className="grid size-7 place-items-center rounded-full bg-surface-muted text-[11px] font-medium text-muted">{name[0]}</span>
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <span className="hidden font-mono text-xs text-faint sm:inline">{cls}</span>
                <span className="w-16 text-right font-medium tabular-nums">{amt}</span>
                <span className={cx("hidden w-24 text-right text-xs sm:inline", status === "Overdue" ? "text-danger" : "text-faint")}>{status}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#128c4a] px-3 text-xs font-medium text-white">
              <Glyph d="M21 12a9 9 0 01-13.5 7.8L3 21l1.2-4.5A9 9 0 1121 12z" className="size-3.5" />
              Send reminders on WhatsApp
            </span>
            {["Who paid this week?", "Show Aarav's fees"].map((q) => (
              <span key={q} className="inline-flex h-8 items-center rounded-lg border border-border px-3 text-xs text-muted">
                {q}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 flex h-12 items-center gap-3 rounded-xl border border-border bg-background pl-4 pr-2">
        <span className="flex-1 text-sm text-faint">Ask about students, fees, attendance</span>
        <span className="grid size-8 place-items-center rounded-lg text-muted">
          <Glyph d="M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3" />
        </span>
      </div>
    </div>
  );
}

function ActionMock() {
  return (
    <div className="space-y-3">
      <Bubble me>Record ₹1,000 fee for Sara, cash</Bubble>
      <div className="rounded-xl border border-border bg-background p-4">
        <p className="text-sm text-muted">Which Sara?</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            ["Sara Khan", "Class 5-A · Adm 1042", true],
            ["Sara Patel", "Class 6-A · Adm 1107", false],
          ].map(([n, d, on]) => (
            <div key={String(n)} className={cx("rounded-lg border px-3.5 py-2.5", on ? "border-accent bg-accent-soft" : "border-border")}>
              <p className="text-sm font-medium">{n}</p>
              <p className="text-xs text-muted">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
          <span className="text-sm text-muted">
            <span className="tabular-nums">₹1,000</span> · Cash · <span className="text-foreground">Sara Khan</span>
          </span>
          <span className="rounded-full bg-foreground px-4 py-1.5 text-xs font-medium text-background">Confirm</span>
        </div>
      </div>
    </div>
  );
}

function SummaryMock() {
  const items = [
    ["bg-success", "92% present today", "3 classes still to mark"],
    ["bg-foreground/40", "₹42,300 collected yesterday", "18 receipts"],
    ["bg-danger", "12 students overdue", "₹61,000 pending"],
  ];
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <p className="text-sm font-medium">This morning · Tue 12 Nov</p>
      <ul className="mt-3 space-y-3">
        {items.map(([dot, t, s]) => (
          <li key={t} className="flex items-start gap-3">
            <span className={cx("mt-2 size-1.5 shrink-0 rounded-full", dot)} />
            <span className="text-sm">
              <span className="tabular-nums">{t}</span>
              <span className="block text-xs text-faint tabular-nums">{s}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SlideMock() {
  const hasSlidePhoto = existsSync(path.join(process.cwd(), "public", SLIDE_PHOTO));
  return (
    <div>
      <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#1f1b16]/10 bg-white">
        <div className="grid h-full grid-cols-[1fr_1.1fr] gap-4 p-[6%]">
          <div className="flex flex-col justify-center">
            <p className="text-[clamp(13px,2.2vw,22px)] font-semibold text-[#141b3a]">How plants make food</p>
            <span className="mt-2 h-1 w-8 rounded-full bg-[#0a5fe6]" />
            <ul className="mt-3 space-y-1.5 text-[clamp(11px,1.1vw,12px)] text-zinc-600">
              {["Leaves take in sunlight", "Roots bring up water", "Air gives carbon dioxide"].map((b) => (
                <li key={b} className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-sm bg-[#0a5fe6]" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          {hasSlidePhoto ? (
            <div className="relative overflow-hidden rounded-lg">
              <Image src={SLIDE_PHOTO} alt="" fill sizes="(min-width: 768px) 280px, 45vw" className="object-cover" />
            </div>
          ) : (
            /* Until there's a real picture: a quiet placeholder in the slide's colours */
            <div className="rounded-lg bg-zinc-100" />
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["PowerPoint", "PDF", "Present", "Share on WhatsApp"].map((x) => (
          <span key={x} className="rounded-md border border-border px-2 py-0.5 text-xs text-muted">
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

function RemarksMock() {
  const r = [
    ["Aarav", "A curious learner with strong Maths. Reading every day will lift his English further."],
    ["Diya", "Consistent and well prepared, with excellent attendance. Keep up the lovely work."],
  ];
  return (
    <div className="space-y-3">
      {r.map(([n, t]) => (
        <div key={n} className="rounded-xl border border-border bg-background px-4 py-3">
          <p className="text-xs font-medium text-muted">{n}</p>
          <p className="mt-1 text-[13px] leading-5">{t}</p>
        </div>
      ))}
    </div>
  );
}

function LanguagesMock() {
  const m = [
    ["English", "Hello, Aarav's fee of ₹2,500 is due. Kindly pay by 20 November."],
    ["हिंदी", "नमस्ते, आरव की ₹2,500 फीस बाकी है। कृपया 20 नवंबर तक जमा करें।"],
    ["मराठी", "नमस्कार, आरवची ₹2,500 फी बाकी आहे. कृपया 20 नोव्हेंबरपर्यंत भरा."],
  ];
  return (
    <div className="space-y-3">
      {m.map(([l, t]) => (
        <div key={l} className="flex gap-3">
          <span className="w-14 shrink-0 pt-2 text-right text-xs text-faint">{l}</span>
          <p className="rounded-xl rounded-tl-[4px] bg-wa-bubble px-3 py-2 text-[13px] leading-5">{t}</p>
        </div>
      ))}
    </div>
  );
}

function VoiceMock() {
  return (
    <div className="flex flex-col items-center gap-5 py-2">
      <div className="flex h-12 items-center gap-1">
        {[0.3, 0.55, 0.4, 0.8, 0.6, 1, 0.7, 0.45, 0.85, 0.5, 0.65, 0.35, 0.2].map((h, i) => (
          <span key={i} className="w-1 rounded-full bg-foreground/25" style={{ height: `${h * 100}%` }} />
        ))}
      </div>
      <p className="text-center text-sm">“How do I give a concession?”</p>
      <ol className="w-full space-y-2 text-[13px] text-muted">
        {["Open Fees → Concessions", "Choose the student", "Set a % or amount off, then Save"].map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className="w-4 text-right font-mono text-xs text-faint">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function AiShowcase() {
  return (
    <section id="ai" className="scroll-mt-16 border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-faint">Zia, the assistant in the Pro plan</p>
          <h2 className="mt-3 font-display text-[36px] leading-[1.08] tracking-[-0.015em] text-balance sm:text-[52px] sm:leading-[1.04] sm:tracking-[-0.02em]">
            Ask about any student, fee or result
          </h2>
          <p className="mx-auto mt-5 max-w-[36rem] text-lg leading-[30px] text-pretty text-muted">
            In plain words, in English, हिंदी or मराठी. Zia answers from your own records and does the busywork, always with your OK.
          </p>
        </div>

        <ChatHero />

        <div className="mt-20 grid gap-4 md:grid-cols-6">
          <Card
            className="md:col-span-4"
            title="It does the work. You say yes"
            body="Record a payment or mark a whole class present just by asking. If two students share a name, it asks which one, and nothing is saved until you confirm."
          >
            <ActionMock />
          </Card>
          <Card className="md:col-span-2" title="Your morning, in one glance" body="A short summary on the dashboard: who's absent, what came in and what needs you today.">
            <SummaryMock />
          </Card>
          <Card className="md:col-span-3" title="Presentations in a minute" body="Give a topic, or pick a test or a month. Slides, charts and pictures are made for you; click any text to change it.">
            <SlideMock />
          </Card>
          <Card className="md:col-span-3" title="Every report card, a personal note" body="A remark for each student from their marks and attendance, warm, formal or brief. Read, edit and use.">
            <RemarksMock />
          </Card>
          <Card
            className="md:col-span-3"
            title="Speaks every parent's language"
            body="Personal fee reminders and messages for each parent, written in English, Hindi or Marathi, ready to send on WhatsApp."
          >
            <LanguagesMock />
          </Card>
          <Card className="md:col-span-3" title="Just ask out loud" body="Tap the mic and speak. Ask how to do anything in Zaref Campus and get the exact steps for your role.">
            <VoiceMock />
          </Card>
        </div>

        <ul className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-3">
          {[
            ["Answers from your records", "Every number comes from your school's own data."],
            ["Only what your role allows", "A teacher sees their classes; fees stay with those you choose."],
            ["You stay in control", "An owner turns it on, and every change waits for a confirm."],
          ].map(([t, b]) => (
            <li key={t} className="border-t border-border pt-4">
              <p className="text-sm font-medium">{t}</p>
              <p className="mt-1.5 text-sm leading-6 text-muted">{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
