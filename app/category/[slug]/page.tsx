import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, type CategoryKey } from "@/lib/books";
import CategoryPage from "@/components/CategoryPage";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.key }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const cat = CATEGORIES.find((c) => c.key === params.slug);
  return { title: cat ? `${cat.name.en} — SIFR Books` : "SIFR Books" };
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!CATEGORIES.some((c) => c.key === params.slug)) notFound();
  return <CategoryPage slug={params.slug as CategoryKey} />;
}
