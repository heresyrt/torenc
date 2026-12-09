import Image from "next/image";

export function RetainingWallImages({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[16/8] w-full overflow-hidden bg-[var(--concrete-100)]">
        <Image src={src} alt={alt} fill sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" priority />
      </div>
      <div className="w-full bg-white">
        <Image src="/images/business/retaining_wall.png" alt="TOR 자립식 옹벽 구조 도면" width={1899} height={828} className="h-auto w-full" unoptimized />
      </div>
    </div>
  );
}
