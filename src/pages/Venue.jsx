import React from "react";
import Button from "../components/shared/Button";
import { useSiteContent } from "../hooks/useSiteContent.js";
import {
  homeBody,
  homeSectionTitle,
  homeAccentHeading,
} from "../components/home/homeTypography.js";

const Venue = () => {
  const { venuePage } = useSiteContent();

  return (
    <div className="bg-stone-950">
      <section className="border-b border-white/10 pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="container mx-auto max-w-3xl px-4">
          <h1 className={`${homeSectionTitle} mb-10`}>{venuePage.title}</h1>

          <div className="mb-12 border border-white/10 bg-stone-950/40 p-8">
            <h2 className={`${homeAccentHeading} mb-2`}>
              {venuePage.placeName}
            </h2>
            {venuePage.addressLines.map((line) => (
              <p key={line} className={`${homeBody} text-stone-300`}>
                {line}
              </p>
            ))}
          </div>

          <div className="mb-10">
            <h2 className={`${homeAccentHeading} mb-4`}>
              {venuePage.whenTitle}
            </h2>
            <p className={`${homeBody} text-stone-300`}>{venuePage.whenDate}</p>
            <p className={`${homeBody}`}>{venuePage.whenTime}</p>
          </div>

          <p className={`${homeBody} mb-10`}>{venuePage.mapHint}</p>

          <div className="flex flex-wrap gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Reserve your spot
            </Button>
            <Button
              href="https://www.openstreetmap.org/search?query=143%20S%20Main%20St%2C%20Salt%20Lake%20City%2C%20UT%2084111"
              variant="secondary"
              size="lg"
            >
              Open map
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Venue;
