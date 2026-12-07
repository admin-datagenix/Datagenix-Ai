import Link from "next/link";
import Icon from "./Icon";

const VARIANTS = {
  primary: "btn-primary border-0 px-6 py-3.5 text-base",
  secondary:
    "bg-white text-[#1e1b4b] border border-[#e9e0f5] hover:border-[#9333ea]/45 hover:text-[#9333ea] text-base",
  outlineLight:
    "text-white border border-white/25 px-8 py-3.5 hover:bg-white/[0.06] hover:border-[#c084fc]/50 text-base",
  ghost: "text-[#9333ea] hover:text-[#7c3aed] px-0! py-0! text-base",
};

export default function Button({
  href,
  variant = "primary",
  arrow = false,
  className = "",
  children,
  ...rest
}) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-[-0.005em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9333ea] ${VARIANTS[variant]} ${className}`;

  const content = (
    <>
      {children}
      {arrow ? (
        <Icon
          name="arrowRight"
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}