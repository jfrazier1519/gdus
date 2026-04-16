import React from "react";
import Button from "../components/shared/Button";
import { useSiteContent } from "../hooks/useSiteContent.js";
import {
  homeBody,
  homeSectionTitle,
  homeCaption,
} from "../components/home/homeTypography.js";

const Schedule = () => {
  const { schedulePage } = useSiteContent();

  return (
    <div className="bg-stone-950">
      <section className="border-b border-white/10 pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="container mx-auto max-w-3xl px-4">
          <p className={`${homeCaption} mb-4`}>May 16, 2026</p>
          <h1 className={`${homeSectionTitle} mb-8`}>{schedulePage.title}</h1>
          <p className={`${homeBody} mb-10`}>{schedulePage.intro}</p>
          <ul className="space-y-4">
            {schedulePage.bullets.map((b) => (
              <li
                key={b}
                className="flex gap-4 border-l-2 border-cottage-green-primary/35 pl-4 text-stone-300"
              >
                {b}
              </li>
            ))}
          </ul>
          <p className={`${homeBody} mt-12 border-t border-white/10 pt-10`}>
            {schedulePage.note}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Get updates
            </Button>
            <Button to="/" variant="secondary" size="lg">
              Home
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Schedule;
