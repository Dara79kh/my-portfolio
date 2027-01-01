import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { GITHUB_URL } from "@/data";

// `link` is optional: leave it out until a project has a public demo.
// `github` can point to a specific repository once it is public.
const projects = [
  {
    key: "salon",
    image: "project-salon",
    tags: [
      "React",
      "Java",
      "Spring Boot",
      "Microservices",
      "Docker",
      "PostgreSQL",
    ],
    github: GITHUB_URL,
  },
  {
    key: "ecommerce",
    image: "project-ecommerce",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    link: "https://food-delivery-phi-pink.vercel.app/",
    github: GITHUB_URL,
  },
  {
    key: "khmerbiz",
    image: "project-squarecg",
    tags: ["React", "AI", "JavaScript", "API Integration", "Database"],
    link: "https://square-cg.vercel.app/",
    github: GITHUB_URL,
  },
  {
    key: "portfolio",
    image: "project-portfolio",
    tags: ["React", "Tailwind CSS", "JavaScript", "Responsive Design"],
    link: "https://lihuohor-portfolio.vercel.app/",
    github: GITHUB_URL,
  },
];

const external = { target: "_blank", rel: "noopener noreferrer" };

export const Projects = () => {
  const { t } = useTranslation();

  return (
    <section id="projects" className="section section-tint">
      <div className="shell">
        <SectionHeading
          label={t("projects.label")}
          title1={t("projects.title1")}
          title2={t("projects.title2")}
          description={t("projects.description")}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => {
            const title = t(`projects.items.${project.key}.title`);

            return (
              <article
                key={project.key}
                style={{ "--i": index % 2 }}
                className="reveal trace spot group flex flex-col overflow-hidden rounded-lg bg-card"
              >
                <div className="aspect-[2/1] overflow-hidden border-b border-border">
                  <img
                    src={`/images/${project.image}-1280.webp`}
                    srcSet={`/images/${project.image}-640.webp 640w, /images/${project.image}-1280.webp 1280w`}
                    sizes="(min-width: 1248px) 590px, (min-width: 768px) 48vw, 92vw"
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="unveil h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
                  <p className="mt-3 text-[15px] text-muted-foreground">
                    {t(`projects.items.${project.key}.description`)}
                  </p>
                  <ul className="mb-6 mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-surface px-2.5 py-1 text-[13px] font-medium"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-3">
                    {project.link && (
                      <Button href={project.link} size="sm" {...external}>
                        {t("projects.live")}
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      href={project.github}
                      size="sm"
                      variant="outline"
                      {...external}
                    >
                      <FaGithub className="h-4 w-4" />
                      GitHub
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10">
          <Button
            href={`${GITHUB_URL}?tab=repositories`}
            variant="outline"
            {...external}
          >
            {t("projects.viewAll")}
            <ArrowUpRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
