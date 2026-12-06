"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { profile, services } from "@/lib/data";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TopBar } from "@/components/TopBar";
import { MobileDock } from "@/components/MobileDock";
import { SplitHeading } from "@/components/SplitHeading";
import { Reveal } from "@/components/Reveal";
import { SpinningStar } from "@/components/SpinningStar";
import { Coverflow } from "@/components/Coverflow";
import { Journey } from "@/components/Journey";
import { Faq } from "@/components/Faq";
import { ContactForm } from "@/components/ContactForm";
import BlurText from "@/components/reactbits/BlurText";
import CountUp from "@/components/reactbits/CountUp";
import Magnet from "@/components/reactbits/Magnet";

const Star = ({ className }: { className: string }) => <div className={`absolute ${className}`}><SpinningStar className="size-full" /></div>;

const bigStats = [
  { to: 5, prefix: "", suffix: "+", label: "Products built end to end" },
  { to: 2, prefix: "", suffix: "+ Years", label: "Shipping production UIs" },
  { to: 3, prefix: "", suffix: "", label: "Regional domains, one codebase" },
];

export default function Home() {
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
            <div data-star className="contents"><Star className="left-[8%] bottom-[16%] size-12" /></div>
            <div data-star className="contents"><Star className="right-[10%] top-[24%] size-16" /></div>

            <p data-intro className="relative z-10 mb-5 text-sm text-accent/70">Hi, I&apos;m {profile.name}</p>
            <h1 className="display relative z-10 max-w-5xl text-[2.6rem] !leading-[1.04] sm:text-[min(7.6vw,6.2rem)]">
              <BlurText text="Build with" delay={80} animateBy="words" direction="top" trigger="load" className="justify-center" />
              <BlurText text="purpose, with" delay={80} animateBy="words" direction="top" trigger="load" className="justify-center" />
              <BlurText text="care" delay={80} animateBy="words" direction="top" trigger="load" className="justify-center" />
            </h1>

            <div data-intro className="relative z-10 mt-6 flex flex-col items-center gap-2 md:absolute md:bottom-[34%] md:right-[calc(50%+min(11.9vw,9.7rem)+0.5rem)] md:mt-0 md:items-start">
              <span className="relative rounded-full rounded-bl-none bg-accent px-6 py-3 text-xl font-medium text-black">{profile.title}</span>
              <span className="text-xs text-mute md:ml-4">{profile.name}</span>
            </div>

            <div data-intro className="relative z-10 mt-14 flex flex-wrap items-center justify-center gap-3">
              <Magnet padding={40} magnetStrength={5}>
                <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-black transition hover:brightness-110">
                  Hire me
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </Magnet>
              <Magnet padding={40} magnetStrength={5}>
                <a href="/cv.pdf" download="Faisal-Sagheer-Qureshi-CV.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition hover:border-accent hover:text-accent">
                  Download CV
                  <span aria-hidden>↓</span>
                </a>
              </Magnet>
            </div>
          </section>

          {/* intro */}
          <section className="grid gap-10 py-20 md:grid-cols-2">
            <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">From idea to execution, I build interfaces that hold up.</SplitHeading>
            <Reveal className="space-y-8">
              <p className="max-w-md text-mute">{profile.summary}</p>
              <ul className="grid gap-3 sm:grid-cols-3">
                {[["Currently", "Virtuosoft · Front End Developer"], ["Stack", "Next.js · React · TypeScript"], ["Based in", "Karachi, Pakistan"]].map(([k, v]) => (
                  <li key={k} className="rounded-2xl bg-card2 p-4">
                    <p className="text-[11px] uppercase tracking-wider text-accent">{k}</p>
                    <p className="mt-2 text-sm">{v}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          {/* journey */}
          <section id="journey" className="scroll-mt-24 py-20">
            <SplitHeading as="h2" className="display mb-12 ml-auto max-w-2xl text-right text-4xl sm:text-5xl lg:text-6xl">Where I&apos;ve worked, year by year</SplitHeading>
            <Journey />
          </section>

          {/* work */}
          <section id="work" className="scroll-mt-24 py-20 text-center">
            <SplitHeading as="h2" className="display mx-auto mb-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">Selected work</SplitHeading>
            <p className="mx-auto mb-10 max-w-lg text-mute">Products I&apos;ve built for companies and clients. Use the tabs or the arrow keys.</p>
            <Coverflow />
          </section>

          {/* services */}
          <section id="services" className="scroll-mt-24 grid gap-12 py-20 md:grid-cols-[1fr_1.2fr]">
            <div>
              <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">What I can build for you</SplitHeading>
              <p className="mt-6 max-w-sm text-mute">From the interface to the data behind it, built so your team can edit and maintain it.</p>
              <a href="#contact" className="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-black transition hover:brightness-110">Let&apos;s talk</a>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {services.map((s, i) => {
                const hi = i === 2;
                return (
                  <Reveal key={s.t} delay={(i % 2) * 0.07}>
                    <article className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-6 ${i < 2 ? "min-h-[250px]" : "min-h-[290px]"} ${hi ? "bg-accent text-black" : "bg-card2"}`}>
                      {hi && (
                        <span aria-hidden className="pointer-events-none absolute inset-0">
                          <span className="absolute -right-24 -top-36 size-64 rounded-full border border-black/80" />
                          <span className="absolute -right-10 -top-12 size-52 rounded-full border border-black/80" />
                        </span>
                      )}
                      <span aria-hidden className={`relative block w-[72px] ${hi ? "h-[3px] bg-black" : "h-px bg-white/70"}`} />
                      <h3 className={`relative mt-5 text-2xl leading-tight ${hi ? "font-bold" : "font-medium"}`}>{s.t}</h3>
                      <p className={`relative mt-5 max-w-[30ch] text-sm leading-relaxed ${hi ? "text-black/75" : "text-mute"}`}>{s.d}</p>
                      {hi ? (
                        <span aria-hidden className="relative mt-auto grid size-16 place-items-center self-end rounded-full bg-[#121212] text-2xl text-white">↗</span>
                      ) : (
                        <svg aria-hidden viewBox="0 0 32 32" className="relative mt-auto size-8 self-end" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16h23M19 8l8 8-8 8" /></svg>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* faq */}
          <section className="py-20">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.4fr]">
              <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">Common questions</SplitHeading>
              <Faq />
            </div>
          </section>

          {/* stats + contact */}
          <section id="contact" className="scroll-mt-24 pb-32 pt-20 md:pb-20">
            <dl className="mb-20 grid gap-10 text-center sm:grid-cols-3">
              {bigStats.map((s) => (
                <div key={s.label}>
                  <dt className="display text-6xl sm:text-7xl"><CountUp to={s.to} suffix={s.suffix} duration={1.6} /></dt>
                  <dd className="mt-3 text-sm text-mute">{s.label}</dd>
                </div>
              ))}
            </dl>
            <div className="grid items-start gap-12 md:grid-cols-2">
              <div>
                <SplitHeading as="h2" className="display text-4xl sm:text-6xl">Your idea, my code. Let&apos;s connect.</SplitHeading>
                <p className="mt-6 max-w-md text-mute">Open to front-end and full-stack roles and freelance projects.</p>
                <ul className="mt-6 space-y-2 text-sm">
                  <li><span className="text-mute">Gmail: </span><a className="text-accent hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></li>
                  <li><span className="text-mute">GitHub: </span><a className="text-accent hover:underline" href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace(/^https?:\/\//, "")}</a></li>
                  <li><span className="text-mute">LinkedIn: </span><a className="text-accent hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin.replace(/^https?:\/\//, "")}</a></li>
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
