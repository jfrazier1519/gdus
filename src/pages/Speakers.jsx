import React from "react";
import Button from "../components/shared/Button";
import { useSiteContent } from "../hooks/useSiteContent.js";
import {
  homeBody,
  homeSectionTitle,
  homeAccentHeading,
} from "../components/home/homeTypography.js";

const Speakers = () => {
  const { speakersPage } = useSiteContent();

  return (
    <div className="bg-stone-950">
      <section className="border-b border-white/10 pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="container mx-auto max-w-3xl px-4">
          <h1 className={`${homeSectionTitle} mb-4`}>{speakersPage.title}</h1>
          <h2 className={`${homeAccentHeading} mb-8 text-cottage-green-primary`}>
            {speakersPage.subtitle}
          </h2>
          <p className={`${homeBody} mb-12`}>{speakersPage.body}</p>
          <Button to="/contact" variant="primary" size="lg">
            Get notified
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Speakers;
