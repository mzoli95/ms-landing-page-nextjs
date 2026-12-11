import Image from "@/components/ui/LoadingImage";
import { cn } from "@/components/lib/utils";

export function EditorialImage({
  src,
  alt = "",
  className,
  sizes = "(min-width: 1152px) 480px, (min-width: 768px) 40vw, 100vw",
  fit = "cover",
}: {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  fit?: "cover" | "contain";
}) {
  return (
    <div
      className={cn(
        "relative isolate aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={fit === "contain" ? "object-contain" : "object-cover"}
      />
    </div>
  );
}
