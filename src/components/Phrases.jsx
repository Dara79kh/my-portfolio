import { Fragment } from "react";
import { useTranslation } from "react-i18next";

// Joins translated fragments into one heading. Chinese uses no spaces, so it
// gets invisible break points instead, which keeps words whole when wrapping.
export const Phrases = ({ parts }) => {
  const { i18n } = useTranslation();
  const separator = i18n.language === "zh" ? <wbr /> : " ";

  return parts.filter(Boolean).map((part, index) => (
    <Fragment key={part}>
      {index > 0 && separator}
      {part}
    </Fragment>
  ));
};
