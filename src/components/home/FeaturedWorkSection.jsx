import React, { forwardRef } from "react";
import Button from "../shared/Button";
import HomeSection from "./HomeSection";
import { useSiteContent } from "../../hooks/useSiteContent.js";
import {
  homeBody,
  homeCaption,
  homeFeaturedTitle,
  homeSectionTitle,
  homeStageEyebrow,
  homeSubtitle,
} from "./homeTypography.js";

const FeaturedWorkSection = forwardRef((_, ref) => {
  const { home, schedulePage } = useSiteContent();
  const fw = home.featuredWork;

  const lead = fw.lead ?? {
    image: fw.items?.[0]?.image,
    alt: fw.items?.[0]?.label ?? "Event highlight",
    label: fw.items?.[0]?.label ?? "Featured",
  };

  return (
    <section
      ref={ref}
      id="schedule"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-gradient-to-b from-stone-950/80 via-stone-950/45 to-stone-950/90 pt-16 pb-12 md:pt-24 md:pb-16 lg:pt-28 lg:pb-20"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cottage-green-primary/[0.06] to-transparent"
        aria-hidden
      />
      <HomeSection wide>
        <div className="relative mx-auto max-w-3xl text-center">
          {schedulePage.eyebrow ? (
            <p className={`${homeStageEyebrow} mb-4`}>{schedulePage.eyebrow}</p>
          ) : null}
          <h2 className={`${homeSectionTitle} mb-8`}>{schedulePage.title}</h2>

          <div className="rounded-lg border border-white/[0.08] bg-stone-950/55 px-6 py-8 text-left shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] md:px-10 md:py-10">
            <p className={`${homeBody} mb-8 text-stone-300 md:text-center`}>
              {schedulePage.intro}
            </p>
            <ul className="mb-8 space-y-3.5 md:space-y-4">
              {schedulePage.bullets.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 border-l-2 border-cottage-green-primary/45 pl-4 text-[15px] leading-snug text-stone-200 md:text-base"
                >
                  {b}
                </li>
              ))}
            </ul>
            <p
              className={`${homeBody} border-t border-white/[0.06] pt-6 text-sm text-stone-500 md:text-center`}
            >
              {schedulePage.note}
            </p>
          </div>
        </div>

        <div
          className="relative mx-auto my-14 flex max-w-lg items-center gap-4 md:my-16"
          aria-hidden
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
          <span className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.35em] text-stone-600">
            Day at a glance
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <div className="order-1 flex flex-col justify-center text-left lg:order-2 lg:min-w-0 lg:pl-2 xl:pl-6">
            {fw.eyebrow ? (
              <p className={`${homeStageEyebrow} mb-3`}>{fw.eyebrow}</p>
            ) : null}
            <h3
              className={`${homeFeaturedTitle} mb-4 max-w-xl text-[2rem] leading-[1.1] sm:text-4xl md:mb-5 md:text-5xl lg:text-5xl xl:text-6xl`}
            >
              {fw.title}
            </h3>
            <p className={`${homeSubtitle} mb-5 max-w-xl text-stone-400`}>
              {fw.subtitle}
            </p>
            <p className="mb-8 max-w-xl text-base font-light leading-relaxed text-stone-300 md:text-lg">
              {fw.leadBlurb ??
                "One day on the calendar—packed with sessions and space to meet people who build games in Utah."}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button
                to={fw.galleryPath ?? "/contact"}
                variant="primary"
                size="lg"
                className="justify-center sm:min-w-[10rem]"
              >
                {fw.galleryCta}
              </Button>
              {fw.supportUrl ? (
                <Button
                  href={fw.supportUrl}
                  variant="secondary"
                  size="lg"
                  className="justify-center sm:min-w-[10rem]"
                >
                  {fw.eventsCta}
                </Button>
              ) : (
                <Button
                  to={fw.eventsPath ?? "/events"}
                  variant="secondary"
                  size="lg"
                  className="justify-center sm:min-w-[10rem]"
                >
                  {fw.eventsCta}
                </Button>
              )}
            </div>
          </div>

          <div className="order-2 lg:order-1 lg:min-w-0">
            <div className="group overflow-hidden rounded-sm border border-white/[0.12] bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_28px_90px_-24px_rgba(0,0,0,0.75)] ring-1 ring-cottage-green-primary/[0.08] transition-shadow duration-500 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_32px_100px_-20px_rgba(88,28,135,0.15)]">
              <div className="relative aspect-video w-full bg-stone-950">
                <img
                  src={lead.image}
                  alt={lead.alt ?? lead.label}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.5),transparent_42%)]"
                  aria-hidden
                />
              </div>
            </div>
            {lead.label ? (
              <p className={`mt-3.5 text-center lg:text-left ${homeCaption}`}>
                {lead.label}
              </p>
            ) : null}
          </div>
        </div>
      </HomeSection>
    </section>
  );
});

FeaturedWorkSection.displayName = "FeaturedWorkSection";

export default FeaturedWorkSection;
