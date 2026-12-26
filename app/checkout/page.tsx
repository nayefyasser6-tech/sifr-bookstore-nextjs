"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { bookById, ebookPrice, money } from "@/lib/books";
import { totals, useStore } from "@/components/store";
import CartSummary from "@/components/CartSummary";
import { PageHero } from "@/components/ui";

interface PlacedOrder {
  no: string;
  lines: { title: string; format: string; qty: number; amount: number }[];
  discount: number;
  shipping: number;
  total: number;
}

export default function CheckoutPage() {
  const { lang, t, cart, subtotal, coupon, clearCart, user } = useStore();
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "" });
  const [pay, setPay] = useState<"card" | "cod">("card");
  const [err, setErr] = useState("");
  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  useEffect(() => {
    if (user) setForm((f) => (f.name ? f : { ...f, name: user.name }));
  }, [user]);

  const placeOrder = () => {
    if (!form.name.trim() || form.phone.trim().length < 7 || !form.city.trim() || !form.address.trim()) {
      setErr(t.checkoutErr);
      return;
    }
    const { discount, shipping, total } = totals(subtotal, coupon);
    setOrder({
      no: `SFR-${Math.floor(100000 + Math.random() * 900000)}`,
      lines: cart.map((i) => {
        const b = bookById(i.id)!;
        const unit = i.format === "ebook" ? ebookPrice(b) : b.price;
        return {
          title: b.title[lang],
          format: i.format === "ebook" ? t.ebook : t.paperback,
          qty: i.qty,
          amount: unit * i.qty,
        };
      }),
      discount, shipping, total,
    });
    clearCart();
  };

  if (order) {
    return (
      <>
        <PageHero title={t.successTitle} crumb={t.checkout} />
        <section style={{ paddingTop: 36 }}>
          <div className="container" style={{ maxWidth: 680 }}>
            <div className="panel success">
              <span className="check">✓</span>
              <h2 style={{ fontSize: 30 }}>{t.successTitle}</h2>
              <p style={{ color: "var(--muted)" }}>{t.successSub}</p>
              <div className="order-no">{t.orderNo}: {order.no}</div>
              <div className="invoice">
                {order.lines.map((l, i) => (
                  <div key={i}>
                    <span>{l.title} · {l.format} × {l.qty}</span>
                    <span>{money(l.amount)}</span>
                  </div>
                ))}
                {order.discount > 0 && (
                  <div><span>{t.discount}</span><span>−{money(order.discount)}</span></div>
                )}
                <div>
                  <span>{t.shipping}</span>
                  <span>{order.shipping === 0 ? t.free : money(order.shipping)}</span>
                </div>
                <div className="grand"><span>{t.total}</span><span>{money(order.total)}</span></div>
              </div>
              <div className="hero-cta" style={{ justifyContent: "center" }}>
                <Link href="/" className="btn btn-primary">{t.backHome}</Link>
                <Link href="/shop" className="btn btn-ghost">{t.keepBrowsing}</Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero title={t.checkoutTitle} sub={t.checkoutSub} crumb={t.checkout} />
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
                {user ? (
                  <p style={{ marginBottom: 18, fontWeight: 700 }}>👤 {user.name} · {user.email}</p>
                ) : (
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 20 }}>
                    <Link href="/login?next=/checkout" className="btn btn-ghost btn-sm">👤 {t.login}</Link>
                    <span style={{ color: "var(--muted)", fontWeight: 700 }}>{t.orWord} · {t.guestTitle}</span>
                  </div>
                )}
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="fn">{t.fullName}</label>
                    <input id="fn" value={form.name} onChange={set("name")} autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="fp">{t.phoneLabel}</label>
                    <input id="fp" value={form.phone} onChange={set("phone")} autoComplete="tel" inputMode="tel" />
                  </div>
                  <div className="field">
                    <label htmlFor="fc">{t.city}</label>
                    <input id="fc" value={form.city} onChange={set("city")} autoComplete="address-level2" />
                  </div>
                  <div className="field">
                    <label htmlFor="fa">{t.addressLabel}</label>
                    <input id="fa" value={form.address} onChange={set("address")} autoComplete="street-address" />
                  </div>
                </div>
                <h3 style={{ margin: "22px 0 10px" }}>{t.payCard} / {t.payCod}</h3>
                <div className="pay-row">
                  <button className={`format-btn${pay === "card" ? " on" : ""}`} onClick={() => setPay("card")}>
                    <b>💳 {t.payCard}</b><span>{t.payCardNote}</span>
                  </button>
                  <button className={`format-btn${pay === "cod" ? " on" : ""}`} onClick={() => setPay("cod")}>
                    <b>💵 {t.payCod}</b><span>{t.payCodNote}</span>
                  </button>
                </div>
                {err && <div className="coupon-msg err" style={{ marginTop: 14 }}>{err}</div>}
                <button className="btn btn-primary w-full" style={{ marginTop: 20 }} onClick={placeOrder}>
                  ✓ {t.placeOrder}
                </button>
                <Link href="/cart" className="back-link" style={{ display: "inline-block", marginTop: 14 }}>
                  {t.cartTitle}
                </Link>
              </div>
              <aside className="panel summary-panel">
                <h3 style={{ fontSize: 22, marginBottom: 14 }}>{t.orderSummary}</h3>
                {cart.map((i) => {
                  const b = bookById(i.id);
                  if (!b) return null;
                  const unit = i.format === "ebook" ? ebookPrice(b) : b.price;
                  return (
                    <div key={`${i.id}-${i.format}`} className="summary-line">
                      <span>{b.title[lang]} · {i.format === "ebook" ? t.ebook : t.paperback} × {i.qty}</span>
                      <b>{money(unit * i.qty)}</b>
                    </div>
                  );
                })}
                <div style={{ marginTop: 14 }}>
                  <CartSummary showCoupon={false} />
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
