import {
  Boxes,
  BrainCircuit,
  CloudCog,
  Infinity as InfinityIcon,
  Network,
  Workflow,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Orbit } from "@/components/Orbit";
import { SectionHeading } from "@/components/SectionHeading";

import reactIcon from "@/assets/technologies/react.svg";
import vueIcon from "@/assets/technologies/vue.svg";
import javascriptIcon from "@/assets/technologies/javascript.svg";
import javaIcon from "@/assets/technologies/java.svg";
import springIcon from "@/assets/technologies/spring.svg";
import dockerIcon from "@/assets/technologies/docker.svg";
import gitIcon from "@/assets/technologies/git.svg";
import githubIcon from "@/assets/technologies/github.svg";
import githubActionsIcon from "@/assets/technologies/github-actions.svg";
import postgresqlIcon from "@/assets/technologies/postgresql.svg";
import mongodbIcon from "@/assets/technologies/mongodb.svg";
import rabbitmqIcon from "@/assets/technologies/rabbitmq.svg";
import tailwindIcon from "@/assets/technologies/tailwind.svg";
import awsIcon from "@/assets/technologies/aws.svg";

// Ordered from code to cloud. The signal's timing in index.css (--beat) assumes
// four layers, so update it there if a layer is added or removed.
const layers = [
  {
    key: "interface",
    items: [
      { name: "React.js", image: reactIcon },
      { name: "Vue.js", image: vueIcon },
      { name: "JavaScript", image: javascriptIcon },
      { name: "Tailwind CSS", image: tailwindIcon },
    ],
  },
  {
    key: "services",
    items: [
      { name: "Java", image: javaIcon },
      { name: "Spring Boot", image: springIcon },
      { name: "Spring Cloud", icon: CloudCog },
      { name: "REST APIs", icon: Network },
      { name: "Microservices", icon: Boxes },
      { name: "RabbitMQ", image: rabbitmqIcon },
    ],
  },
  {
    key: "data",
    items: [
      { name: "PostgreSQL", image: postgresqlIcon },
      { name: "MongoDB", image: mongodbIcon },
      { name: "Artificial Intelligence", icon: BrainCircuit },
    ],
  },
  {
    key: "delivery",
    items: [
      { name: "Git", image: gitIcon },
      { name: "GitHub", image: githubIcon },
      { name: "GitHub Actions", image: githubActionsIcon },
      { name: "CI/CD", icon: Workflow },
      { name: "Docker", image: dockerIcon },
      { name: "AWS", image: awsIcon },
      { name: "DevOps", icon: InfinityIcon },
    ],
  },
];

export const Stack = () => {
  const { t } = useTranslation();

  return (
    <section id="stack" className="section overflow-x-clip">
      <div className="shell">
        <div className="mb-14 grid items-center gap-x-12 lg:mb-20 lg:grid-cols-2">
          <SectionHeading
            label={t("hero.skills.label")}
            title1={t("hero.technologies")}
            description={t("hero.skills.description")}
          />
          <Orbit layers={layers} />
        </div>

        <ol className="ml-3">
          {layers.map(({ key, items }, layer) => (
            <li
              key={key}
              style={{ "--layer": layer }}
              className="draw live relative grid gap-x-10 gap-y-5 pb-12 pl-7 last:pb-0 sm:pl-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:pb-16"
            >
              <span className="trunk grow-y" />
              <span className="cross -left-3 top-0.5" />

              <div className="enter">
                <h3 className="text-xl font-semibold sm:text-2xl">
                  {t(`stack.${key}.title`)}
                </h3>
                <p className="mt-1 text-[15px] text-muted-foreground">
                  {t(`stack.${key}.description`)}
                </p>
              </div>

              <ul className="grid grid-cols-2 gap-2.5 self-start sm:flex sm:flex-wrap sm:gap-3">
                {items.map(({ name, image, icon: Icon }, index) => (
                  <li key={name} className="enter" style={{ "--i": index + 1 }}>
                    <div className="tech spot">
                      <span className="tech-chip">
                        {image ? (
                          <img src={image} alt="" />
                        ) : (
                          <Icon strokeWidth={1.8} />
                        )}
                      </span>
                      <span className="min-w-0">{name}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
