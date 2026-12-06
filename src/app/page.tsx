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
            <h1 className="display relative z-10 max-w-5xl text-[2.6rem] !leading-[1.04] sm:text-7xl lg:text-[6.2rem]">
              <BlurText text="Build with" delay={80} animateBy="words" direction="top" trigger="load" className="justify-center" />
              <BlurText text="purpose, with" delay={80} animateBy="words" direction="top" trigger="load" className="justify-center" />
              <BlurText text="care" delay={80} animateBy="words" direction="top" trigger="load" className="justify-center" />
            </h1>

            <div data-intro className="relative z-10 mt-6 flex flex-col items-center gap-2 md:absolute md:bottom-[34%] md:left-[17%] md:mt-0 md:items-start">
              <span className="relative rounded-full rounded-bl-none bg-accent px-6 py-3 text-xl font-medium text-black">{profile.title}</span>
              <span className="text-xs text-mute md:ml-4">{profile.name}</span>
            </div>

            <form data-intro onSubmit={(e) => { e.preventDefault(); const em = new FormData(e.currentTarget).get("email"); location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent("Reply to: " + em)}`; }} className="relative z-10 mt-14 flex w-full max-w-md items-center rounded-full bg-white p-1.5 pl-6 ring-4 ring-white/20 focus-within:ring-accent">
              <label className="sr-only" htmlFor="hero-email">Your email address</label>
              <input id="hero-email" name="email" type="email" required placeholder="Enter email address" className="min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-neutral-500" />
              <Magnet padding={40} magnetStrength={5}><button type="submit" className="rounded-full bg-[#121212] px-7 py-3 text-sm font-semibold text-white transition hover:bg-black">Submit</button></Magnet>
            </form>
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
            <SplitHeading as="h2" className="display mb-12 ml-auto max-w-2xl text-right text-4xl sm:text-5xl lg:text-6xl">A year-by-year snapshot of my growth</SplitHeading>
            <Journey />
          </section>

          {/* work */}
          <section id="work" className="scroll-mt-24 py-20 text-center">
            <SplitHeading as="h2" className="display mx-auto mb-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">Explore my selected work</SplitHeading>
            <p className="mx-auto mb-10 max-w-lg text-mute">Products I&apos;ve built for companies and clients. Use the tabs or the arrow keys.</p>
            <Coverflow />
          </section>

          {/* services */}
          <section id="services" className="scroll-mt-24 grid gap-12 py-20 md:grid-cols-[1fr_1.2fr]">
            <div>
              <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">Here&apos;s what I can do to bring your vision to life</SplitHeading>
              <p className="mt-6 max-w-sm text-mute">From the interface to the data behind it, built to be edited and maintained by your team.</p>
              <a href="#contact" className="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-black transition hover:brightness-110">Let&apos;s talk</a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((s, i) => (
                <Reveal key={s.t} delay={(i % 2) * 0.07}>
                  <article className={`flex h-full min-h-[210px] flex-col justify-between rounded-3xl p-6 ${i === 2 ? "bg-accent text-black" : "bg-card2"}`}>
                    <div>
                      <span className={`text-xs font-semibold ${i === 2 ? "text-black/60" : "text-accent"}`}>{s.n}</span>
                      <h3 className="mt-4 text-2xl font-bold leading-tight">{s.t}</h3>
                      <p className={`mt-2 text-sm leading-relaxed ${i === 2 ? "text-black/70" : "text-mute"}`}>{s.d}</p>
                    </div>
                    <span aria-hidden className={`mt-5 grid size-10 place-items-center self-end rounded-full ${i === 2 ? "bg-black text-accent" : "bg-white/10"}`}>↗</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* faq */}
          <section className="py-20">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.4fr]">
              <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">Got questions? Here are answers.</SplitHeading>
              <Faq />
            </div>
          </section>

          {/* stats + contact */}
          <section id="contact" className="scroll-mt-24 py-20">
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
                <SplitHeading as="h2" className="display text-4xl sm:text-6xl">Your idea, my code — let&apos;s connect.</SplitHeading>
                <p className="mt-6 max-w-md text-mute">Open to front-end and full-stack roles and freelance projects.</p>
                <p className="mt-6 text-sm"><a className="text-accent hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
              </div>
              <Reveal><ContactForm /></Reveal>
            </div>
          </section>
        </main>

        <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-line px-6 pb-28 pt-8 text-xs text-mute md:pb-8">
          <span className="font-extrabold uppercase tracking-[0.2em] text-white">faisal<span className="text-accent">.</span>dev</span>
          <span className="flex gap-5"><a className="hover:text-accent" href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></span>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </footer>
        <SmoothScroll />
      </div>
    </MotionConfig>
  );
}
