import {
  ArrowRight,
  Boxes,
  BrainCircuit,
  CloudCog,
  Download,
  Infinity as InfinityIcon,
  Network,
  Workflow,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { Phrases } from "@/components/Phrases";
import { SocialLinks } from "@/components/SocialLinks";
import { RESUME_URL } from "@/data";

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

const skills = [
  { name: "React.js", image: reactIcon },
  { name: "Vue.js", image: vueIcon },
  { name: "JavaScript", image: javascriptIcon },
  { name: "Tailwind CSS", image: tailwindIcon },
  { name: "Java", image: javaIcon },
  { name: "Spring Boot", image: springIcon },
  { name: "Spring Cloud", icon: CloudCog },
  { name: "REST APIs", icon: Network },
  { name: "Microservices", icon: Boxes },
  { name: "RabbitMQ", image: rabbitmqIcon },
  { name: "PostgreSQL", image: postgresqlIcon },
  { name: "MongoDB", image: mongodbIcon },
  { name: "AWS", image: awsIcon },
  { name: "Docker", image: dockerIcon },
  { name: "Git", image: gitIcon },
  { name: "GitHub", image: githubIcon },
  { name: "GitHub Actions", image: githubActionsIcon },
  { name: "CI/CD", icon: Workflow },
  { name: "DevOps", icon: InfinityIcon },
  { name: "Artificial Intelligence", icon: BrainCircuit },
];

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="top" className="relative overflow-x-clip pt-24 lg:pt-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div className="rise lg:py-8">
          <p className="mb-5 font-semibold text-primary">{t("hero.badge")}</p>

          <h1 className="text-[clamp(2.25rem,9vw,3.25rem)] lg:text-[clamp(2.75rem,4.4vw,4rem)]">
            <Phrases
              parts={[1, 2, 3, "To", 4].map((n) => t(`hero.title${n}`))}
            />
          </h1>

          <p className="mt-6 max-w-[60ch] text-muted-foreground md:text-lg">
            {t("hero.description")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact">
              {t("hero.contact")}
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href={RESUME_URL} download variant="outline">
              <Download className="h-5 w-5" />
              {t("hero.downloadCV")}
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3">
            <span className="text-sm text-muted-foreground">
              {t("hero.followMe")}
            </span>
            <SocialLinks />
          </div>
        </div>

        {/* Portrait, with its drafting lines carried out to the page edge */}
        <div className="rise group relative mx-auto w-full max-w-md lg:max-w-none">
          <span className="draft-line -left-5 top-0 h-px w-[100vw] lg:-left-16" />
          <span className="draft-line -left-5 bottom-0 h-px w-[100vw] lg:-left-16" />
          <span className="draft-line left-0 top-0 h-[calc(100%+4rem)] lg:-top-12 lg:h-[calc(100%+8rem)] w-px" />
          <span className="draft-line right-0 top-0 h-[calc(100%+4rem)] lg:-top-12 lg:h-[calc(100%+8rem)] w-px" />

          <div className="portrait-sheet">
            <img
              src="/images/portrait-1000.webp"
              srcSet="/images/portrait-560.webp 560w, /images/portrait-1000.webp 1000w"
              sizes="(min-width: 1024px) 540px, (min-width: 490px) 448px, 90vw"
              width="1000"
              height="1250"
              alt="Lihuo Hor"
              fetchPriority="high"
              className="h-auto w-full"
            />
          </div>

          <span className="cross -left-3 -top-3" />
          <span className="cross -right-3 -top-3" />
          <span className="cross -bottom-3 -left-3" />
          <span className="cross -bottom-3 -right-3" />

          <div className="absolute inset-x-0 top-full flex items-center justify-between gap-4 px-4 pt-4 text-sm">
            <span className="flex items-center gap-2 font-semibold">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {t("hero.available")}
            </span>
            <span className="text-muted-foreground">
              <strong className="text-foreground">1+</strong>{" "}
              {t("hero.yearsExp")}
            </span>
          </div>
        </div>
      </div>

      <div className="shell pt-28 lg:pt-32">
        <div className="reveal mb-8 grid gap-4 md:grid-cols-2 md:items-end">
          <h2 className="text-3xl sm:text-4xl">{t("hero.technologies")}</h2>
          <p className="text-muted-foreground">{t("hero.skills.description")}</p>
        </div>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4 lg:grid-cols-5">
          {skills.map(({ name, image, icon: Icon }) => (
            <li
              key={name}
              className="group flex min-h-16 items-center gap-3 bg-background px-3 py-3 text-sm font-medium transition-colors hover:bg-surface sm:px-4 sm:text-[15px]"
            >
              <span className="lift flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-[#c23c08]">
                {image ? (
                  <img src={image} alt="" className="h-6 w-6 object-contain" />
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </span>
              <span className="min-w-0">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
