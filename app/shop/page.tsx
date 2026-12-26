"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BOOKS, CATEGORIES, type CategoryKey } from "@/lib/books";
import { useStore } from "@/components/store";
import { BookCard, PageHero } from "@/components/ui";

type Sort = "new" | "rating" | "priceAsc" | "priceDesc";

function ShopInner() {
  const { lang, t } = useStore();
  const params = useSearchParams();
  const initialCat = params.get("category") as CategoryKey | null;
  const initialSort = params.get("sort") as Sort | null;

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState<CategoryKey | "all">(
    initialCat && CATEGORIES.some((c) => c.key === initialCat) ? initialCat : "all"
  );
  const [maxPrice, setMaxPrice] = useState(40);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<Sort>(
    initialSort && ["new", "rating", "priceAsc", "priceDesc"].includes(initialSort) ? initialSort : "rating"
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BOOKS.filter((b) => {
      if (cat !== "all" && b.category !== cat) return false;
      if (b.price > maxPrice) return false;
      if (b.rating < minRating) return false;
      if (q) {
        const hay = `${b.title.en} ${b.title.ar} ${b.author.en} ${b.author.ar}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    switch (sort) {
      case "new": return list.sort((a, b) => b.year - a.year);
      case "priceAsc": return list.sort((a, b) => a.price - b.price);
      case "priceDesc": return list.sort((a, b) => b.price - a.price);
      default: return list.sort((a, b) => b.rating - a.rating);
    }
  }, [query, cat, maxPrice, minRating, sort]);

  const clear = () => { setQuery(""); setCat("all"); setMaxPrice(40); setMinRating(0); setSort("rating"); };

  return (
    <>
      <PageHero title={t.shopTitle} sub={t.shopSub} crumb={t.shop} />
      <section style={{ paddingTop: 34 }}>
        <div className="container">
          <div className="toolbar">
            <div className="field">
              <label htmlFor="q">{t.search}</label>
              <div className="search-wrap">
                <span>🔍</span>
                <input id="q" value={query} placeholder={t.searchPh} onChange={(e) => setQuery(e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="cat">{t.category}</label>
              <select id="cat" value={cat} onChange={(e) => setCat(e.target.value as CategoryKey | "all")}>
                <option value="all">{t.allCats}</option>
                {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.icon} {c.name[lang]}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="price">{t.maxPrice}: ${maxPrice}</label>
              <input id="price" type="range" min={10} max={40} step={1} value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))} />
            </div>
            <div className="field">
              <label htmlFor="rating">{t.minRating}</label>
              <select id="rating" value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}>
                <option value={0}>{t.anyRating}</option>
                <option value={4.6}>★ 4.6+</option>
                <option value={4.7}>★ 4.7+</option>
                <option value={4.8}>★ 4.8+</option>
                <option value={4.9}>★ 4.9</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="sort">{t.sortBy}</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="rating">{t.sortRating}</option>
                <option value="new">{t.sortNew}</option>
                <option value="priceAsc">{t.sortPriceAsc}</option>
                <option value="priceDesc">{t.sortPriceDesc}</option>
              </select>
            </div>
            <button className="clear-btn" onClick={clear}>{t.clearFilters}</button>
          </div>

          <p className="results-note">{results.length} {t.results}</p>

          {results.length === 0 ? (
            <div className="empty">
              <span className="big-ic">📭</span>
              <h3>{t.noResults}</h3>
              <p>{t.noResultsSub}</p>
              <button className="btn btn-primary" onClick={clear}>{t.clearFilters}</button>
            </div>
          ) : (
            <div className="grid">
              {results.map((b) => <BookCard key={b.id} book={b} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: 60 }}>…</div>}>
      <ShopInner />
    </Suspense>
  );
}
