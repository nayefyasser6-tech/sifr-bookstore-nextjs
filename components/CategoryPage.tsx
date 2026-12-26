"use client";

import Link from "next/link";
import { BOOKS, CATEGORIES, type CategoryKey } from "@/lib/books";
import { useStore } from "./store";
import { BookCard, PageHero } from "./ui";

export default function CategoryPage({ slug }: { slug: CategoryKey }) {
  const { lang, t } = useStore();
  const cat = CATEGORIES.find((c) => c.key === slug)!;
  const books = BOOKS.filter((b) => b.category === slug);
  return (
    <>
      <PageHero title={`${cat.icon} ${cat.name[lang]}`} sub={cat.blurb[lang]} crumb={cat.name[lang]} />
      <section style={{ paddingTop: 30 }}>
        <div className="container">
          <div className="chip-row">
            <Link href="/categories" className="chip">{t.allCats}</Link>
            {CATEGORIES.map((c) => (
              <Link key={c.key} href={`/category/${c.key}`} className={`chip${c.key === slug ? " on" : ""}`}>
                {c.icon} {c.name[lang]}
              </Link>
            ))}
          </div>
          <p className="results-note">{books.length} {t.titles}</p>
          <div className="grid">
            {books.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </div>
      </section>
    </>
  );
}
