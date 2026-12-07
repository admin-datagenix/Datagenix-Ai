import Image from "next/image";

const LOGO_SRC = "/Images/logo-removebg.png";

export default function Logo({ className = "h-8" }) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Datagenix"
      width={160}
      height={40}
      className={`w-auto object-contain object-left ${className}`}
      priority
    />
  );
}