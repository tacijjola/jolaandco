import React from "react";
import "./App.css";

const mindset = [
  { n: "01", title: "Make it clear", text: "Align people, priorities and expectations." },
  { n: "02", title: "Keep it moving", text: "Turn decisions into visible next steps.", active: true },
  { n: "03", title: "Make it better", text: "Review, refine and document what works." },
];

const stats = [
  { big: "18 years", small: "in sales operations & coordination" },
  { big: "50+ projects", small: "coordinated at the same time" },
  { big: "AgilePM®", small: "Foundation & Practitioner" },
];

const departments = [
  { name: "Engineering", width: "92%" },
  { name: "Procurement", width: "76%" },
  { name: "Finance", width: "64%" },
  { name: "Commercial", width: "84%" },
];

const projects = [
  {
    href: "/transition-monitor",
    img: "/tm-bpmn-to-be.svg",
    alt: "TO-BE process model for the Transition Monitor scorecard",
    tag: "Business analysis",
    title: "Transition Monitor",
    text: "A 15-day manual scorecard redesigned as a governed process, with traceable requirements and a human review gate.",
    note: "Portfolio project · Fictional client, real energy data",
  },
  {
    href: "/ev-charging",
    img: "/ev-charging-thumb.jpg",
    alt: "EV Charging Network Analysis Power BI report on a laptop",
    tag: "Power BI & data storytelling",
    title: "EV Network Performance",
    text: "Nine years of public charging data, shaped into a seven-page report built for better decisions.",
    note: "Public-data analysis · Video walkthrough",
  },
  {
    href: "/portfolio.html#work",
    img: "/chaos-inbox-report.png",
    alt: "Weekly order intake report produced by the Chaos Inbox pipeline",
    tag: "Practical automation",
    title: "The Chaos Inbox",
    text: "A five-stage Python pipeline that turns messy supplier documents into clean order lines and flags anomalies.",
    note: "Working demo · Fully synthetic data",
  },
];

const toolkit = [
  { title: "Delivery & governance", items: "AgilePM® Foundation & Practitioner · decision logs · audit trails · handover notes" },
  { title: "Coordination & admin", items: "Jira · ClickUp · Notion · Google Workspace (Drive, Docs, Sheets) · NotebookLM" },
  { title: "Analysis & reporting", items: "Power BI · Excel · SQL · BPMN 2.0 · UML · requirements · board-ready reporting" },
  { title: "Automation & build", items: "Make · n8n · Power Automate · Claude Code · VS Code · PowerShell · GitHub" },
];

const process = [
  { n: "01", title: "Understand", text: "Ask the right questions. Find the real problem." },
  { n: "02", title: "Structure", text: "Make priorities, ownership and next steps clear." },
  { n: "03", title: "Create", text: "Build the report, process or practical solution." },
  { n: "04", title: "Refine", text: "Gather feedback. Improve. Leave a clear handover." },
];

const Eyebrow = ({ children, className = "" }) => (
  <p className={`text-xs font-medium tracking-[0.16em] uppercase text-goldInk ${className}`}>{children}</p>
);

