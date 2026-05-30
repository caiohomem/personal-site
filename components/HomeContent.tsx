"use client"

import { AnimatedBackground } from "@/components/AnimatedBackground"
import { CTAButton } from "@/components/CTAButton"
import { ExperienceTimeline } from "@/components/ExperienceTimeline"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { ProjectCard } from "@/components/ProjectCard"
import { SectionHeading } from "@/components/SectionHeading"
import { SkillGroup } from "@/components/SkillGroup"
import { siteContent } from "@/lib/site-content"
import { useSitePreferences } from "@/components/site-preferences"
import { heroLinks } from "@/lib/data"

export function HomeContent() {
  const { locale } = useSitePreferences()
  const content = siteContent[locale]

  return (
    <>
      <main id="top" className="relative overflow-hidden">
        <AnimatedBackground />

        <section className="relative">
          <Hero />
        </section>

        <section id="about" className="relative">
          <div className="container py-24 sm:py-28">
            <SectionHeading
              eyebrow={content.about.eyebrow}
              title={content.about.title}
              description={content.about.description}
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="glass panel-glow rounded-[1.8rem] border border-white/10 p-6 sm:p-8">
                {content.about.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={index === 0 ? "text-base leading-8 text-slate-300 sm:text-lg" : "mt-5 text-base leading-8 text-slate-300 sm:text-lg"}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="glass panel-glow rounded-[1.8rem] border border-white/10 p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  {content.about.cards.map(([label, value]) => (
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
              eyebrow={content.positioning.eyebrow}
              title={content.positioning.title}
              description={content.positioning.description}
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {content.positioning.cards.map((card) => (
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
              eyebrow={content.projects.eyebrow}
              title={content.projects.title}
              description={content.projects.description}
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {content.projects.items.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="relative">
          <div className="container py-24">
            <SectionHeading
              eyebrow={content.experience.eyebrow}
              title={content.experience.title}
              description={content.experience.description}
            />
            <div className="mt-10">
              <ExperienceTimeline
                items={content.experience.items}
                earlierCareer={content.experience.earlierCareer}
                earlierCareerLabel={content.experience.earlierCareerLabel}
              />
            </div>
          </div>
        </section>

        <section id="ai-systems" className="relative">
          <div className="container py-24">
            <div className="glass panel-glow grid gap-8 rounded-[2rem] border border-white/10 p-7 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
                  {content.aiSystems.eyebrow}
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                  {content.aiSystems.title}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  {content.aiSystems.description}
                </p>
              </div>
              <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-5">
                <div className="grid gap-3">
                  {content.aiSystems.steps.map((step, index, list) => (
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
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="relative">
          <div className="container py-24">
            <SectionHeading
              eyebrow={content.skills.eyebrow}
              title={content.skills.title}
              description={content.skills.description}
            />
            <div className="mt-10 grid gap-6">
              {content.skills.groups.map((group) => (
                <SkillGroup key={group.title} title={group.title} skills={group.skills} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative">
          <div className="container py-24">
            <div className="glass panel-glow rounded-[2rem] border border-white/10 p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300/80">
                {content.contact.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                {content.contact.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                {content.contact.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <CTAButton href={heroLinks.email} ariaLabel="Email Caio at caio.work@gmail.com">
                  {content.contact.email}
                </CTAButton>
                <CTAButton href={heroLinks.linkedin} variant="secondary" external ariaLabel="Open Caio LinkedIn profile">
                  {content.contact.linkedin}
                </CTAButton>
                <CTAButton href={heroLinks.github} variant="ghost" external ariaLabel="Open Caio GitHub profile">
                  {content.contact.github}
                </CTAButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
