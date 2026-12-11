import Image from "@/components/ui/LoadingImage";

export function ProjectPreviewStrip({
  images,
  label,
  captions,
}: {
  images: string[];
  label: string;
  captions?: string[];
}) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-3 gap-2 p-3">
      {images.map((src, index) => (
        <a
          key={src}
          href={src}
          aria-label={`${label} · ${captions?.[index] ?? index + 1}`}
          className="group min-w-0"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-slate-200 bg-slate-50 group-hover:border-blue-400">
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1152px) 175px, (min-width: 768px) 16vw, 30vw"
              className="object-cover object-top"
            />
          </div>
          {captions?.[index] && (
            <span className="mt-1.5 block text-sm text-slate-600">
              {captions[index]}
            </span>
          )}
        </a>
      ))}
    </div>
  );
}
