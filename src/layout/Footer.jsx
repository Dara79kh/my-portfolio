import { useTranslation } from "react-i18next";
import { SocialLinks } from "@/components/SocialLinks";

const footerLinks = ["about", "projects", "experience", "contact"];

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="py-10">
      <div className="shell flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <a href="#top" className="text-xl font-bold tracking-tight">
            Lihuo<span className="text-primary">.</span>
          </a>
          <p className="mt-1 text-sm text-muted-foreground">
            © {new Date().getFullYear()} Lihuo Hor. {t("footer.copyright")}
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-6"
        >
          {footerLinks.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="underline-draw py-2.5 text-sm text-muted-foreground hover:text-foreground"
            >
              {t(`footer.${id}`)}
            </a>
          ))}
        </nav>

        <SocialLinks />
      </div>
    </footer>
  );
};
