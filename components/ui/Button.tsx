"use client";

type ButtonVariant = "fill" | "outline" | "hot";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  asChild?: boolean;
}

type ButtonOwnProps = ButtonBaseProps & {
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  form?: string;
  formAction?: string;
  formEncType?: string;
  formMethod?: string;
  formNoValidate?: boolean;
  formTarget?: string;
  name?: string;
  value?: string;
  tabIndex?: number;
};

function ButtonBase({
  variant = "fill",
  className,
  children,
  href,
  asChild,
  ...props
}: ButtonOwnProps) {
  const base =
    "btn-acid min-w-fit text-center select-none disabled:opacity-50 disabled:pointer-events-none";
  const variantClasses: Record<ButtonVariant, string> = {
    fill: "btn-fill-acid",
    outline: "btn-outline-acid",
    hot: "btn-hot-acid",
  };

  const Tag: React.ElementType = href || asChild ? "a" : "button";

  return (
    <Tag
      className={[base, variantClasses[variant], className].filter(Boolean).join(" ")}
      {...(href ? { href } : {})}
      {...props}
    >
      {children}
    </Tag>
  );
}

ButtonBase.displayName = "Button";

export { ButtonBase as Button };
export type { ButtonVariant };
