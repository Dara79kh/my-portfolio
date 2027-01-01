import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionHeading } from "@/components/SectionHeading";

const testimonials = ["mentor", "teammate", "technical", "collaborator"];

const arrowClasses =
  "btn trace flex h-12 w-12 items-center justify-center rounded-lg";

export const Testimonials = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);

  const move = (step) =>
    setActive(
      (index) => (index + step + testimonials.length) % testimonials.length,
    );

  return (
    <section id="testimonials" className="section overflow-x-clip section-tint">
      <div className="shell">
        <SectionHeading
          label={t("testimonials.label")}
          title1={t("testimonials.title1")}
          title2={t("testimonials.title2")}
        />

        <Quote className="reveal sketch mb-5 h-10 w-10 text-primary" strokeWidth={1.5} />

        {/* All quotes share one grid cell, so the height never jumps. */}
        <div className="grid" aria-live="polite">
          {testimonials.map((key, index) => (
            <figure
              key={key}
              className={`max-w-4xl transition-[opacity,translate] duration-500 ease-out [grid-area:1/1] ${
                index === active ? "opacity-100" : "invisible translate-x-8 opacity-0"
              }`}
            >
              <blockquote className="text-xl font-medium leading-relaxed md:text-2xl">
                {t(`testimonials.items.${key}.quote`)}
              </blockquote>
              <figcaption className="mt-6">
                <span className="block font-semibold">
                  {t(`testimonials.items.${key}.author`)}
                </span>
                <span className="text-[15px] text-muted-foreground">
                  {t(`testimonials.items.${key}.role`)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => move(-1)}
            className={arrowClasses}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => move(1)}
            className={arrowClasses}
          >
            <ChevronRight />
          </button>
          <span className="ml-2 text-sm text-muted-foreground">
            {active + 1} / {testimonials.length}
          </span>
        </div>
      </div>
    </section>
  );
};
