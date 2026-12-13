import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TRANA Legal Guidance, Within Reach" },
      { name: "description", content: "TRANA makes Indian legal information easier to understand and connects you with the right legal professional." },
      { property: "og:title", content: "TRANA Legal Guidance, Within Reach" },
      { property: "og:description", content: "Legal first aid for India. Understand your situation and reach a qualified legal professional." },
    ],
  }),
  component: Index,
});

const Disclaimer = "TRANA provides legal information and first aid not legal advice. Always consult a qualified legal professional.";

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`mb-3 md:mb-6 text-xs uppercase tracking-[0.3em] ${light ? "text-ink-muted" : "text-muted-foreground"}`}>{children}</p>;
}

function H2({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <h2 className={`font-display text-3xl leading-[1.05] font-medium md:text-6xl ${light ? "text-ink" : "text-foreground"}`}>{children}</h2>;
}

function Index() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      try {
        sessionStorage.removeItem("tsr-scroll-restoration-v1_3");
      } catch {}
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="bg-background text-foreground border-l border-r border-black min-h-screen relative isolate">
      <svg
        className="homepage-courtroom-art"
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1000 760"
        fill="none"
      >
        <defs>
          <linearGradient id="courtroom-stone" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#9eabc0" stopOpacity=".32" />
            <stop offset=".5" stopColor="#f5f7fb" stopOpacity=".58" />
            <stop offset="1" stopColor="#8997ad" stopOpacity=".32" />
          </linearGradient>
          <linearGradient id="courtroom-wood" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#8f9bad" stopOpacity=".58" />
            <stop offset="1" stopColor="#343a45" stopOpacity=".88" />
          </linearGradient>
        </defs>
        <ellipse cx="500" cy="694" rx="420" ry="28" fill="#e8edf5" fillOpacity=".16" />
        <path d="M190 590V290Q500 50 810 290V590H190Z" fill="#111318" fillOpacity=".86" stroke="#c0c9d7" strokeOpacity=".82" strokeWidth="4" />
        <path d="M220 575V302Q500 86 780 302V575" stroke="#c0c9d7" strokeOpacity=".52" strokeWidth="3" />
        <path d="M92 258 500 58 908 258H92Z" fill="#171a20" fillOpacity=".94" stroke="#eef2f8" strokeOpacity=".94" strokeWidth="5" />
        <path d="M184 237 500 84 816 237H184ZM112 270H888M130 286H870" stroke="#e0e6ef" strokeOpacity=".78" strokeWidth="5" />
        <g stroke="#e0e6ef" strokeOpacity=".88" strokeWidth="4" fill="url(#courtroom-stone)">
          <path d="M151 300H237V324H226V526H162V324H151V300Z" />
          <path d="M328 300H414V324H403V526H339V324H328V300Z" />
          <path d="M586 300H672V324H661V526H597V324H586V300Z" />
          <path d="M763 300H849V324H838V526H774V324H763V300Z" />
        </g>
        <path d="M155 536H845M168 548H832" stroke="#e0e6ef" strokeOpacity=".82" strokeWidth="6" />
        <circle cx="500" cy="326" r="24" fill="#f2f5fa" fillOpacity=".94" />
        <path d="M459 355Q500 330 541 355L550 428H450L459 355Z" fill="#aeb9ca" fillOpacity=".7" stroke="#e0e6ef" strokeOpacity=".88" strokeWidth="4" />
        <path d="M248 430H752V586H248V430Z" fill="url(#courtroom-wood)" stroke="#eef2f8" strokeOpacity=".96" strokeWidth="5" />
        <path d="M270 452H730V565H270V452ZM350 460V558M500 460V558M650 460V558" stroke="#d8e0ec" strokeOpacity=".76" strokeWidth="3" />
        <path d="M170 612H830V646H170V612ZM195 646V676M805 646V676" fill="#3b414b" fillOpacity=".9" stroke="#d8e0ec" strokeOpacity=".85" strokeWidth="5" />
        <path d="M278 355V390M722 355V390M262 392H294L286 410H270L262 392ZM706 392H738L730 410H714L706 392Z" stroke="#d8e0ec" strokeOpacity=".86" strokeWidth="4" fill="#e5ebf3" fillOpacity=".7" />
      </svg>
      <nav className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6 py-3 md:py-4">
          <a href="#top" className="font-display text-xl md:text-2xl font-semibold tracking-[0.25em]">TRANA</a>
          <div className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <a href="#who" className="hover:text-foreground">Who we help</a>
            <a href="#features" className="hover:text-foreground">Features</a>
            <Link to="/dashboard" className="hover:text-foreground">For Citizens</Link>
            <Link to="/lawyer" className="hover:text-foreground">For Legal Professionals</Link>
            <Link to="/student" className="hover:text-foreground">For Law Students</Link>
            <a href="#how" className="hover:text-foreground">How it works</a>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/dashboard" className="btn-solid !px-3 !py-2 !text-[0.65rem] md:!px-4 md:!py-2.5 md:!text-[0.7rem] hidden sm:inline-flex">For Citizens</Link>
            <button
              type="button"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="md:hidden p-2 rounded-lg border border-border text-foreground hover:bg-muted"
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-border bg-background/98 px-5 py-4 space-y-3 animate-fade-in shadow-2xl">
            <div className="grid grid-cols-1 gap-2 pt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <Link
                to="/dashboard"
                onClick={() => setMobileNavOpen(false)}
                className="p-2.5 rounded-lg bg-white/[0.04] text-foreground hover:bg-white/10 font-semibold flex items-center justify-between"
              >
                <span>Citizen Workspace</span>
                <span>&rarr;</span>
              </Link>
              <Link
                to="/lawyer"
                onClick={() => setMobileNavOpen(false)}
                className="p-2.5 rounded-lg bg-white/[0.04] text-foreground hover:bg-white/10 font-semibold flex items-center justify-between"
              >
                <span>Advocate Workspace</span>
                <span>&rarr;</span>
              </Link>
              <Link
                to="/student"
                onClick={() => setMobileNavOpen(false)}
                className="p-2.5 rounded-lg bg-white/[0.04] text-foreground hover:bg-white/10 font-semibold flex items-center justify-between"
              >
                <span>Student &amp; Intern Workspace</span>
                <span>&rarr;</span>
              </Link>
            </div>
            <div className="border-t border-border/60 pt-2 flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="#who" onClick={() => setMobileNavOpen(false)} className="py-1 hover:text-foreground">Who we help</a>
              <a href="#features" onClick={() => setMobileNavOpen(false)} className="py-1 hover:text-foreground">Features</a>
              <a href="#how" onClick={() => setMobileNavOpen(false)} className="py-1 hover:text-foreground">How it works</a>
              <Link to="/founders" onClick={() => setMobileNavOpen(false)} className="py-1 text-amber-400 font-mono text-xs">Founders Console</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="top" className="mx-auto flex min-h-[70vh] md:min-h-[88vh] max-w-7xl flex-col justify-center px-4 md:px-6 py-8 md:py-24">
        <p className="reveal mb-4 md:mb-8 font-display text-base md:text-xl italic text-muted-foreground">त्राणा — Protection.</p>
        <h1 className="reveal font-display text-[38px] leading-[0.95] font-medium md:text-6xl lg:text-[8.5rem]">
          Legal Guidance,<br /><em className="font-normal">Within Reach.</em>
        </h1>
        <p className="reveal mt-6 md:mt-10 max-w-xl text-[14px] md:text-[15px] font-light text-muted-foreground">
          TRANA makes legal information easier to understand and connects you with the right legal professional when it matters most.
        </p>
        <div className="reveal mt-6 md:mt-10 flex flex-col gap-3 md:flex-row md:gap-4">
          <Link to="/dashboard" className="btn-solid text-center">Get Legal Guidance</Link>
          <Link to="/dashboard/lawyers" className="btn-solid text-center">Talk to a Legal Professional</Link>
        </div>
        <p className="reveal mt-5 md:mt-8 max-w-md text-xs text-muted-foreground">{Disclaimer}</p>
      </section>

      {/* Who */}
      <section id="who" className="bg-paper py-10 md:py-28 text-ink">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="reveal"><Eyebrow light>Who we help</Eyebrow><H2 light>Built for Everyone<br />Who Needs the Law</H2></div>
          <div className="mt-8 md:mt-16 grid grid-cols-1 gap-px bg-paper-border md:grid-cols-3">
            {[
              ["🧑‍💼", "Citizens", "Facing a Legal Problem?", "Understand your rights, decode legal documents, and get connected to a qualified legal professional quickly and clearly.", "/dashboard", "Explore Citizen Portal →"],
              ["⚖️", "Legal Professionals", "For Legal Professionals", "Research cases, find citations from High Courts and lower courts, draft documents, and connect with other legal professionals in our network.", "/lawyer", "Legal Professional Workspace →"],
              ["📚", "Students", "For Law Students", "Access clinical legal tools, AI moot drafter, statutory citations, and network with peers.", "/student", "Student Workspace →"],
            ].map(([i, k, t, b, linkTo, linkText]) => (
              <div key={t} className="reveal bg-paper p-5 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="text-2xl grayscale">{i}</div>
                  <p className="mt-4 md:mt-8 text-xs uppercase tracking-[0.25em] text-ink-muted">{k}</p>
                  <h3 className="mt-2 md:mt-3 font-display text-2xl md:text-3xl font-medium">{t}</h3>
                  <p className="mt-3 md:mt-4 font-light leading-relaxed text-ink-muted">{b}</p>
                </div>
                <Link to={linkTo} className="mt-6 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-ink underline underline-offset-4 hover:opacity-75">
                  {linkText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-paper border-t border-paper-border py-3 md:py-5 text-ink">
        <div className="mx-auto max-w-7xl px-3 md:px-6 flex flex-row items-center justify-between">
          <div className="flex-1 min-w-0 flex flex-col items-center text-center px-1.5 sm:px-3 md:px-6">
            <span className="font-sans text-[11px] sm:text-xs md:text-sm font-semibold tracking-tight sm:tracking-wide text-ink leading-tight">BNS · BNSS · BSA</span>
            <span className="font-sans text-[9px] sm:text-[11px] md:text-xs font-light text-ink-muted mt-0.5 leading-tight">All 3 New Laws Covered</span>
          </div>
          <div className="w-px h-6 md:h-7 bg-ink/20 shrink-0 self-center" />
          <div className="flex-1 min-w-0 flex flex-col items-center text-center px-1.5 sm:px-3 md:px-6">
            <span className="font-sans text-[11px] sm:text-xs md:text-sm font-semibold tracking-tight sm:tracking-wide text-ink leading-tight">Hindi & English</span>
            <span className="font-sans text-[9px] sm:text-[11px] md:text-xs font-light text-ink-muted mt-0.5 leading-tight">Bilingual Support</span>
          </div>
          <div className="w-px h-6 md:h-7 bg-ink/20 shrink-0 self-center" />
          <div className="flex-1 min-w-0 flex flex-col items-center text-center px-1.5 sm:px-3 md:px-6">
            <span className="font-sans text-[11px] sm:text-xs md:text-sm font-semibold tracking-tight sm:tracking-wide text-ink leading-tight">Free to Start</span>
            <span className="font-sans text-[9px] sm:text-[11px] md:text-xs font-light text-ink-muted mt-0.5 leading-tight">No Fees to Understand Your Rights</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-10 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="reveal"><Eyebrow>What you can do</Eyebrow><H2>Your Legal First Aid<br />All in One Place</H2></div>
          <div className="mt-8 md:mt-16 grid gap-6 md:gap-10 grid-cols-2 md:grid-cols-4">
            {[
              ["Understand Legal Documents", "Upload or describe any legal situation and get a plain-language explanation of what it means and what to do next.", "/dashboard/analyse", "Analyse Situation →"],
              ["Find the Right Legal Professional", "TRANA connects you to verified legal professionals. Arrange a consultation by call or chat directly through the platform.", "/dashboard/lawyers", "Find Legal Professionals →"],
              ["Legal Research & Citations", "Find relevant case law with citations, timelines, and judgments from the Supreme Court, High Courts, and lower courts.", "/student/citations", "Start Research →"],
              ["Connect With Experts", "Connect with verified legal professionals and experts across different areas of law.", "/dashboard/consultations", "Consultations →"],
            ].map(([t, b, linkTo, linkText]) => (
              <div key={t} className="reveal border-t border-primary pt-4 md:pt-6 flex flex-col justify-between">
                <div>

                  <h3 className="mt-3 md:mt-4 font-display text-xl md:text-2xl">{t}</h3>
                  <p className="mt-2 md:mt-3 text-sm font-light leading-relaxed text-muted-foreground">{b}</p>
                </div>
                <Link to={linkTo} className="mt-4 inline-flex items-center text-xs font-medium text-amber-200/90 hover:text-white transition-colors">
                  {linkText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI tools */}
      <section className="bg-paper py-10 md:py-28 text-ink">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="reveal max-w-2xl"><Eyebrow light>AI tools</Eyebrow><H2 light>AI-Assisted Legal Tools</H2>
            <p className="mt-4 md:mt-6 text-base md:text-lg font-light text-ink-muted">Powerful features available now to make legal help faster and smarter.</p></div>
          <div className="mt-8 md:mt-16 grid gap-4 md:gap-6 md:grid-cols-2">
            {[
              ["Active Tool", "Complaint Analyser", "Describe or upload an FIR or complaint. Our AI will identify the sections invoked, explain what they mean, check bail eligibility, and suggest next steps in plain language.", "/dashboard/analyse", "Launch Complaint Analyser →"],
              ["Active Tool", "Legal Information Assistant", "A chat assistant that answers your legal questions using verified Indian law and always guides you toward a qualified legal professional when needed.", "/dashboard/chat", "Start Legal Chat →"],
            ].map(([badge, t, b, linkTo, linkText]) => (
              <div key={t} className="reveal border border-paper-border bg-paper p-5 md:p-10 flex flex-col justify-between">
                <div>
                  <span className="inline-block border border-ink px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-ink font-semibold">{badge}</span>
                  <h3 className="mt-5 md:mt-8 font-display text-3xl md:text-4xl">{t}</h3>
                  <p className="mt-3 md:mt-4 font-light leading-relaxed text-ink-muted">{b}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-paper-border">
                  <Link to={linkTo} className="btn-ink inline-block">
                    {linkText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="reveal mt-6 md:mt-10 font-display text-lg md:text-xl italic text-ink-muted">
            These are AI tools for information only. For legal advice, TRANA will always connect you to a qualified legal professional.
          </p>
        </div>
      </section>

      {/* Lawyers */}
      <section id="lawyers" className="py-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 md:gap-16 px-4 md:px-6 md:grid-cols-2">
          <div className="reveal">
            <Eyebrow>For legal professionals</Eyebrow>
            <H2>A Platform Built for Legal Professionals Too</H2>
            <p className="mt-5 md:mt-8 text-base md:text-lg font-light leading-relaxed text-muted-foreground">
              TRANA isn't just for people seeking help. It's a platform where legal professionals can connect with clients, collaborate with peers, and access tools that make their practice more efficient.
            </p>
          </div>
          <div className="reveal flex flex-col justify-end">
            {["Access legal research with case citations and timelines", "Connect with other legal professionals in our professional network"].map((x) => (
              <div key={x} className="flex gap-4 md:gap-5 border-t border-border py-3">
                <span className="font-display text-xl md:text-2xl text-foreground">✓</span>
                <p className="text-base md:text-lg text-foreground">{x}</p>
              </div>
            ))}
            <Link to="/lawyer" className="btn-solid mt-6 md:mt-8 self-start">Access Legal Professional Workspace</Link>
          </div>
        </div>
      </section>

      {/* How */}
      <section id="how" className="bg-paper py-10 md:py-28 text-ink">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="reveal"><Eyebrow light>Process</Eyebrow><H2 light>How TRANA Works</H2></div>
          <div className="mt-8 md:mt-16 grid gap-6 md:gap-10 grid-cols-2 md:grid-cols-4">
            {[
              ["Describe Your Situation", "Tell us what's happened in plain language no legal knowledge needed."],
              ["Get Instant Clarity", "TRANA explains your legal situation, your rights, and what your options are."],
              ["Connect With a Legal Professional", "We connect you to a verified legal professional for a consultation by call or chat."],
              ["You're Guided, Not Alone", "TRANA stays with you answering questions and helping you understand every step."],
            ].map(([t, b]) => (
              <div key={t} className="reveal border-t border-ink pt-4 md:pt-6">

                <h3 className="mt-3 md:mt-4 font-display text-xl md:text-2xl text-ink">{t}</h3>
                <p className="mt-2 md:mt-3 text-sm font-light leading-relaxed text-ink-muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="border-t border-border bg-background py-20 md:py-32 text-foreground hidden md:block">
        <p className="reveal mx-auto max-w-5xl px-6 text-center font-display text-4xl leading-tight md:text-6xl">
          TRANA is your legal guide <em>not your lawyer.</em><br />We exist to make sure you always reach one.
        </p>
      </section>

      {/* CTA */}
      <section id="cta" className="border-b border-border py-12 md:py-32 text-center bg-background text-foreground md:bg-paper md:text-ink md:border-paper-border">
        <div className="reveal mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="font-display text-4xl md:text-6xl lg:text-8xl font-medium">Don't face it alone.</h2>
          <p className="mt-4 md:mt-6 text-base md:text-lg font-light text-muted-foreground md:text-ink-muted">Get legal guidance or connect with a legal professional today.</p>
          <div className="mt-6 md:mt-10 flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4">
            <Link to="/dashboard" className="btn-solid md:btn-ink">Get Legal Guidance</Link>
            <Link to="/dashboard/lawyers" className="btn-solid md:btn-ink sm:w-auto w-full">Talk to a Legal Professional</Link>
          </div>
          <p className="mt-6 md:mt-8 font-display text-lg md:text-xl leading-tight text-muted-foreground md:hidden">
            TRANA is your legal guide <em>not your lawyer.</em><br />We exist to make sure you always reach one.
          </p>
        </div>
        {/* Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 px-4">
            <div className="bg-[#0A0A0A] p-6 md:p-8 rounded-lg relative w-full max-w-sm md:w-96">
              <button onClick={() => setModalOpen(false)} className="absolute top-2 right-2 text-white text-xl font-bold">✕</button>
              <h2 className="text-white text-xl mb-4">We're Launching Soon</h2>
              <p className="text-gray-400 mb-4">TRANA is almost ready. Leave your email and we will notify you the moment we go live.</p>
              <p className="text-gray-400 mb-4">Our team of verified legal professionals are ready to assist you.</p>
              <input type="email" placeholder="Your email" className="w-full p-2 mb-4 bg-white text-black border border-black" />
              <button className="w-full bg-white text-black py-2">Notify Me</button>
            </div>
          </div>
        )}
      </section>

      <footer className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 md:py-14">
          <div className="mb-8">
            <p className="font-display text-2xl font-semibold tracking-[0.25em]">TRANA</p>
            <p className="mt-1 font-display italic text-sm text-muted-foreground">त्राणा — Protection.</p>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-8">
            <nav aria-label="Citizens" className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">Citizens</h2>
              <Link to="/dashboard" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Citizen workspace</Link>
            </nav>

            <nav aria-label="Professionals" className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">Professionals</h2>
              <Link to="/lawyer" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Legal professional workspace</Link>
            </nav>

            <nav aria-label="Students" className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">Students</h2>
              <Link to="/student" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Student workspace</Link>
            </nav>

            <nav aria-label="About TRANA" className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">About</h2>
              <Link to="/about" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Our platform</Link>
              <Link to="/founders" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Team login</Link>
            </nav>

            <nav aria-label="Policies" className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">Policies</h2>
              <Link to="/privacy-policy" search={{ tab: "privacy" }} className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Privacy policy</Link>
              <Link to="/privacy-policy" search={{ tab: "terms" }} className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Terms &amp; conditions</Link>
            </nav>

            <nav aria-label="Contact" className="col-span-2 space-y-3 sm:col-span-1">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">Contact</h2>
              <Link to="/dashboard/help" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Get in touch</Link>
            </nav>
          </div>

          <section aria-labelledby="footer-disclaimer" className="mt-10 border-t border-border pt-6 md:mt-12 md:flex md:items-start md:justify-between md:gap-10">
            <div className="max-w-3xl">
              <h2 id="footer-disclaimer" className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">Disclaimer</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                TRANA provides legal information and first aid only. Nothing on this platform constitutes legal advice. Always consult a qualified legal professional.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open_statutory_disclaimer"))}
              className="mt-4 shrink-0 text-left text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground md:mt-0"
            >
              Bar Council disclaimer
            </button>
          </section>

          <div className="mt-7 border-t border-border pt-5 text-xs text-muted-foreground">
            © 2026 TRANA. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
