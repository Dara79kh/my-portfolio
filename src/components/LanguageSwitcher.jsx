import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  GB as EnglandFlag,
  KH as CambodiaFlag,
  CN as ChinaFlag,
} from "country-flag-icons/react/3x2";

const languages = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    Flag: EnglandFlag,
  },
  {
    code: "km",
    name: "Khmer",
    nativeName: "ខ្មែរ",
    Flag: CambodiaFlag,
  },
  {
    code: "zh",
    name: "Chinese",
    nativeName: "中文",
    Flag: ChinaFlag,
  },
];

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) || languages[0];

  const CurrentFlag = currentLanguage.Flag;

  const changeLanguage = (languageCode) => {
    i18n.changeLanguage(languageCode);
    localStorage.setItem("portfolio-language", languageCode);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Language Selector Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          group
          flex h-10 items-center gap-2
          rounded-full
          border border-border
          bg-surface
          px-3
          text-foreground
          shadow-[0_3px_14px_rgba(0,0,0,0.08)]
          backdrop-blur-xl
          transition-all duration-300
          hover:border-primary/30
          hover:bg-primary/5
          hover:shadow-[0_5px_18px_rgba(79,140,255,0.12)]
        "
        aria-label="Change language"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span
          className="
            flex
            h-[20px]
            w-[30px]
            shrink-0
            overflow-hidden
            rounded-[3px]
            border border-border
            bg-surface
            shadow-[0_1px_5px_rgba(0,0,0,0.12)]
          "
        >
          <CurrentFlag
            title={currentLanguage.name}
            width={30}
            height={20}
            style={{
              width: "30px",
              height: "20px",
              minWidth: "30px",
              maxWidth: "none",
              display: "block",
            }}
          />
        </span>

        <span className="hidden text-[13px] font-medium leading-none sm:block">
          {currentLanguage.nativeName}
        </span>

        <ChevronDown
          size={13}
          strokeWidth={1.8}
          className={`text-muted-foreground transition-transform duration-300 ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      {/* Language Dropdown */}
      {isOpen && (
        <>
          {/* Outside Click Overlay */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          <div
            className="
              absolute
              right-0
              top-[calc(100%+8px)]
              z-50
              w-[240px]
              overflow-hidden
              rounded-[18px]
              border border-border
              bg-card
              p-2
              shadow-[0_16px_45px_rgba(0,0,0,0.15)]
              backdrop-blur-2xl
              animate-fade-in
            "
            role="menu"
            aria-label="Select language"
          >
            {/* Dropdown Heading */}
            <div className="px-3 pb-2 pt-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {i18n.t("language.title")}
              </p>
            </div>

            {/* Language Options */}
            <div className="space-y-1">
              {languages.map((language) => {
                const active = language.code === i18n.language;
                const Flag = language.Flag;

                return (
                  <button
                    key={language.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => changeLanguage(language.code)}
                    className={`
                      group/item
                      flex
                      min-h-[60px]
                      w-full
                      items-center
                      gap-3
                      rounded-[13px]
                      px-3
                      py-2.5
                      text-left
                      transition-all duration-200
                      ${
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-surface hover:text-foreground"
                      }
                    `}
                  >
                    {/* Country Flag */}
                    <span
                      className="
                        flex
                        h-[28px]
                        w-[42px]
                        shrink-0
                        items-center
                        justify-center
                        overflow-hidden
                        rounded-[4px]
                        border border-border
                        bg-surface
                        shadow-[0_2px_6px_rgba(0,0,0,0.10)]
                      "
                    >
                      <Flag
                        title={language.name}
                        width={42}
                        height={28}
                        style={{
                          width: "42px",
                          height: "28px",
                          minWidth: "42px",
                          minHeight: "28px",
                          maxWidth: "none",
                          display: "block",
                        }}
                      />
                    </span>

                    {/* Language Name */}
                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                      <span
                        className={`text-[14px] leading-5 ${
                          active ? "font-semibold" : "font-medium"
                        }`}
                      >
                        {language.nativeName}
                      </span>

                      <span className="text-[11px] leading-4 text-muted-foreground">
                        {language.name}
                      </span>
                    </div>

                    {/* Selected Indicator */}
                    <span
                      className={`
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        transition-all duration-200
                        ${active ? "bg-primary/10" : "bg-transparent"}
                      `}
                    >
                      {active && (
                        <Check
                          size={14}
                          strokeWidth={2.2}
                          className="text-primary"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
