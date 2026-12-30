const variants = {
  primary: "btn-primary",
  outline: "",
};

const sizes = {
  sm: "min-h-10 px-4 text-sm",
  default: "min-h-12 px-6 text-base",
};

// Renders a link when `href` is given, otherwise a real button.
export const Button = ({
  className = "",
  size = "default",
  variant = "primary",
  href,
  type = "button",
  children,
  ...props
}) => {
  const classes = `btn trace inline-flex items-center justify-center gap-2 rounded-lg font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`;

  return href ? (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  ) : (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};
