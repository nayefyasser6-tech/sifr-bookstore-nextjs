"use client";

import Link from "next/link";
import { useState } from "react";
import { BOOKS, categoryName, ebookPrice, money, reviewsFor, type Book } from "@/lib/books";
import { useStore, type Format } from "./store";
import { BookCard, Cover, Stars } from "./ui";

export default function BookDetail({ book }: { book: Book }) {
  const { lang, t, addToCart, wishlist, toggleWish } = useStore();
  const [format, setFormat] = useState<Format>("paper");
  const [qty, setQty] = useState(1);
  const wished = wishlist.includes(book.id);
  const price = format === "ebook" ? ebookPrice(book) : book.price;
  const related = BOOKS.filter((b) => b.category === book.category && b.id !== book.id)
    .concat(BOOKS.filter((b) => b.category !== book.category))
    .slice(0, 4);

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">{t.homeCrumb}</Link><span aria-hidden>›</span>
            <Link href="/shop">{t.shop}</Link><span aria-hidden>›</span>
            <Link href={`/category/${book.category}`}>{categoryName(book.category, lang)}</Link>
            <span aria-hidden>›</span><span>{book.title[lang]}</span>
          </nav>
          <Link href="/shop" className="back-link">{t.backToShop}</Link>
        </div>
      </div>

      <section style={{ paddingTop: 30 }}>
        <div className="container">
          <div className="detail-grid">
            <div className="detail-cover">
              {book.badge && <span className="badge">{book.badge[lang]}</span>}
              <Cover book={book} size="big" />
            </div>
            <div>
              <span className="kicker">{categoryName(book.category, lang)}</span>
              <h1 className="detail-title">{book.title[lang]}</h1>
              <div className="author" style={{ fontSize: 18, color: "var(--muted)", fontWeight: 800 }}>
                {book.author[lang]}
              </div>
              <div className="meta" style={{ display: "flex", gap: 8, alignItems: "center", margin: "10px 0" }}>
                <Stars rating={book.rating} /><b>{book.rating.toFixed(1)}</b>
                <span style={{ color: "var(--muted)" }}>({book.reviewsCount.toLocaleString()} {t.reviews})</span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: 17 }}>{book.synopsis[lang]}</p>

              <div className="meta-grid">
                <div><b>{book.pages}</b><small>{t.pages}</small></div>
                <div><b>{book.year}</b><small>{t.year}</small></div>
                <div><b>{book.publisher[lang]}</b><small>{t.publisher}</small></div>
                <div><b>{categoryName(book.category, lang)}</b><small>{t.category}</small></div>
              </div>

              <h3 style={{ marginBottom: 4 }}>{t.chooseFormat}</h3>
              <div className="format-row">
                <button className={`format-btn${format === "paper" ? " on" : ""}`} onClick={() => setFormat("paper")}>
                  <b>📕 {t.paperback} · {money(book.price)}</b>
                  <span>{t.paperbackNote}</span>
                </button>
                <button className={`format-btn${format === "ebook" ? " on" : ""}`} onClick={() => setFormat("ebook")}>
                  <b>📱 {t.ebook} · {money(ebookPrice(book))}</b>
                  <span>{t.ebookNote}</span>
                </button>
              </div>

              <div className="quick-actions">
                <span className="qty" aria-label={t.quantity}>
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="−">−</button>
                  <b>{qty}</b>
                  <button onClick={() => setQty(Math.min(9, qty + 1))} aria-label="+">+</button>
                </span>
                <button className="btn btn-primary" onClick={() => addToCart(book, format, qty)}>
                  🛒 {t.addToCart} · {money(price * qty)}
                </button>
                <button
                  className={`btn btn-ghost${wished ? " wished" : ""}`}
                  onClick={() => toggleWish(book.id)}
                >{wished ? "♥" : "♡"} {t.wishlist}</button>
              </div>

              <div className="reviews">
                <h4>{t.readerReviews}</h4>
                {reviewsFor(book.id).map((r) => (
                  <div className="review" key={r.name.en}>
                    <div className="r-head"><b>{r.name[lang]}</b><Stars rating={r.stars} /></div>
                    <p>{r.text[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sec-head" style={{ marginTop: 64 }}>
            <div><span className="kicker">✦ SIFR</span><h2>{t.related}</h2></div>
            <Link href="/shop" className="btn btn-ghost btn-sm">{t.viewAll} →</Link>
          </div>
          <div className="grid">
            {related.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </div>
      </section>
    </>
  );
}
