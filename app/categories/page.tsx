"use client";

import Link from "next/link";
import { BOOKS, CATEGORIES } from "@/lib/books";
import { useStore } from "@/components/store";
import { Cover, PageHero, Reveal } from "@/components/ui";

export default function CategoriesPage() {
  const { lang, t } = useStore();
  return (
    <>
      <PageHero title={t.catTitle} sub={t.catSub} crumb={t.categories} />
      <section style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => {
              const books = BOOKS.filter((b) => b.category === c.key);
              return (
                <Reveal key={c.key}>
                  <Link href={`/category/${c.key}`} className="cat-big">
                    <div className="cat-covers" aria-hidden>
                      {books.slice(0, 3).map((b) => <Cover key={b.id} book={b} size="mini" />)}
                    </div>
                    <span className="cat-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    <h3>{c.name[lang]}</h3>
                    <p>{c.blurb[lang]}</p>
                    <span className="cat-count">{books.length} {t.titles} · {t.explore} →</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
