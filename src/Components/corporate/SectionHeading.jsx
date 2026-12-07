import { WaveEyebrow } from "./SectionWave";

export function Eyebrow({ children, dark = false, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.14em] ${
        dark ? "text-[#22d3ee]" : "text-[#9333ea]"
      } ${className}`}
    >
      <WaveEyebrow dark={dark} />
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
            ? "text-2xl sm:text-3xl lg:text-[2.15rem] xl:text-[2.4rem] xl:whitespace-nowrap"
            : "text-3xl sm:text-4xl lg:text-[2.75rem] text-balance"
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