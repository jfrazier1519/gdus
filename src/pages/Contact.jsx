import React from "react";
import ContactForm from "../components/contact/ContactForm";
import { useSiteContent } from "../hooks/useSiteContent.js";
import {
  homeAccentHeading,
  homeBody,
  homeSectionTitle,
  editorialIconTile,
  editorialPanelPadded,
} from "../components/home/homeTypography.js";

const Contact = () => {
  const { contact } = useSiteContent();

  return (
    <>
      <div className="bg-stone-950">
        <section className="border-b border-white/10 pb-12 pt-24 md:py-20">
          <div className="container relative z-10 mx-auto px-4 text-center">
            <h1 className={`${homeSectionTitle} mb-4 md:mb-6`}>
              {contact.heroTitle}
            </h1>
            <p className={`${homeBody} mx-auto max-w-2xl`}>
              {contact.heroSubtitle}
            </p>
          </div>
        </section>
      </div>

      <div className="bg-stone-950">
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-10 md:gap-16 lg:grid-cols-2">
              <div className="order-2 lg:order-1">
                <h2 className={`${homeAccentHeading} mb-6 md:mb-8`}>
                  {contact.connectTitle}
                </h2>

                <div className="space-y-8">
                  {contact.blocks.map((block) => (
                    <div key={block.title} className="flex items-start gap-4">
                      <div className={editorialIconTile} aria-hidden>
                        {block.icon}
                      </div>
                      <div>
                        <h3 className="mb-2 text-lg font-medium text-stone-200">
                          {block.title}
                        </h3>
                        <p className={homeBody}>{block.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <h2 className={`${homeAccentHeading} mb-6 md:mb-8`}>
                  {contact.formColumnTitle}
                </h2>
                <div className={editorialPanelPadded}>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
