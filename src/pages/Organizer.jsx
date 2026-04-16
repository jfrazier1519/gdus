import React from "react";
import { useSiteContent } from "../hooks/useSiteContent.js";
import OrganizerTeamGrid from "../components/home/OrganizerTeamGrid";
import {
  homeBody,
  homeSectionTitle,
  homeStageEyebrow,
} from "../components/home/homeTypography.js";

const Organizer = () => {
  const { organizerPage } = useSiteContent();

  return (
    <div className="bg-stone-950">
      <section className="border-b border-white/10 pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="container mx-auto max-w-4xl px-4">
          <h1 className={`${homeSectionTitle} mb-10 md:mb-12`}>
            {organizerPage.title}
          </h1>

          <div className="mx-auto mb-14 max-w-lg md:mb-16">
            <p className={`${homeBody} text-sm leading-[1.75] text-stone-500 md:text-[15px]`}>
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
          <OrganizerTeamGrid team={organizerPage.team} layout="page" />
        </div>
      </section>
    </div>
  );
};

export default Organizer;
