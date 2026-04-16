import React from "react";
import { getOrganizerPhoto } from "../../data/organizerPhotos.js";

/**
 * @param {{ name: string, role: string }[]} props.team
 * @param {"home" | "page"} [props.layout]
 */
const OrganizerTeamGrid = ({ team, layout = "home" }) => {
  const isPage = layout === "page";
  const grid =
    "grid gap-3 sm:gap-4 " +
    (isPage
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5");

  return (
    <ul className={grid}>
      {team.map((person) => {
        const src = getOrganizerPhoto(person.name);
        return (
          <li key={person.name}>
            <div className="overflow-hidden rounded-md border border-white/[0.06] bg-stone-950/40 text-center">
              <div className="relative aspect-[3/4] bg-stone-900/80">
                {src ? (
                  <img
                    src={src}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </div>
              <div className={isPage ? "px-4 py-4" : "px-3 py-3"}>
                <p
                  className={
                    isPage
                      ? "font-display text-lg font-medium text-stone-100"
                      : "font-display text-sm font-medium text-stone-100"
                  }
                >
                  {person.name}
                </p>
                <p
                  className={
                    isPage ? "mt-1 text-sm text-stone-500" : "mt-1 text-xs text-stone-500"
                  }
                >
                  {person.role}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default OrganizerTeamGrid;
