import { Phrases } from "@/components/Phrases";

export const SectionHeading = ({ label, title1, title2, description }) => (
  <div className="reveal mb-10 max-w-3xl md:mb-14">
    <p className="mb-3 font-semibold text-primary">{label}</p>
    <h2 className="text-3xl sm:text-4xl lg:text-5xl">
      <Phrases parts={[title1, title2]} />
    </h2>
    {description && (
      <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">
        {description}
      </p>
    )}
  </div>
);
