import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOOKS, bookBySlug } from "@/lib/books";
import BookDetail from "@/components/BookDetail";

export function generateStaticParams() {
  return BOOKS.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const book = bookBySlug(params.slug);
  if (!book) return { title: "SIFR Books" };
  return {
    title: `${book.title.en} by ${book.author.en} — SIFR Books`,
    description: book.synopsis.en,
  };
}

export default function BookPage({ params }: { params: { slug: string } }) {
  const book = bookBySlug(params.slug);
  if (!book) notFound();
  return <BookDetail book={book} />;
}
