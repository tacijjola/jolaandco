import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen bg-lightStone text-navySlate font-sans">

      {/* HEADER */}
      <header className="bg-lightStone border-b border-gray-200 px-4 py-3">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <a href="#top" className="no-underline flex-shrink-0">
            <img
              src="logo.png"
              alt="Jola & Co. logo"
              className="h-12 w-auto object-contain"
            />
          </a>
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-5">
            <a href="#what-i-do" className="text-navySlate hover:text-goldenWheat text-sm">What I do</a>
            <a href="#projects" className="text-navySlate hover:text-goldenWheat text-sm">Projects</a>
            <a href="/portfolio.html" className="text-navySlate hover:text-goldenWheat text-sm">Portfolio</a>
            <a href="/services.html" className="text-navySlate hover:text-goldenWheat text-sm">Services</a>
            <a href="#certifications" className="text-navySlate hover:text-goldenWheat text-sm">Certifications</a>
            <a href="#about" className="text-navySlate hover:text-goldenWheat text-sm">About</a>
            <a href="#contact" className="text-navySlate hover:text-goldenWheat text-sm">Contact</a>
            <a href="Jola-Tacij-CV.pdf" target="_blank" rel="noopener noreferrer"
               className="bg-goldenWheat text-white px-4 py-2 rounded-lg hover:bg-sage transition text-sm">
              View CV
            </a>
          </nav>
          {/* Mobile: just show CV button */}
          <a href="Jola-Tacij-CV.pdf" target="_blank" rel="noopener noreferrer"
             className="md:hidden bg-goldenWheat text-white px-3 py-2 rounded-lg text-sm font-semibold">
            View CV
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="py-16 px-4 bg-lightStone text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-goldenWheat text-sm font-semibold tracking-widest uppercase mb-3">Project &amp; Operations Coordinator · Reporting &amp; Power BI · EV &amp; Energy</p>
          <h1 className="text-4xl font-semibold mb-4">
            Project Coordination with a Data-Driven Approach
          </h1>
          <p className="text-lg font-medium text-goldenWheat mb-6">
            Project coordination, reporting and practical automation to help small businesses work more efficiently.
          </p>
          <p className="text-lg text-navySlate mb-6">
            I'm Jola. I've spent 18 years in sales operations, project coordination and administration.
            At E.ON Drive Infrastructure I coordinated 50+ EV charging projects at once, across four
            departments. I kept the deadlines, chased the actions, and built the reports that showed
            where things stood.
          </p>
          <p className="text-lg text-navySlate mb-8">
            That's still how I work. I keep the project moving, and I make sure the numbers behind it are right.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="#projects" className="bg-goldenWheat text-lightStone px-6 py-3 rounded-xl shadow hover:bg-sage transition">See my work</a>
            <a href="Jola-Tacij-CV.pdf" target="_blank" rel="noopener noreferrer" className="border border-goldenWheat text-goldenWheat px-6 py-3 rounded-xl hover:bg-goldenWheat hover:text-lightStone transition">Download CV</a>
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section id="what-i-do" className="py-16 px-4 bg-lightStone">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">What I do</h2>
          <p className="text-center text-navySlate max-w-2xl mx-auto mb-12">
            Coordination comes first. The reporting and automation make it easier to run.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">Project coordination</h3>
              <p className="text-navySlate text-sm leading-relaxed">Timelines, suppliers, contractors and open actions, all in one place. I take the minutes, follow up on what was agreed, and flag risks while there's still time to fix them.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">Sales &amp; operations support</h3>
              <p className="text-navySlate text-sm leading-relaxed">Quotes, tenders, orders, contracts and CRM records. I've done this work since 2008, including nine years in UK sales support and showroom management. I know how much depends on getting the details right.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">Reporting &amp; Power BI</h3>
              <p className="text-navySlate text-sm leading-relaxed">Clear status reports and Power BI dashboards, built with DAX, Power Query and SQL. I agree what each number means before I build, and I train the people who will use it.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">Practical automation</h3>
              <p className="text-navySlate text-sm leading-relaxed">Repetitive admin is often the easiest thing to fix. I map how the work happens today, then automate the parts that repeat, using Make, Power Automate or Claude Code.</p>
            </div>
          </div>
          <p className="text-center mt-10 text-navySlate">
            Running a small business? <a href="/services.html" className="text-sage font-semibold underline hover:text-goldenWheat">See how I can help →</a>
          </p>
        </div>
      </section>

      <section id="projects" className="py-16 px-4 bg-lightStone">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-3 text-center">Case Studies</h2>
          <p className="text-center text-navySlate mb-8">Coordination work first, then the reporting and automation behind it.</p>

          {/* Featured case study: coordination */}
          <a href="/portfolio.html#coordination"
             className="block border border-goldenWheat bg-sandBeige rounded-xl p-6 mb-6 hover:shadow-lg transition">
            <span className="text-xs font-bold text-goldenWheat uppercase tracking-widest">Project coordination · E.ON Drive</span>
            <h3 className="text-xl font-semibold mt-2 mb-2">
              50+ charging projects, four departments, one agreed status
            </h3>
            <p className="text-sm text-navySlate opacity-80 mb-3">
              Engineering, Procurement, Finance and Commercial each had their own idea of what "complete" meant.
              I got them onto one set of definitions, and no statutory grid-connection deadline was missed.
            </p>
            <span className="text-sm font-semibold text-sage">Read the case study →</span>
          </a>

          <a href="/transition-monitor.html"
             className="block border border-gray-200 bg-white rounded-xl p-6 mb-6 hover:shadow-lg transition">
            <span className="text-xs font-bold text-sage uppercase tracking-widest">Process design · Portfolio project</span>
            <h3 className="text-xl font-semibold mt-2 mb-2">
              Transition Monitor: a 15-day manual scorecard, redesigned
            </h3>
            <p className="text-sm text-navySlate opacity-80 mb-3">
              The client is fictional and the energy data is real. I mapped the process as it was, designed a better one,
              and wrote down every requirement and decision. The full documentation is public.
            </p>
            <span className="text-sm font-semibold text-sage">Read the full case study →</span>
          </a>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <a href="/portfolio.html#work" className="block bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition">
              <span className="text-xs font-bold text-sage uppercase tracking-wide">AI-Assisted Development · Claude Code</span>
              <h3 className="text-lg font-semibold mt-2 mb-2">The Chaos Inbox — from 6 hours of Friday admin to seconds</h3>
              <p className="text-sm text-navySlate leading-relaxed">149 supplier documents in, 938 clean order lines out — in seconds. A five-stage Python pipeline that catches mis-keyed orders and silent price rises. Built on fully synthetic data; the client is fictional, the pipeline is not.</p>
            </a>
            <a href="/portfolio.html#work" className="block bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition">
              <span className="text-xs font-bold text-sage uppercase tracking-wide">E.ON Drive · Energy Infrastructure</span>
              <h3 className="text-lg font-semibold mt-2 mb-2">EV Utilization Model — 10 Countries, Zero Hardcoding</h3>
              <p className="text-sm text-navySlate leading-relaxed">A hardcoded spreadsheet rebuilt as a governed 10-country model — SQL transformation layer on Azure Databricks, star schema and DAX, with automated data-integrity checks and live Power BI reporting for senior leadership.</p>
            </a>
            <a href="/portfolio.html#work" className="block bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition">
              <span className="text-xs font-bold text-sage uppercase tracking-wide">E.ON Drive · Site Selection</span>
              <h3 className="text-lg font-semibold mt-2 mb-2">Geospatial Site Scoring Dashboard — 890 Sites Evaluated</h3>
              <p className="text-sm text-navySlate leading-relaxed">Geospatial Power BI models scoring 890+ sites, integrating procurement, finance and project data into a single location strategy that senior management could read and act on.</p>
            </a>
            <a href="/portfolio.html#work" className="block bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition">
              <span className="text-xs font-bold text-sage uppercase tracking-wide">SWARCO · Infrastructure</span>
              <h3 className="text-lg font-semibold mt-2 mb-2">EV Investment Department — Data Foundation from Zero</h3>
              <p className="text-sm text-navySlate leading-relaxed">A department reporting function co-built from nothing — SQL pipelines and analytical models, recurring reporting automated, and the analysis presented to the Board.</p>
            </a>
          </div>

          <p className="text-sm text-navySlate text-center mb-8">
            Beyond one-off projects, I've also delivered: E.ON Competitor Intelligence Platform · DNO Process Standardisation · SWARCO Scotland Operations Analysis
          </p>

          <p className="text-center">
            <a href="/portfolio.html" className="inline-block border border-goldenWheat text-goldenWheat px-6 py-3 rounded-xl hover:bg-goldenWheat hover:text-lightStone transition">
              See all case studies →
            </a>
          </p>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="py-16 px-4 bg-lightStone">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Certifications & Professional Development</h2>

          <div className="grid gap-10 md:grid-cols-3 mb-12">

            <div className="text-center">
              <div className="h-40 w-40 mx-auto mb-5 flex items-center justify-center">
                <img src="agilepm-practitioner-badge.png" alt="AgilePM v3 Practitioner" className="h-full w-full object-contain" />
              </div>
              <h3 className="text-lg font-bold mb-2">AgilePM® v3 Practitioner</h3>
              <p className="text-sm text-navySlate mb-3">
                Proven methodology for managing iterative delivery, cross-functional teams,
                and complex stakeholder environments.
              </p>
              <p className="text-sm font-semibold text-goldenWheat">APMG International</p>
            </div>

            <div className="text-center">
              <div className="h-40 w-40 mx-auto mb-5 flex items-center justify-center">
                <img src="cert-PL-300-Power-BI-Data-Analyst.png" alt="Power BI PL-300" className="h-full w-full object-contain" />
              </div>
              <h3 className="text-lg font-bold mb-2">Power BI Data Analyst (PL-300)</h3>
              <p className="text-sm text-navySlate mb-3">
                Microsoft exam passed 2023. Data modelling, visualisation and BI — core to every
                dashboard and reporting engagement.
              </p>
              <p className="text-sm font-semibold text-goldenWheat">Microsoft · 2023–2024</p>
            </div>

            <div className="text-center">
              <div className="h-40 w-40 mx-auto mb-5 flex items-center justify-center">
                <img src="cert-ai-mastermind.png" alt="Claude & AI Mastermind INTL" className="h-full w-full object-contain" />
              </div>
              <h3 className="text-lg font-bold mb-2">Claude & AI Mastermind INTL</h3>
              <p className="text-sm text-navySlate mb-3">
                Prompt engineering, context engineering, AI agent creation, and workflow
                automation — directly shaping how I deliver faster and smarter on every project.
              </p>
              <p className="text-sm font-semibold text-goldenWheat">Outskill, 2026</p>
            </div>

          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-center">Technical Training & Specialized Skills</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="border-l-4 border-goldenWheat pl-4">
                <p className="font-semibold text-navySlate">15 Days of SQL: The Complete SQL Masterclass 2024</p>
                <p className="text-sm text-navySlate opacity-70">Udemy · Nikolai Schuler · Jan 2024</p>
              </div>
              <div className="border-l-4 border-goldenWheat pl-4">
                <p className="font-semibold text-navySlate">SQL - MySQL for Data Analytics & BI</p>
                <p className="text-sm text-navySlate opacity-70">Udemy · 365 Careers · Aug 2023</p>
              </div>
              <div className="border-l-4 border-sage bg-sandBeige rounded-r-lg pl-4 pr-4 py-3">
                <span className="inline-block bg-sage text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 uppercase tracking-wide">★ Latest</span>
                <p className="font-semibold text-navySlate">Make — from Beginner to Pro: AI Automations &amp; AI Agents</p>
                <p className="text-sm text-navySlate opacity-70">Udemy · Thalita Milan · 2026</p>
              </div>
              <div className="border-l-4 border-goldenWheat pl-4">
                <p className="font-semibold text-navySlate">Business Analysis Fundamentals - IIBA Endorsed</p>
                <p className="text-sm text-navySlate opacity-70">Udemy · The BA Guide · May 2025</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 px-4 bg-lightStone">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <img
            src="jola-and-dogs.png"
            alt="Jola with her two rescue dogs in Abruzzo"
            className="w-48 h-48 md:w-56 md:h-56 mx-auto mb-8 rounded-full object-cover shadow-md"
          />
          <p className="text-navySlate leading-relaxed mb-4">
            I listen first, and then I ask the questions people find slightly annoying — what does
            "complete" actually mean here, who signs this off, what happens when the data is missing.
            Ambiguity that survives a workshop turns into a defect later, so I would rather find it
            early. I don't hide behind jargon: if I can't explain a model to the person who has to
            use it, it isn't finished.
          </p>
          <p className="text-navySlate leading-relaxed mb-4">
            I document as I go, so whoever comes after me can see what was decided and why. And I
            train the people who inherit the work — data engineers, country managers, a technical PM,
            a CFO. Reporting that nobody trusts or knows how to open hasn't been delivered, it has
            just been built.
          </p>
          <p className="text-navySlate leading-relaxed text-sm opacity-80">
            Polish is my first language and I work in English every day. Based in Abruzzo, Italy —
            CET, fully remote, and used to teams spread across eight countries and as many opinions.
            Here with my family and our two rescue dogs.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 px-4 bg-lightStone">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get in touch</h2>
          <p className="mb-8 text-navySlate">
            I'm open to remote project and operations coordination roles across Europe, and to project work with small businesses through Jola &amp; Co. Email is the fastest way to reach me.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <a href="mailto:jola@jolaandco.com" className="bg-goldenWheat text-lightStone px-6 py-3 rounded-xl shadow hover:bg-sage transition">Email Me</a>
            <a href="Jola-Tacij-CV.pdf" target="_blank" rel="noopener noreferrer" className="border border-goldenWheat text-goldenWheat px-6 py-3 rounded-xl hover:bg-goldenWheat hover:text-lightStone transition">View CV (PDF)</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-navySlate text-lightStone text-center py-6 px-4 text-sm">
        <p className="text-goldenWheat tracking-widest uppercase text-xs mb-2">Project &amp; Operations · Reporting &amp; Power BI · EV &amp; Energy</p>
        <p>© {new Date().getFullYear()} Jola Tacij · <a href="mailto:jola@jolaandco.com" className="underline hover:text-goldenWheat">jola@jolaandco.com</a></p>
        <p className="mt-1 text-gray-400">SQL · Azure Databricks · Power BI · DAX · Make · n8n · BPMN 2.0 · Remote</p>
        <p className="mt-3 text-xs text-gray-400"><a href="/services.html" className="hover:text-goldenWheat">Services for small businesses</a> · <a href="/privacy" className="hover:text-goldenWheat">Privacy &amp; cookies</a> · <button type="button" data-cookie-settings className="hover:text-goldenWheat">Cookie settings</button></p>
      </footer>

    </div>
  );
}
