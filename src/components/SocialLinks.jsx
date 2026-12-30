import { socialLinks } from "@/data";

export const SocialLinks = () => (
  <ul className="flex items-center gap-1">
    {socialLinks.map(({ icon: Icon, href, label }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface hover:text-primary"
        >
          <Icon className="h-5 w-5" />
        </a>
      </li>
    ))}
  </ul>
);
