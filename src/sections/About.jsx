import {
  BrainCircuit,
  CloudCog,
  Code2,
  Lightbulb,
  Rocket,
  User,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionHeading } from "@/components/SectionHeading";

const highlights = [
  { icon: Code2, key: "cleanCode" },
  { icon: Rocket, key: "performance" },
  { icon: User, key: "collaboration" },
  { icon: Lightbulb, key: "innovation" },
  { icon: CloudCog, key: "devops" },
  { icon: BrainCircuit, key: "ai" },
];

export const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="section">
      <div className="shell">
        <SectionHeading
          label={t("about.label")}
          title1={t("about.title1")}
          title2={t("about.title2")}
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal space-y-5 text-muted-foreground">
            <p className="text-xl font-medium leading-relaxed text-foreground md:text-2xl">
              {t("about.mission")}
            </p>
            {[1, 2, 3, 4].map((n) => (
              <p key={n}>{t(`about.paragraph${n}`)}</p>
            ))}
          </div>

          <ul className="grid content-start gap-x-10 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, key }, index) => (
              <li
                key={key}
                style={{ "--i": index % 2 }}
                className="reveal group border-t border-border py-6"
              >
                <Icon
                  className="sketch lift mb-4 h-7 w-7 text-primary"
                  strokeWidth={1.6}
                />
                <h3 className="text-lg font-semibold">
                  {t(`about.highlights.${key}.title`)}
                </h3>
                <p className="mt-1.5 text-[15px] text-muted-foreground">
                  {t(`about.highlights.${key}.description`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
