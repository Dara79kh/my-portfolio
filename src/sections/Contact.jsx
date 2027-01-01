import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { Button } from "@/components/Button";
import { Phrases } from "@/components/Phrases";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useTranslation } from "react-i18next";

const contactInfo = [
  {
    icon: Mail,
    labelKey: "email",
    value: "lyhour.science.kh29@gmail.com",
    href: "mailto:lyhour.science.kh29@gmail.com",
  },
  {
    icon: Phone,
    labelKey: "phone",
    value: "+91 7208183895",
    href: "tel:+917208183895",
  },
  {
    icon: MapPin,
    labelKey: "location",
    value: "Mumbai, India",
    href: "https://www.google.com/maps/search/?api=1&query=Mumbai%2C+India",
    external: true,
  },
];

export const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const [submitStatus, setSubmitStatus] = useState({
    type: null, // "success" or "error"
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setSubmitStatus({
      type: null,
      message: "",
    });

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "EmailJS configuration is missing. Please check your environment variables.",
        );
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey,
      );

      setSubmitStatus({
        type: "success",
        message: t("contact.success"),
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);

      setSubmitStatus({
        type: "error",
        message: t("contact.error"),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (e) =>
    setFormData((data) => ({ ...data, [e.target.name]: e.target.value }));

  const isSuccess = submitStatus.type === "success";
  const StatusIcon = isSuccess ? CheckCircle : AlertCircle;

  return (
    <section id="contact" className="section band text-band-foreground">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <p className="mb-3 font-semibold">{t("contact.label")}</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl">
            <Phrases parts={[t("contact.title1"), t("contact.title2")]} />
          </h2>
          <p className="mt-5 max-w-[52ch] md:text-lg">
            {t("contact.description")}
          </p>

          <ul className="mt-8 border-b border-white/35">
            {contactInfo.map(({ icon: Icon, labelKey, value, href, external }) => (
              <li key={labelKey} className="border-t border-white/35">
                <a
                  href={href}
                  {...(external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="flex items-center gap-4 py-4 underline-offset-4 outline-white hover:underline"
                >
                  <Icon className="h-6 w-6 shrink-0" strokeWidth={1.7} />
                  <span className="min-w-0">
                    <span className="block text-sm">
                      {t(`contact.${labelKey}`)}
                    </span>
                    <span className="block font-semibold [overflow-wrap:anywhere] sm:text-lg">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-lg font-semibold">
            {t("contact.availableTitle")}
          </p>
          <p className="mt-1 max-w-[52ch]">
            {t("contact.availableDescription")}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ "--i": 2 }}
          className="reveal space-y-5 self-start rounded-lg bg-background p-5 text-foreground sm:p-8"
        >
          <div>
            <label htmlFor="name" className="mb-2 block font-medium">
              {t("contact.name")}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder={t("contact.namePlaceholder")}
              value={formData.name}
              onChange={updateField}
              className="field"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block font-medium">
              {t("contact.email")}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder={t("contact.emailPlaceholder")}
              value={formData.email}
              onChange={updateField}
              className="field"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block font-medium">
              {t("contact.message")}
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder={t("contact.messagePlaceholder")}
              value={formData.message}
              onChange={updateField}
              className="field resize-y"
            />
          </div>

          <Button className="w-full" type="submit" disabled={isLoading}>
            {t(isLoading ? "contact.sending" : "contact.send")}
            {!isLoading && <Send className="h-5 w-5" />}
          </Button>

          <div role="status">
            {submitStatus.type && (
              <p className="flex items-center gap-3 rounded-lg bg-surface p-4 text-[15px]">
                <StatusIcon
                  className={`h-5 w-5 shrink-0 ${
                    isSuccess ? "text-green-600" : "text-red-500"
                  }`}
                />
                {submitStatus.message}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};