const linkUnderline = "font-medium underline underline-offset-4 decoration-goldenWheat hover:text-goldInk";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-navySlate font-sans antialiased">

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-navySlate/10">
        <div className="max-w-6xl mx-auto px-5 py-3 flex justify-between items-center">
          <a href="#top" className="flex-shrink-0">
            <img src="/logo-nav.png" alt="Jola & Co." className="h-10 w-auto" />
          </a>
          <nav className="flex items-center gap-5 text-sm">
            <a href="#work" className="hidden sm:inline hover:text-goldInk">Selected work</a>
            <a href="#about" className="hidden sm:inline hover:text-goldInk">About</a>
            <a href="/Jola-Tacij-CV.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-goldInk">CV</a>
            <a href="mailto:jola@jolaandco.com" className="bg-navySlate text-white px-4 py-2 rounded-lg font-medium hover:bg-goldInk transition">Let’s talk</a>
          </nav>
        </div>
      </header>

      <main id="top">

        {/* HERO */}
        <section className="max-w-6xl mx-auto px-5 pt-14 pb-12 md:pt-24 grid md:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div>
            <Eyebrow className="mb-6">Jola Tacij &nbsp;/&nbsp; Projects, people &amp; processes</Eyebrow>
            <h1 className="text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight mb-6">
              A clear plan. A&nbsp;creative mind.
            </h1>
            <p className="text-lg md:text-xl text-muted leading-relaxed mb-5 max-w-xl">
              I bring structure to complex projects, clarity to data, and a hands-on approach to making things work.
            </p>
            <p className="text-sm font-medium mb-8">Project coordination · Executive support · Business analysis</p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#work" className="bg-navySlate text-white px-6 py-3 rounded-lg font-medium hover:bg-goldInk transition">
                Explore my work →
              </a>
              <a href="mailto:jola@jolaandco.com" className={linkUnderline}>Get in touch</a>
            </div>
          </div>

          <div className="bg-navySlate text-white rounded-2xl p-7 md:p-9">
            <div className="flex justify-between text-xs tracking-[0.16em] uppercase mb-6">
              <span className="text-goldenWheat font-medium">The delivery mindset</span>
              <span className="text-white/50">01 / JT</span>
            </div>
            <p className="text-2xl md:text-3xl font-medium leading-snug mb-7">Good ideas deserve a clear path forward.</p>
            <div className="space-y-3">
              {mindset.map((m) => (
                <div key={m.n}
                     className={`flex gap-4 items-start rounded-xl px-5 py-4 ${m.active ? "bg-sandBeige text-navySlate" : "bg-white/[0.06]"}`}>
                  <span className={`text-xs font-bold pt-1 ${m.active ? "text-goldInk" : "text-goldenWheat"}`}>{m.n}</span>
                  <div>
                    <p className="font-medium">{m.title}</p>
                    <p className={`text-sm ${m.active ? "text-navySlate/75" : "text-white/65"}`}>{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs tracking-[0.16em] uppercase text-white/50 mt-6">Structured thinking. Room to experiment.</p>
          </div>
        </section>

        {/* STATS */}
        <section className="max-w-6xl mx-auto px-5">
          <div className="border-t border-navySlate/10 py-10 grid sm:grid-cols-3 gap-8">
            {stats.map((s) => (
              <div key={s.big}>
                <p className="text-3xl font-medium">{s.big}</p>
                <p className="text-sm text-muted mt-1">{s.small}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className="max-w-6xl mx-auto px-5 py-16 scroll-mt-16">
          <Eyebrow className="mb-4">01 / Selected work</Eyebrow>
          <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
            <h2 className="text-3xl md:text-4xl font-medium">From complexity to clarity.</h2>
            <p className="text-muted">Real projects. Practical systems. Thoughtful execution.</p>
          </div>

          {/* Featured: coordination */}
          <div className="bg-sandBeige/60 rounded-2xl p-7 md:p-10 grid md:grid-cols-2 gap-10 items-center mb-8">
            <div>
              <Eyebrow className="mb-4">Project coordination &nbsp;/&nbsp; E.ON Drive</Eyebrow>
              <h3 className="text-2xl md:text-3xl font-medium leading-snug mb-4">
                50+ charging projects. Four departments. One agreed status.
              </h3>
              <p className="text-muted leading-relaxed mb-6">
                I brought teams onto one set of status definitions, kept suppliers and actions moving, and kept
                a full audit trail. No statutory grid-connection deadline was missed.
              </p>
              <a href="/portfolio.html#coordination" className={linkUnderline}>Read the coordination case study →</a>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-muted mb-5">The alignment effect</p>
              <div className="space-y-4 mb-6">
                {departments.map((d) => (
                  <div key={d.name}>
                    <p className="text-sm mb-1.5">{d.name}</p>
                    <div className="h-1.5 rounded-full bg-navySlate/10">
                      <div className="h-1.5 rounded-full bg-goldenWheat" style={{ width: d.width }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-navySlate text-white rounded-lg px-5 py-4 flex items-center gap-4">
                <span className="text-2xl font-bold text-goldenWheat whitespace-nowrap shrink-0">4 : 1</span>
                <span className="text-sm">One shared view of progress</span>
              </div>
            </div>
          </div>

          {/* Three projects */}
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <a key={p.title} href={p.href}
                 className="group block bg-white border border-navySlate/10 rounded-2xl overflow-hidden hover:shadow-lg transition">
                <div className="aspect-[16/9] bg-surface overflow-hidden border-b border-navySlate/10">
                  <img src={p.img} alt={p.alt} loading="lazy" className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <Eyebrow className="mb-3">{p.tag}</Eyebrow>
                  <h3 className="text-xl font-medium mb-2">{p.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-4">{p.text}</p>
                  <p className="text-xs font-medium mb-5">{p.note}</p>
                  <span className="text-sm font-medium group-hover:text-goldInk">Explore project →</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="max-w-6xl mx-auto px-5 py-16 scroll-mt-16">
          <Eyebrow className="mb-4">02 / The person behind the plan</Eyebrow>
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 items-start mb-14">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium leading-tight mb-6">Organised by nature. Curious by default.</h2>
              <p className="text-muted leading-relaxed mb-4">
                I’m Jola, a project and operations coordinator based in Abruzzo, Italy. Over 18 years in operations,
                I’ve learned that good delivery depends on people understanding each other, not just following a plan.
              </p>
              <p className="text-muted leading-relaxed mb-6">
                I’m comfortable getting hands-on: shaping a presentation, editing a report, building a dashboard or
                testing a new automation. I bring the same care to how work is communicated as to how it gets done.
              </p>
              <a href="https://www.linkedin.com/in/jola-tacij" target="_blank" rel="noopener noreferrer" className={linkUnderline}>
                More about me on LinkedIn
              </a>
            </div>
            <div className="bg-sandBeige/60 border-l-4 border-goldenWheat rounded-2xl p-7">
              <h3 className="text-xl font-medium mb-5">A practical toolkit. A considered approach.</h3>
              <div className="space-y-4">
                {toolkit.map((t) => (
                  <div key={t.title}>
                    <p className="text-sm font-bold">{t.title}</p>
                    <p className="text-sm text-muted">{t.items}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {process.map((s) => (
              <div key={s.n} className="border-t-2 border-goldenWheat pt-4">
                <p className="text-xs font-bold text-goldInk mb-2">{s.n}</p>
                <p className="text-lg font-medium mb-1">{s.title}</p>
                <p className="text-sm text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="max-w-6xl mx-auto px-5 py-16 scroll-mt-16">
          <div className="border-t border-navySlate/10 pt-12 flex flex-wrap justify-between items-end gap-8">
            <div>
              <Eyebrow className="mb-4">03 / Let’s connect</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-medium mb-3">A project to move forward?</h2>
              <p className="text-muted">Open to remote roles and project work across Europe. Let’s talk about what you need.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:jola@jolaandco.com" className="bg-navySlate text-white px-6 py-3 rounded-lg font-medium hover:bg-goldInk transition">
                jola@jolaandco.com →
              </a>
              <a href="/Jola-Tacij-CV.pdf" target="_blank" rel="noopener noreferrer"
                 className="border border-navySlate px-6 py-3 rounded-lg font-medium hover:bg-navySlate hover:text-white transition">
                Download CV
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-5 py-8 border-t border-navySlate/10 text-xs text-muted flex flex-wrap justify-between gap-3">
        <p>© {new Date().getFullYear()} Jola Tacij &amp; Co.</p>
        <p>
          <a href="/privacy" className="hover:text-goldInk">Privacy &amp; cookies</a> ·{" "}
          <button type="button" data-cookie-settings className="hover:text-goldInk">Cookie settings</button>
        </p>
        <p>Based in Italy. Working across Europe.</p>
      </footer>
    </div>
  );
}
