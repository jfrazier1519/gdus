import React from "react";

/**
 * Full-bleed image band — `variant="stage"` = wide “screen” interstitial between sets.
 */
const HomeImageBand = ({
  image,
  alt = "",
  caption,
  className = "",
  variant = "default",
  heightClass,
}) => {
  const isStage = variant === "stage";
  const h =
    heightClass ??
    (isStage
      ? "min-h-[30vh] max-h-[400px] md:min-h-[36vh] md:max-h-[460px]"
      : "min-h-[36vh] max-h-[480px] md:min-h-[42vh] md:max-h-[560px]");

  return (
    <figure
      className={`relative left-1/2 my-12 w-screen max-w-[100vw] -translate-x-1/2 md:my-16 lg:my-20 ${className}`.trim()}
    >
      {isStage ? (
        <div
          className="pointer-events-none absolute -inset-x-4 -top-3 hidden h-3 bg-gradient-to-r from-transparent via-white/10 to-transparent md:block"
          aria-hidden
        />
      ) : null}
      <div
        className={`relative w-full overflow-hidden bg-stone-950 ${
          isStage
            ? "border-y border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
            : ""
        } ${h}`}
      >
        <img
          src={image}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div
          className={`absolute inset-0 ${
            isStage
              ? "bg-gradient-to-t from-black/92 via-black/40 to-black/15"
              : "bg-gradient-to-t from-black/85 via-black/25 to-transparent"
          }`}
          aria-hidden
        />
      </div>
      {caption ? (
        <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 px-6 pb-5 pt-12 text-center md:px-12 md:pb-7">
          <p
            className={`mx-auto max-w-3xl text-[11px] font-medium uppercase tracking-[0.28em] md:text-xs ${
              isStage
                ? "text-cottage-teal-primary/85"
                : "text-cottage-green-primary/90"
            }`}
          >
            {caption}
          </p>
        </figcaption>
      ) : null}
    </figure>
  );
};

export default HomeImageBand;
