import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ContentGallery } from "@/components/ui/content-gallery";
import { RetainingWallImages } from "@/components/ui/retaining-wall-images";
import { siteData } from "@/data/site-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return siteData.businesses.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const business = siteData.businesses.find((item) => item.slug === slug);
  return business ? { title: business.title, description: business.overview.join(" "), alternates: { canonical: `/business/${slug}` } } : {};
}

export default async function BusinessDetailPage({ params }: Props) {
  const { slug } = await params;
  const business = siteData.businesses.find((item) => item.slug === slug);
  if (!business) notFound();
  const usesPlaceholders = business.detailPresentation === "placeholders";
  const isImageOnlyGallery = business.detailPresentation === "gallery";
  const showColorExamples = slug === "tor-self-supporting-wall" || slug === "cut-slope-wall";
  const colorExamples = [
    { id: "color-example-1", title: "컬러 옹벽 예제 1", step: "컬러 옹벽 예제 1", description: "", alt: "컬러 옹벽 예제 1", src: "/images/business/retaining_wall_sample_1.png", width: 3562, height: 1766 },
    { id: "color-example-2", title: "컬러 옹벽 예제 2", step: "컬러 옹벽 예제 2", description: "", alt: "컬러 옹벽 예제 2", src: "/images/business/retaining_wall_sample_2.png", width: 1774, height: 887 },
    { id: "color-example-3", title: "컬러 옹벽 예제 3", step: "컬러 옹벽 예제 3", description: "", alt: "컬러 옹벽 예제 3", src: "/images/business/retaining_wall_sample_3.png", width: 3562, height: 1766 },
  ];
  return <><Header /><main id="main-content"><section className="bg-[var(--navy-950)] pb-16 pt-32 text-white"><div className="container-shell"><Link href="/#business" className="focus-ring text-sm text-[var(--brand-gold-light)]">← 사업분야</Link><p className="mt-10 text-sm font-bold tracking-[.2em] text-[var(--brand-gold-light)]">{business.number} · BUSINESS</p><h1 className="mt-3 text-4xl font-bold sm:text-5xl">{business.title}</h1><div className="mt-8 max-w-3xl space-y-3 text-white/75">{business.overview.map((line) => <p key={line}>- {line}</p>)}</div></div></section><section className="section-space"><div className="container-shell">{!usesPlaceholders && (slug === "tor-self-supporting-wall" ? <RetainingWallImages src={business.media.src!} alt={business.media.alt} /> : <div className="relative aspect-[16/8] overflow-hidden bg-[var(--concrete-100)]"><Image src={business.media.src!} alt={business.media.alt} fill className="object-cover" priority /></div>)}<h2 className={`${usesPlaceholders ? "" : "mt-16"} text-3xl font-bold text-[var(--navy-950)]`}>{business.detailSectionTitle}</h2><div className="mt-8">{usesPlaceholders ? <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{business.detailImages.map((item) => <article key={item.id} className="bg-white p-6 shadow-[0_14px_40px_rgba(44,63,79,.08)]"><h3 className="text-xl font-bold text-[var(--navy-950)]">{item.step}</h3><div className="mt-6 aspect-[16/10] bg-[var(--concrete-100)]" aria-label={`${item.step} 사진 영역`} /></article>)}</div> : <ContentGallery variant="detail" items={business.detailImages} numbers={isImageOnlyGallery ? undefined : business.detailImages.map((_, index) => String(index + 1).padStart(2, "0"))} />}</div>{showColorExamples && <section className="mt-16"><h2 className="text-3xl font-bold text-[var(--navy-950)]">제품 옹벽 컬러 예제</h2><div className="mt-8"><ContentGallery variant="detail" items={colorExamples} /></div></section>}</div></section></main><Footer /></>;
}
