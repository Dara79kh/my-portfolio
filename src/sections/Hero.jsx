import { Fragment } from "react";
import { ArrowRight, Download } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { SocialLinks } from "@/components/SocialLinks";
import { RESUME_URL } from "@/data";

// Paint drops that run down the drips already in the portrait (x, y in %).
const drops = [
  { x: 17.2, y: 82 },
  { x: 64.3, y: 90 },
  { x: 75, y: 83 },
  { x: 86.8, y: 74 },
];

// Chinese has no spaces, so its phrases move as whole units.
const splitTitle = (parts, language) =>
  language === "zh"
    ? parts.filter(Boolean)
    : parts.join(" ").split(" ").filter(Boolean);

// The portrait leans gently towards the cursor. Touch screens skip this.
const trackPointer = (event) => {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  const { style } = event.currentTarget;
  style.setProperty("--px", (event.clientX - box.left) / box.width - 0.5);
  style.setProperty("--py", (event.clientY - box.top) / box.height - 0.5);
};

const resetPointer = ({ currentTarget: { style } }) => {
  style.setProperty("--px", 0);
  style.setProperty("--py", 0);
};

export const Hero = () => {
  const { t, i18n } = useTranslation();
  const words = splitTitle(
    [1, 2, 3, "To", 4].map((n) => t(`hero.title${n}`)),
    i18n.language,
  );

  return (
    <section id="top" className="live relative overflow-x-clip pb-20 pt-24 lg:pb-24 lg:pt-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div className="lg:py-8">
          <p className="rise mb-5 font-semibold text-primary">{t("hero.badge")}</p>

          <h1 className="text-[clamp(2.25rem,9vw,3.25rem)] lg:text-[clamp(2.75rem,4.4vw,4rem)]">
            {words.map((word, index) => (
              <Fragment key={`${index}-${word}`}>
                {index > 0 && (i18n.language === "zh" ? <wbr /> : " ")}
                <span className="word" style={{ "--i": index }}>
                  {word}
                </span>
              </Fragment>
            ))}
          </h1>

          <p style={{ "--i": 5 }} className="rise mt-6 max-w-[60ch] text-muted-foreground md:text-lg">
            {t("hero.description")}
          </p>

          <div style={{ "--i": 7 }} className="rise mt-8 flex flex-wrap gap-3">
            <Button href="#contact">
              {t("hero.contact")}
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href={RESUME_URL} download variant="outline">
              <Download className="h-5 w-5" />
              {t("hero.downloadCV")}
            </Button>
          </div>

          <div style={{ "--i": 9 }} className="rise mt-7 flex flex-wrap items-center gap-x-3">
            <span className="text-sm text-muted-foreground">
              {t("hero.followMe")}
            </span>
            <SocialLinks />
          </div>
        </div>

        {/* Portrait, with its drafting lines carried out to the page edge */}
        <div
          onPointerMove={trackPointer}
          onPointerLeave={resetPointer}
          className="portrait group relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <span className="draft-line draft-x -left-5 top-0 h-px w-[100vw] lg:-left-16" />
          <span className="draft-line draft-x -left-5 bottom-0 h-px w-[100vw] lg:-left-16" />
          <span className="draft-line draft-y left-0 top-0 h-[calc(100%+4rem)] lg:-top-12 lg:h-[calc(100%+8rem)] w-px" />
          <span className="draft-line draft-y right-0 top-0 h-[calc(100%+4rem)] lg:-top-12 lg:h-[calc(100%+8rem)] w-px" />

          <div className="portrait-sheet">
            <img
              src="/images/portrait-1000.webp"
              srcSet="/images/portrait-560.webp 560w, /images/portrait-1000.webp 1000w"
              sizes="(min-width: 1024px) 540px, (min-width: 490px) 448px, 90vw"
              width="1000"
              height="1250"
              alt="Lihuo Hor"
              fetchPriority="high"
              className="portrait-ink h-auto w-full"
            />
            {drops.map(({ x, y }, index) => (
              <span
                key={x}
                className="drop"
                style={{ left: `${x}%`, top: `${y}%`, "--i": index }}
              />
            ))}
          </div>

          <span className="cross -left-3 -top-3" />
          <span className="cross -right-3 -top-3" />
          <span className="cross -bottom-3 -left-3" />
          <span className="cross -bottom-3 -right-3" />

          <div
            style={{ "--i": 11 }}
            className="rise absolute inset-x-0 top-full flex items-center justify-between gap-4 px-4 pt-4 text-sm"
          >
            <span className="flex items-center gap-2 font-semibold">
              <span className="beacon" />
              {t("hero.available")}
            </span>
            <span className="text-muted-foreground">
              <strong className="text-foreground">1+</strong>{" "}
              {t("hero.yearsExp")}
            </span>
          </div>
        </div>
      </div>

    </section>
  );
};
