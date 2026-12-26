"use client";

import Link from "next/link";
import { useState } from "react";
import { bookById, ebookPrice, money } from "@/lib/books";
import { useStore } from "@/components/store";
import CartSummary from "@/components/CartSummary";
import { Cover, PageHero } from "@/components/ui";

export default function CartPage() {
  const { lang, t, cart, setQty, removeItem, coupon, setCoupon } = useStore();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const applyCoupon = () => {
    const c = code.trim().toUpperCase();
    if (c === "WELCOME20" || code.trim() === "خصم20") {
      setCoupon(true);
      setMsg({ ok: true, text: t.couponOk });
    } else {
      setMsg({ ok: false, text: t.couponErr });
    }
  };

  return (
    <>
      <PageHero title={t.cartTitle} crumb={t.cart} />
      <section style={{ paddingTop: 36 }}>
        <div className="container">
          {cart.length === 0 ? (
            <div className="empty">
              <span className="big-ic">🛒</span>
              <h3>{t.cartEmpty}</h3>
              <p>{t.cartEmptySub}</p>
              <Link href="/shop" className="btn btn-primary">{t.browseBooks}</Link>
            </div>
          ) : (
            <div className="cart-grid">
              <div className="panel">
                {cart.map((item) => {
                  const book = bookById(item.id);
                  if (!book) return null;
                  const unit = item.format === "ebook" ? ebookPrice(book) : book.price;
                  return (
                    <div className="cart-item" key={`${item.id}-${item.format}`}>
                      <Link href={`/book/${book.slug}`} aria-label={book.title[lang]}>
                        <Cover book={book} size="mini" />
                      </Link>
                      <div>
                        <Link href={`/book/${book.slug}`}><h4>{book.title[lang]}</h4></Link>
                        <div className="fmt">{item.format === "ebook" ? `📱 ${t.ebook}` : `📕 ${t.paperback}`} · {book.author[lang]}</div>
                        <span className="qty">
                          <button onClick={() => setQty(item.id, item.format, item.qty - 1)} aria-label="−">−</button>
                          <b>{item.qty}</b>
                          <button onClick={() => setQty(item.id, item.format, Math.min(9, item.qty + 1))} aria-label="+">+</button>
                        </span>
                        <button className="remove-btn" onClick={() => removeItem(item.id, item.format)}>
                          {t.remove}
                        </button>
                      </div>
                      <b>{money(unit * item.qty)}</b>
                    </div>
                  );
                })}
                <Link href="/shop" className="back-link" style={{ display: "inline-block", marginTop: 16 }}>
                  {t.continueShopping}
                </Link>
              </div>

              <aside className="panel summary-panel">
                <h3 style={{ fontSize: 22, marginBottom: 14 }}>{t.orderSummary}</h3>
                <div className="coupon-row">
                  <input
                    value={code} placeholder={t.couponPh} aria-label={t.couponPh}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                  />
                  <button className="btn btn-ghost btn-sm" onClick={applyCoupon}>{t.apply}</button>
                </div>
                {msg && <div className={`coupon-msg ${msg.ok ? "ok" : "err"}`}>{msg.text}</div>}
                {coupon && !msg && <div className="coupon-msg ok">{t.couponOk}</div>}
                <CartSummary />
                <Link href="/checkout" className="btn btn-primary w-full">{t.proceedCheckout} →</Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
