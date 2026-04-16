import React from "react";
import { useSiteContent } from "../../hooks/useSiteContent.js";
import HomeSection from "./HomeSection";
import {
  homeBody,
  homeSectionTitle,
  homeStageEyebrow,
  homeSubtitle,
} from "./homeTypography.js";

const ServicesSection = () => {
  const { servicesSection } = useSiteContent();
  const { services } = servicesSection;

  return (
    <section
      id="services"
      className="relative z-10 scroll-mt-20 border-t border-white/[0.06] bg-stone-950/25 pt-20 md:pt-24 lg:pt-28 pb-16 md:pb-20 lg:pb-24"
    >
      <HomeSection wide>
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          {servicesSection.eyebrow ? (
            <p className={`${homeStageEyebrow} mb-4`}>
              {servicesSection.eyebrow}
            </p>
          ) : null}
          <h2 className={`${homeSectionTitle} mb-4 md:mb-5`}>
            {servicesSection.title}
          </h2>
          <p className={`${homeSubtitle} mx-auto px-4 md:px-0`}>
            {servicesSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
          {services.map(({ title, description }, idx) => (
            <div
              key={idx}
              className="flex flex-col border-t border-white/[0.06] pt-6 text-center sm:pt-8 sm:text-left"
            >
              <h3 className="mb-3 font-display text-lg font-semibold tracking-tight text-stone-100 md:text-xl">
                {title}
              </h3>
              <p className={`${homeBody} text-sm md:text-base`}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </HomeSection>
    </section>
  );
};

export default ServicesSection;
