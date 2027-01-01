import { useTranslation } from "react-i18next";
import { SectionHeading } from "@/components/SectionHeading";

const experiences = [
  {
    key: "student",
    technologies: ["React", "Java", "Spring Boot", "PostgreSQL"],
    current: true,
  },
  {
    key: "microservices",
    technologies: ["Java", "Spring Boot", "Microservices", "Docker"],
    current: true,
  },
  {
    key: "fullstack",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    current: false,
  },
  {
    key: "devops",
    technologies: ["Docker", "GitHub Actions", "CI/CD", "AWS"],
    current: true,
  },
];

export const Experience = () => {
  const { t } = useTranslation();

  return (
    <section id="experience" className="section">
      <div className="shell">
        <SectionHeading
          label={t("experience.label")}
          title1={t("experience.title1")}
          title2={t("experience.title2")}
          description={t("experience.description")}
        />

        <ol className="live ml-1.5">
          {experiences.map(({ key, technologies, current }) => (
            <li
              key={key}
              className="draw relative grid gap-x-10 gap-y-2 pb-12 pl-7 last:pb-0 md:grid-cols-[11rem_minmax(0,1fr)] md:pl-10"
            >
              <span className="grow-y absolute inset-y-0 left-0 w-px bg-border" />
              <span
                className={`node absolute -left-[7px] top-1.5 h-[13px] w-[13px] rounded-full border-2 border-primary ${
                  current ? "node-current bg-primary" : "bg-background"
                }`}
              />
              <p className="enter font-semibold text-primary">
                {t(`experience.items.${key}.period`)}
              </p>
              <div className="enter" style={{ "--i": 1 }}>
                <h3 className="text-xl font-semibold sm:text-2xl">
                  {t(`experience.items.${key}.role`)}
                </h3>
                <p className="mt-1 font-medium">
                  {t(`experience.items.${key}.company`)}
                </p>
                <p className="mt-3 max-w-[68ch] text-muted-foreground">
                  {t(`experience.items.${key}.description`)}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-surface px-2.5 py-1 text-[13px] font-medium"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
