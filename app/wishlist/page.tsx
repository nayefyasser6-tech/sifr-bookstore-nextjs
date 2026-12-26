"use client";

import Link from "next/link";
import { bookById } from "@/lib/books";
import { useStore } from "@/components/store";
import { BookCard, PageHero } from "@/components/ui";

export default function WishlistPage() {
  const { t, wishlist } = useStore();
  const books = wishlist.map(bookById).filter((b) => b !== undefined);
  return (
    <>
      <PageHero title={t.wishlistTitle} crumb={t.wishlist} />
      <section style={{ paddingTop: 36 }}>
        <div className="container">
          {books.length === 0 ? (
            <div className="empty">
              <span className="big-ic">♡</span>
              <h3>{t.wishlistEmpty}</h3>
              <p>{t.wishlistEmptySub}</p>
              <Link href="/shop" className="btn btn-primary">{t.browseBooks}</Link>
            </div>
          ) : (
            <div className="grid">
              {books.map((b) => <BookCard key={b.id} book={b} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
