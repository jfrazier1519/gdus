import React from "react";
import Button from "../shared/Button";
import HomeSection from "./HomeSection";
import OrganizerTeamGrid from "./OrganizerTeamGrid";
import { useSiteContent } from "../../hooks/useSiteContent.js";
import {
  homeAccentHeading,
  homeBody,
  homeSectionTitle,
  homeStageEyebrow,
  homeSubtitle,
} from "./homeTypography.js";

const shellAbout =
  "scroll-mt-24 border-t border-white/[0.06] bg-stone-950/45 py-16 md:py-20 lg:py-24";

const shellSpeakers =
  "scroll-mt-24 border-t border-white/[0.06] bg-[linear-gradient(180deg,rgb(10,9,8)_0%,rgb(15,13,12)_55%,rgb(12,10,9)_100%)] py-16 md:py-20 lg:py-24";

const shellOrganizer =
  "scroll-mt-24 border-t border-white/[0.06] bg-stone-950/40 py-16 md:py-20 lg:py-24";

const shellVenue =
  "scroll-mt-24 border-t border-white/[0.06] bg-stone-950/50 py-16 md:py-20 lg:py-24";

const MAP_HREF =
  "https://www.openstreetmap.org/search?query=143%20S%20Main%20St%2C%20Salt%20Lake%20City%2C%20UT%2084111";

export function HomeSectionAbout() {
  const { about } = useSiteContent();
  return (
    <section id="about" className={shellAbout}>
      <HomeSection>
        <div className="mx-auto max-w-3xl text-center md:mb-14">
          {about.eyebrow ? (
            <p className={`${homeStageEyebrow} mb-4`}>{about.eyebrow}</p>
          ) : null}
          <h2 className={`${homeSectionTitle} mb-8`}>{about.storyTitle}</h2>
          <div className="space-y-6 text-left md:space-y-7 md:text-center">
            {about.storyParagraphs.map((p, i) => (
              <p
                key={i}
                className={`${homeBody} text-stone-300 md:mx-auto md:max-w-2xl`}
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        {about.pillars?.length > 0 && (
          <>
            <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
              <h3 className={`${homeAccentHeading} mb-3`}>{about.whyTitle}</h3>
              <p className={`${homeSubtitle} mx-auto text-stone-500`}>
                {about.whyIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {about.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-white/[0.07] bg-stone-950/50 px-5 py-6 text-center md:text-left"
                >
                  <span className="mb-3 block text-2xl" aria-hidden>
                    {pillar.emoji}
                  </span>
                  <h4 className="mb-2 font-display text-lg font-semibold text-stone-100">
                    {pillar.title}
                  </h4>
                  <p className={`${homeBody} text-sm`}>{pillar.body}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </HomeSection>
    </section>
  );
}

export function HomeSectionSpeakers() {
  const { speakersPage } = useSiteContent();
  return (
    <section id="speakers" className={shellSpeakers}>
      <HomeSection>
        <div className="mx-auto max-w-2xl text-center">
          <p className={`${homeStageEyebrow} mb-4`}>Lineup</p>
          <h2 className={`${homeSectionTitle} mb-5`}>{speakersPage.title}</h2>
          <p
            className={`${homeAccentHeading} mb-8 text-cottage-green-primary/95`}
          >
            {speakersPage.subtitle}
          </p>
          <p className={`${homeBody} text-left text-stone-300 md:text-center`}>
            {speakersPage.body}
          </p>
        </div>
      </HomeSection>
    </section>
  );
}

export function HomeSectionOrganizer() {
  const { organizerPage } = useSiteContent();
  return (
    <section id="organizer" className={shellOrganizer}>
      <HomeSection>
        <div className="mx-auto max-w-3xl text-center">
          <p className={`${homeStageEyebrow} mb-4`}>Presented by</p>
          <h2 className={`${homeSectionTitle} mb-10 text-center md:mb-12`}>
            {organizerPage.title}
          </h2>

          <div className="mx-auto mb-12 max-w-lg text-center md:mb-14">
            <p className="text-sm leading-[1.75] text-stone-500 md:text-[15px]">
              {organizerPage.intro}
            </p>
            <blockquote className="mt-8 border-0 md:mt-10">
              <p className="text-sm leading-[1.75] text-stone-500 md:text-[15px]">
                {organizerPage.quote}
              </p>
              <footer className="mt-3 text-xs text-stone-600">
                — {organizerPage.quoteAttribution}
              </footer>
            </blockquote>
          </div>

          <p className={`${homeStageEyebrow} mb-6 text-stone-500 md:mb-7`}>
            {organizerPage.teamTitle}
          </p>
        </div>
        <div className="mx-auto max-w-3xl">
          <OrganizerTeamGrid team={organizerPage.team} layout="home" />
        </div>
      </HomeSection>
    </section>
  );
}

export function HomeSectionVenue() {
  const { venuePage } = useSiteContent();
  return (
    <section id="venue" className={shellVenue}>
      <HomeSection>
        <div className="mx-auto max-w-2xl text-center">
          <p className={`${homeStageEyebrow} mb-4`}>Location</p>
          <h2 className={`${homeSectionTitle} mb-8`}>{venuePage.title}</h2>
          <div className="mb-8 rounded-lg border border-white/[0.08] bg-stone-950/55 px-6 py-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] md:px-8">
            <p className="font-display text-lg font-semibold tracking-tight text-stone-100">
              {venuePage.placeName}
            </p>
            {venuePage.addressLines.map((line) => (
              <p key={line} className={`${homeBody} mt-2 text-stone-400`}>
                {line}
              </p>
            ))}
          </div>
          <p className={`${homeBody} mb-8 text-stone-500`}>
            {venuePage.mapHint}
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Reserve your spot
            </Button>
            <Button href={MAP_HREF} variant="secondary" size="lg">
              Open map
            </Button>
          </div>
        </div>
      </HomeSection>
    </section>
  );
}
