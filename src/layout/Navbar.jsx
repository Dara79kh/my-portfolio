import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const navLinks = ["stack", "about", "projects", "experience", "testimonials", "faq"];

const ThemeToggle = ({ theme, onToggle }) => {
  const label = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-surface hover:text-primary"
    >
      <Icon size={20} />
    </button>
  );
};

export const Navbar = () => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const progressRef = useRef(null);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const range = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current.style.transform = `scaleX(${range > 0 ? Math.min(window.scrollY / range, 1) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#08191d" : "#ffffff");
  }, [theme]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled || isMenuOpen
          ? "border-border bg-background"
          : "border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="shell flex h-16 items-center justify-between gap-4"
      >
        <a
          href="#top"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight"
        >
          Lihuo<span className="text-primary">.</span>
        </a>

        <div className="hidden items-center lg:flex">
          {navLinks.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="underline-draw mx-3 whitespace-nowrap xl:mx-4 py-2 text-[15px] font-medium text-muted-foreground hover:text-foreground"
            >
              {t(`nav.${id}`)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle
            theme={theme}
            onToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
          />
          <LanguageSwitcher />
          <Button href="#contact" size="sm" className="max-lg:hidden">
            {t("nav.contact")}
          </Button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-surface lg:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-border bg-background lg:hidden"
        >
          <div className="shell flex flex-col py-4">
            {navLinks.map((id, index) => (
              <a
                key={id}
                style={{ "--i": index }}
                href={`#${id}`}
                onClick={closeMenu}
                className="rise border-b border-border py-3.5 text-lg font-medium"
              >
                {t(`nav.${id}`)}
              </a>
            ))}
            <Button href="#contact" onClick={closeMenu} className="mt-5">
              {t("nav.contact")}
            </Button>
          </div>
        </div>
      )}
      <span
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary [transform:scaleX(0)]"
      />
    </header>
  );
};
