import { AnimatedBackground } from "@/components/AnimatedBackground"
import { CTAButton } from "@/components/CTAButton"
import { ExperienceTimeline } from "@/components/ExperienceTimeline"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { Navbar } from "@/components/Navbar"
import { ProjectCard } from "@/components/ProjectCard"
import { SectionHeading } from "@/components/SectionHeading"
import { SkillGroup } from "@/components/SkillGroup"
import {
  contactLinks,
  experience,
  earlierCareer,
  heroLinks,
  positioningCards,
  projects,
  skillGroups,
} from "@/lib/data"

export default function Page() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Caio Chagas",
      jobTitle: "Principal .NET Developer and AI Engineering Builder",
      url: "https://caiochagas.dev",
      sameAs: [contactLinks.github, contactLinks.linkedin],
      description:
        "Principal .NET Developer, Backend Tech Lead and AI Engineering builder focused on agentic systems and developer automation.",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Caio Chagas",
      url: "https://caiochagas.dev",
    },
  ]

  return (
    <>
      <Navbar />
      <main id="top" className="relative overflow-hidden">
        <AnimatedBackground />

        <section className="relative">
          <Hero />
        </section>

        <section id="about" className="relative">
          <div className="container py-24 sm:py-28">
            <SectionHeading
              eyebrow="About"
              title="Senior backend credibility, now paired with AI-native execution"
              description="Caio is a Principal .NET Developer and Backend Tech Lead with 26 years of experience across telecom, banking, shipping, insurance, pharmaceuticals, cloud platforms and enterprise systems."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="glass panel-glow rounded-[1.8rem] border border-white/10 p-6 sm:p-8">
                <p className="text-base leading-8 text-slate-300 sm:text-lg">
                  His core background is C#, .NET, ASP.NET Core, SQL Server, REST APIs, WCF/SOAP, Azure,
                  legacy modernization, system integration and backend architecture.
                </p>
                <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
                  He is now focused on AI Engineering, agentic systems, AI-assisted SDLC, autonomous coding
                  agents, LLM tool execution and startup-oriented remote work.
                </p>
                <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
                  Portuguese native. English B2, actively improving toward C1.
                </p>
              </div>
              <div className="glass panel-glow rounded-[1.8rem] border border-white/10 p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Primary lens", "Backend systems that remain operational under pressure"],
                    ["Current transition", "AI-assisted software delivery and autonomous workflows"],
                    ["Best fit", "Remote startup roles, AI labs and contract projects"],
                    ["Style", "High autonomy, pragmatic architecture, execution discipline"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.25em] text-slate-500">{label}</div>
                      <div className="mt-2 text-sm leading-6 text-slate-200">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="container py-24">
            <SectionHeading
              eyebrow="Core Positioning"
              title="Balanced for enterprise reliability and startup velocity"
              description="Four angles that show both senior backend depth and the AI engineering direction without drifting into hype."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {positioningCards.map((card) => (
                <div
                  key={card.title}
                  className="glass panel-glow rounded-[1.6rem] border border-white/10 p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <h3 className="text-xl font-semibold text-slate-50">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="relative">
          <div className="container py-24">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Projects that demonstrate agentic delivery and AI tool execution"
              description="These projects give recruiters, startup founders and AI teams a concrete view of how Caio thinks about orchestration, memory, verification and software automation."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="relative">
          <div className="container py-24">
            <SectionHeading
              eyebrow="Experience"
              title="Backend leadership across large-scale, high-stakes environments"
              description="A timeline that emphasizes principal-level ownership, critical systems and delivery under enterprise constraints."
            />
            <div className="mt-10">
              <ExperienceTimeline items={experience} earlierCareer={earlierCareer} />
            </div>
          </div>
        </section>

        <section id="ai-systems" className="relative">
          <div className="container py-24">
            <div className="glass panel-glow grid gap-8 rounded-[2rem] border border-white/10 p-7 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
                  AI / Agentic Systems
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                  From coding assistance to autonomous software delivery
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  Caio’s current focus is the evolution from simple AI coding assistance toward orchestrated
                  agentic systems that can plan, execute, verify, document and preserve execution memory. His
                  work explores how agents can become part of the software delivery lifecycle while still
                  keeping human review, traceability and engineering discipline.
                </p>
              </div>
              <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-5">
                <div className="grid gap-3">
                  {["Issue", "Planner", "Executor", "Verifier", "Pull Request", "Summary", "Memory"].map(
                    (step, index, list) => (
                      <div key={step} className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-xs font-semibold text-cyan-200">
                          {index + 1}
                        </div>
                        <div className="flex-1 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-slate-200">
                          {step}
                        </div>
                        {index < list.length - 1 ? (
                          <div className="hidden h-px flex-1 bg-gradient-to-r from-cyan-400/50 to-transparent sm:block" />
                        ) : null}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="relative">
          <div className="container py-24">
            <SectionHeading
              eyebrow="Skills"
              title="Grouped by the work he wants to be hired for"
              description="This skill map keeps the backend depth visible while making the AI engineering direction explicit."
            />
            <div className="mt-10 grid gap-6">
              {skillGroups.map((group) => (
                <SkillGroup key={group.title} title={group.title} skills={group.skills} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative">
          <div className="container py-24">
            <div className="glass panel-glow rounded-[2rem] border border-white/10 p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
                Contact
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                Let&apos;s build AI-native software systems
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Open to remote startup projects, AI engineering roles, backend architecture, developer
                automation and agentic workflow experiments.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <CTAButton href={heroLinks.email} ariaLabel="Email Caio at caio.work@gmail.com">
                  Email Caio
                </CTAButton>
                <CTAButton href={heroLinks.linkedin} variant="secondary" external ariaLabel="Open Caio LinkedIn profile">
                  LinkedIn
                </CTAButton>
                <CTAButton href={heroLinks.github} variant="ghost" external ariaLabel="Open Caio GitHub profile">
                  GitHub
                </CTAButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  )
}
