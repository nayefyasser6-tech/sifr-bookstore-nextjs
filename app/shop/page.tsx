"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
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
  const qParam = params.get("q");
  useEffect(() => { if (qParam !== null) setQuery(qParam); }, [qParam]);
  const [cat, setCat] = useState<CategoryKey | "all">(
    initialCat && CATEGORIES.some((c) => c.key === initialCat) ? initialCat : "all"
  );
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(40);
  const [draftMin, setDraftMin] = useState("");
  const [draftMax, setDraftMax] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<Sort>(
    initialSort && ["new", "rating", "priceAsc", "priceDesc"].includes(initialSort) ? initialSort : "rating"
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BOOKS.filter((b) => {
      if (cat !== "all" && b.category !== cat) return false;
      if (b.price < minPrice || b.price > maxPrice) return false;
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
  }, [query, cat, minPrice, maxPrice, minRating, sort]);

  const clear = () => { setQuery(""); setCat("all"); setMinPrice(0); setMaxPrice(40); setDraftMin(""); setDraftMax(""); setMinRating(0); setSort("rating"); };
  const applyPrice = () => { const lo = draftMin === "" ? 0 : Math.max(0, Number(draftMin) || 0); const hi = draftMax === "" ? 40 : Math.max(lo, Number(draftMax) || 40); setMinPrice(lo); setMaxPrice(hi); };

  return (
    <>
      <PageHero title={t.shopTitle} sub={t.shopSub} crumb={t.shop} />
      <section style={{ paddingTop: 34 }}>
        <div className="container">
          <div className="toolbar">
            <div className="field">
              <label htmlFor="q">{t.search}</label>
              <div className="search-wrap">
                <span aria-hidden>⌕</span>
                <input id="q" value={query} placeholder={t.searchPh} onChange={(e) => setQuery(e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="cat">{t.category}</label>
              <select id="cat" value={cat} onChange={(e) => setCat(e.target.value as CategoryKey | "all")}>
                <option value="all">{t.allCats}</option>
                {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.name[lang]}</option>)}
              </select>
            </div>
            <div className="field price-field">
              <label htmlFor="price-min">{t.priceRange}</label>
              <div className="price-inputs">
                <input id="price-min" type="number" min={0} inputMode="numeric" placeholder={t.from} value={draftMin}
                  onChange={(e) => setDraftMin(e.target.value)} onKeyDown={(e) => e.key === "Enter" && applyPrice()} />
                <span aria-hidden>–</span>
                <input id="price-max" type="number" min={0} inputMode="numeric" placeholder={t.to} value={draftMax} aria-label={t.maxPrice}
                  onChange={(e) => setDraftMax(e.target.value)} onKeyDown={(e) => e.key === "Enter" && applyPrice()} />
                <button type="button" className="price-apply" onClick={applyPrice}>{t.apply}</button>
              </div>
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
              <span className="big-ic" aria-hidden>✦</span>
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
