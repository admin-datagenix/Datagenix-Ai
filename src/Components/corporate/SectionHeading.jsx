import { WaveEyebrow } from "./SectionWave";

/** Small section label — logo purple on light sections, logo cyan on dark (e.g. Client Testimonials). */
export function Eyebrow({ children, dark = false, className = "" }) {
  return (
    <span
      className={`inline-flex max-w-full flex-wrap items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.12em] sm:gap-2.5 sm:text-sm sm:tracking-[0.16em] ${
        dark ? "text-[var(--corp-cyan)]" : "text-[var(--corp-purple-600)]"
      } ${className}`}
    >
      <WaveEyebrow />
      {children}
    </span>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  singleLineTitle = false,
  as: Heading = "h2",
  className = "",
}) {
  const centered = align === "center";

  return (
    <div
      className={`flex max-w-5xl flex-col gap-3 ${
        centered ? "mx-auto items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {eyebrow ? <Eyebrow dark={dark}>{eyebrow}</Eyebrow> : null}
      <Heading
        className={`font-bold leading-[1.12] tracking-[-0.02em] text-[#1e1b4b] ${
          dark ? "!text-white" : ""
        } ${
          singleLineTitle
            ? "max-w-4xl text-balance text-xl sm:text-2xl md:text-3xl lg:text-[2.15rem] xl:text-[2.4rem]"
            : "text-balance text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem]"
        }`}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={`max-w-2xl text-lg leading-relaxed ${
            dark ? "text-[#d4c4f0]" : "text-[#5b5675]"
          } ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}