import { useState } from "react";
import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionHeading } from "@/components/SectionHeading";

const faqs = [
  "applications",
  "focus",
  "ai",
  "technologies",
  "learning",
  "opportunities",
];

export const FAQ = () => {
  const { t } = useTranslation();
  const [openKey, setOpenKey] = useState(faqs[0]);

  return (
    <section id="faq" className="section">
      <div className="shell grid gap-x-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <SectionHeading
          label={t("faq.label")}
          title1={t("faq.title1")}
          title2={t("faq.title2")}
          description={t("faq.description")}
        />

        <div>
          <div className="draw border-b border-border">
            {faqs.map((key, index) => {
              const isOpen = openKey === key;

              return (
                <div
                  key={key}
                  style={{ "--i": index }}
                  className="enter border-t border-border"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? null : key)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${key}`}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors hover:text-primary"
                    >
                      {t(`faq.items.${key}.question`)}
                      <Plus
                        className={`h-6 w-6 shrink-0 text-primary transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-${key}`}
                    className={`grid transition-[grid-template-rows,visibility] duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                    }`}
                  >
                    <p className="overflow-hidden pr-10 text-muted-foreground">
                      {t(`faq.items.${key}.answer`)}
                      <span className="block h-6" />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href="#contact"
            className="mt-8 inline-block font-semibold text-primary underline-offset-4 hover:underline"
          >
            {t("faq.bottom")}
          </a>
        </div>
      </div>
    </section>
  );
};
