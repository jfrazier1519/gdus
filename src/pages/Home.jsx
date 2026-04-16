import React from "react";
import Button from "../components/shared/Button";
import HomeBackground from "../components/home/HomeBackground";
import HomeSection from "../components/home/HomeSection";
import HomeImageBand from "../components/home/HomeImageBand";
import {
  HomeSectionAbout,
  HomeSectionOrganizer,
  HomeSectionSpeakers,
  HomeSectionVenue,
} from "../components/home/HomeAnchoredSections";
import FeaturedWorkSection from "../components/home/FeaturedWorkSection";
import FinalCTASection from "../components/home/FinalCTASection";
import RequestQuoteSection from "../components/home/RequestQuoteSection";
import { useSiteContent } from "../hooks/useSiteContent.js";
import {
  homeHeroSubtitle,
  homeHeroTitle,
  homeStageEyebrow,
} from "../components/home/homeTypography.js";

const Home = () => {
  const { home } = useSiteContent();
  const strip = home.eventStrip;

  return (
    <div className="relative isolate overflow-x-hidden">
      <HomeBackground />

      <div className="relative z-10">
        <section
          id="home"
          className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden pb-20 pt-28 md:min-h-screen md:pb-24 md:pt-24"
        >
          <div className="absolute inset-0">
            <img
              src={home.hero.heroBackdrop}
              alt=""
              className="h-full w-full object-cover opacity-[0.32] saturate-[0.88] md:opacity-[0.38]"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/55 to-stone-950/95"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_100%_70%_at_50%_100%,rgba(139,92,246,0.12),transparent_55%)]"
              aria-hidden
            />
            <div
              className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent"
              aria-hidden
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-wood-texture opacity-[0.06]" />

          <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6">
            {home.hero.kicker ? (
              <p className={`${homeStageEyebrow} mb-5`}>{home.hero.kicker}</p>
            ) : null}
            <h1 className={`${homeHeroTitle} mb-5 max-w-4xl md:mb-7`}>
              {home.hero.title}
            </h1>
            <p
              className={`${homeHeroSubtitle} mx-auto mb-10 max-w-2xl text-balance md:mb-12`}
            >
              {home.hero.subtitle}
            </p>
            <div className="flex w-full max-w-md flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:gap-4">
              <Button to="/contact" variant="primary" size="lg">
                {home.hero.primaryCta}
              </Button>
              <Button to="/#schedule" variant="secondary" size="lg">
                {home.hero.secondaryCta}
              </Button>
            </div>
          </div>
        </section>

        {strip ? (
          <div className="relative z-10 border-y border-white/[0.07] bg-gradient-to-r from-stone-950 via-stone-900/95 to-stone-950 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cottage-green-primary/30 to-transparent" />
            <div className="container mx-auto px-4 py-5 md:py-6">
              <div className="flex flex-col items-center justify-center gap-3 text-center md:flex-row md:flex-wrap md:items-baseline md:gap-x-2 md:gap-y-1 md:text-left">
                <span className="font-display text-sm font-semibold tracking-tight text-stone-100 md:text-base">
                  {strip.line1}
                </span>
                <span
                  className="hidden h-1 w-1 shrink-0 rounded-full bg-stone-600 md:inline-block"
                  aria-hidden
                />
                <span className="text-sm text-stone-400 md:text-base md:max-w-[14rem] lg:max-w-none">
                  {strip.line2}
                </span>
                <span
                  className="hidden h-1 w-1 shrink-0 rounded-full bg-stone-600 md:inline-block"
                  aria-hidden
                />
                <span className="text-sm text-stone-500 md:text-base">
                  {strip.line3}
                </span>
                {strip.badge ? (
                  <span className="mt-1 rounded-full border border-cottage-green-primary/25 bg-cottage-green-primary/[0.08] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-cottage-green-primary/90 md:ml-6 md:mt-0">
                    {strip.badge}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <HomeSectionAbout />

        {home.interstitials?.[0] ? (
          <HomeImageBand
            variant="stage"
            className="!my-10 md:!my-14 lg:!my-16"
            {...home.interstitials[0]}
          />
        ) : null}

        <FeaturedWorkSection />

        <HomeSectionSpeakers />

        <HomeSectionOrganizer />

        <HomeSectionVenue />

        <RequestQuoteSection />

        <FinalCTASection />
      </div>
    </div>
  );
};

export default Home;
