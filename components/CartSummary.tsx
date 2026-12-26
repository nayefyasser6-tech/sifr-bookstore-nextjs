"use client";

import { money } from "@/lib/books";
import { totals, useStore } from "./store";

export default function CartSummary({ showCoupon = true }: { showCoupon?: boolean }) {
  const { t, subtotal, coupon } = useStore();
  const { discount, shipping, total, afterDiscount } = totals(subtotal, coupon);
  const away = Math.max(0, 50 - afterDiscount);
  const pct = Math.min(100, (afterDiscount / 50) * 100);
  return (
    <div>
      {showCoupon && subtotal > 0 && (
        <div className="ship-progress">
          <div className="ship-bar"><span style={{ width: `${pct}%` }} /></div>
          <small>{away > 0 ? `${money(away)} ${t.freeShipAway}` : `🎉 ${t.freeShipGot}`}</small>
        </div>
      )}
      <div className="totals">
        <div><span>{t.subtotal}</span><span>{money(subtotal)}</span></div>
        {coupon && <div className="disc"><span>{t.discount}</span><span>−{money(discount)}</span></div>}
        <div><span>{t.shipping}</span><span>{shipping === 0 ? t.free : money(shipping)}</span></div>
        <div className="grand"><span>{t.total}</span><span>{money(total)}</span></div>
      </div>
    </div>
  );
}
