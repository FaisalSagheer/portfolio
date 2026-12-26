"use client";
import { useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { useContent } from "@/components/ContentProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TopBar } from "@/components/TopBar";
import { MobileDock } from "@/components/MobileDock";
import { SplitHeading } from "@/components/SplitHeading";
import { Reveal } from "@/components/Reveal";
import { SpinningStar } from "@/components/SpinningStar";
import { Coverflow } from "@/components/Coverflow";
import { Journey } from "@/components/Journey";
import { Faq } from "@/components/Faq";
import { Certifications } from "@/components/Certifications";
import { ContactForm } from "@/components/ContactForm";
import { ServicesGrid } from "@/components/ServicesGrid";
import { CaseStudies } from "@/components/CaseStudies";
import BlurText from "@/components/reactbits/BlurText";
import FloatingLines from "@/components/reactbits/FloatingLines";
import Magnet from "@/components/reactbits/Magnet";

const Star = ({ className }: { className: string }) => <div className={`absolute ${className}`}><SpinningStar className="size-full" /></div>;
const bare = (url: string) => url.replace(/^https?:\/\//, "");

/** The one-page portfolio. All copy and data come from the CMS via useContent(). */
export function HomePage() {
  const { settings: s, home } = useContent();
  const { hero, intro, journey, work, services, faq, contact } = home;
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from("[data-intro]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, delay: 0.2 })
        .from("[data-star]", { scale: 0, rotate: 90, duration: 0.8, stagger: 0.1 }, 0.6);
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative">
        <a href="#journey" className="skip-link">Skip to content</a>
        <TopBar />
        <MobileDock />

        <main id="top" className="mx-auto max-w-7xl px-5 md:px-6">
          {/* hero */}
          <section ref={heroRef} className="relative flex min-h-[100vh] flex-col items-center justify-center pb-16 pt-28 text-center">
            {/* Background lines: full window width, fading out toward the bottom so the hero blends into the page.
                It follows the pointer through window events, so pointer-events-none doesn't stop that. */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
              <FloatingLines
                linesGradient={["#ffb800", "#ffe14a", "#fff3a0"]}
                lineCount={[5, 6, 5]}
                lineDistance={7}
                glow={0.8}
                opacity={0.45}
                dpr={1.25}
              />
            </div>

            {/* Phones: both stars sit in the empty band above the greeting; md and up keep the desktop placement. */}
            <div data-star className="contents"><Star className="left-[6%] top-[15%] size-9 md:left-[8%] md:top-auto md:bottom-[16%] md:size-12" /></div>
            <div data-star className="contents"><Star className="right-[6%] top-[9%] size-12 md:right-[10%] md:top-[14%] md:size-16" /></div>

            <p data-intro className="relative z-10 mb-5 text-sm text-accent/70">{hero.greeting} {s.name}</p>
            <h1 className="display relative z-10 max-w-5xl text-[2.6rem] !leading-[1.04] sm:text-[min(7.6vw,6.2rem)]">
              {[hero.headingLine1, hero.headingLine2, hero.headingLine3].filter(Boolean).map((line) => (
                <BlurText key={line} text={line} delay={80} animateBy="words" direction="top" trigger="load" className="justify-center" />
              ))}
            </h1>

            <div data-intro className="relative z-10 mt-6 flex flex-col items-center gap-2 md:absolute md:bottom-[34%] md:right-[calc(50%+min(11.9vw,9.7rem)+0.5rem)] md:mt-0 md:items-start">
              <span className="relative rounded-full rounded-bl-none bg-accent px-6 py-3 text-xl font-medium text-black">{s.title}</span>
              <span className="text-xs text-mute md:ml-4">{s.name}</span>
            </div>

            <div data-intro className="relative z-10 mt-14 flex flex-wrap items-center justify-center gap-3">
              <Magnet padding={40} magnetStrength={5}>
                <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-black transition hover:brightness-110">
                  {hero.hireLabel}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </Magnet>
              <Magnet padding={40} magnetStrength={5}>
                <a href={s.cvUrl} download={`${s.name.replace(/\s+/g, "-")}-CV.pdf`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition hover:border-accent hover:text-accent">
                  {hero.cvLabel}
                  <span aria-hidden>↓</span>
                </a>
              </Magnet>
            </div>
          </section>

          {/* intro */}
          <section className="grid gap-10 py-20 md:grid-cols-2">
            <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">{intro.heading}</SplitHeading>
            <Reveal className="space-y-8">
              <p className="max-w-md text-mute">{intro.summary}</p>
              <ul className="grid gap-3 sm:grid-cols-3">
                {intro.cards.map((c) => (
                  <li key={c.label} className="rounded-2xl bg-card2 p-4">
                    <p className="text-[11px] uppercase tracking-wider text-accent">{c.label}</p>
                    <p className="mt-2 text-sm">{c.value}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          <Certifications />

          {/* journey */}
          <section id="journey" className="scroll-mt-24 py-20">
            <SplitHeading as="h2" className="display mb-12 ml-auto max-w-2xl text-right text-4xl sm:text-5xl lg:text-6xl">{journey.heading}</SplitHeading>
            <Journey />
          </section>

          {/* work */}
          <section id="work" className="scroll-mt-24 py-20 text-center">
            <SplitHeading as="h2" className="display mx-auto mb-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{work.heading}</SplitHeading>
            <p className="mx-auto mb-10 max-w-lg text-mute">{work.text}</p>
            <Coverflow />
          </section>

          {/* services */}
          <section id="services" className="scroll-mt-24 grid gap-12 py-20 md:grid-cols-[1fr_1.2fr]">
            <div>
              <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">{services.heading}</SplitHeading>
              <p className="mt-6 max-w-sm text-mute">{services.text}</p>
              <a href="#contact" className="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-black transition hover:brightness-110">{services.ctaLabel}</a>
            </div>
            <ServicesGrid />
          </section>

          {/* faq */}
          <section className="py-20">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.4fr]">
              <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">{faq.heading}</SplitHeading>
              <Faq />
            </div>
          </section>

          <CaseStudies />

          {/* contact */}
          <section id="contact" className="scroll-mt-24 pb-32 pt-20 md:pb-20">
            <div className="grid items-start gap-12 md:grid-cols-2">
              <div>
                <SplitHeading as="h2" className="display text-4xl sm:text-6xl">{contact.heading}</SplitHeading>
                <p className="mt-6 max-w-md text-mute">{contact.text}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {s.email && <li><span className="text-mute">{contact.emailLabel}: </span><a className="text-accent hover:underline" href={`mailto:${s.email}`}>{s.email}</a></li>}
                  {s.github && <li><span className="text-mute">{contact.githubLabel}: </span><a className="text-accent hover:underline" href={s.github} target="_blank" rel="noreferrer">{bare(s.github)}</a></li>}
                  {s.linkedin && <li><span className="text-mute">{contact.linkedinLabel}: </span><a className="text-accent hover:underline" href={s.linkedin} target="_blank" rel="noreferrer">{bare(s.linkedin)}</a></li>}
                  {s.phone && <li><span className="text-mute">{contact.phoneLabel}: </span><a className="text-accent hover:underline" href={`tel:${s.phone.replace(/[^+0-9]/g, "")}`}>{s.phone}</a></li>}
                </ul>
              </div>
              <Reveal><ContactForm /></Reveal>
            </div>
          </section>
        </main>

        <SmoothScroll />
      </div>
    </MotionConfig>
  );
}
