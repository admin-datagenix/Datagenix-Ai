import Image from "next/image";
import ProductVisual from "./ProductVisual";

export default function MediaFrame({
  image,
  visual,
  alt,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  fit = "cover",
  className = "",
  imageClassName = "",
  priority = false,
}) {
  return (
    <div className={`relative overflow-hidden ${fit === "contain" ? "bg-[#f5f3ff]" : "bg-[#1e1b4b]"} ${className}`}>
      {visual ? (
        <ProductVisual type={visual} />
      ) : (
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`${fit === "contain" ? "object-contain p-4" : "object-cover"} ${imageClassName}`}
        />
      )}
    </div>
  );
}