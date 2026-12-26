"use client";

import Link from "next/link";
import { useState } from "react";
import { BOOKS, CATEGORIES, ebookPrice, money } from "@/lib/books";
import { useStore } from "@/components/store";
import { BookCard, Cover, Reveal, Stars } from "@/components/ui";

export default function HomePage() {
  const { lang, t, addToCart } = useStore();
  const month = BOOKS[0];
  const featured = [...BOOKS].sort((a, b) => b.rating - a.rating).slice(0, 8);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const subscribe = () => {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMsg({ ok: true, text: t.newsOk });
      setEmail("");
    } else {
      setMsg({ ok: false, text: t.newsErr });
    }
  };

  return (
    <>
      <div className="hero">
        <div className="hero-arches" aria-hidden><span /><span /><span /></div>
        <div className="container hero-in">
          <div>
            <span className="eyebrow">{t.heroEyebrow}</span>
            <h1>{t.heroTitleA} <span className="hl">{t.heroTitleB}</span></h1>
            <p className="lead">{t.heroLead}</p>
            <div className="hero-cta">
              <Link href="/shop" className="btn btn-primary">📖 {t.browseBooks}</Link>
              <Link href="/category/fiction" className="btn btn-ghost">{t.classics}</Link>
            </div>
            <div className="hero-stats">
              <div><b>16</b><span>{t.statTitles}</span></div>
              <div><b>32k+</b><span>{t.statReaders}</span></div>
              <div><b>★ 4.8</b><span>{t.statRating}</span></div>
              <div><b>24h</b><span>{t.statShip}</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-shelf" aria-hidden>
              <span className="float-cover fc1"><Cover book={BOOKS[3]} size="mini" /></span>
              <span className="float-cover fc2"><Cover book={BOOKS[14]} size="mini" /></span>
              <span className="float-cover fc3"><Cover book={BOOKS[4]} size="mini" /></span>
            </div>
            <div className="month-card" data-label={t.bookOfMonth}>
              <Link href={`/book/${month.slug}`} aria-label={month.title[lang]}>
                <Cover book={month} />
              </Link>
              <div>
                <h3>{month.title[lang]}</h3>
                <div className="author">{month.author[lang]} · {month.year}</div>
                <Stars rating={month.rating} /> <b>{month.rating.toFixed(1)}</b>
                <span style={{ color: "var(--muted)" }}> ({month.reviewsCount.toLocaleString()} {t.reviews})</span>
                <p>{month.synopsis[lang]}</p>
                <div className="price-row">
                  <span className="price">{money(month.price)}</span>
                  <small>{t.paperback} · {t.ebook} {money(ebookPrice(month))}</small>
                </div>
                <div className="hero-cta" style={{ marginTop: 0 }}>
                  <button className="btn btn-primary btn-sm" onClick={() => addToCart(month)}>🛒 {t.buyNow}</button>
                  <Link href={`/book/${month.slug}`} className="btn btn-ghost btn-sm">{t.viewDetails}</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-ornament" aria-hidden>❦ ✦ ❦</div>
      </div>

      <div className="container">
        <nav className="cats" aria-label={t.categories}>
          {CATEGORIES.map((c) => (
            <Link key={c.key} href={`/category/${c.key}`} className="cat-card">
              <span className="ic">{c.icon}</span>
              {c.name[lang]}
              <small>{BOOKS.filter((b) => b.category === c.key).length} {t.titles}</small>
            </Link>
          ))}
        </nav>
      </div>

      <section>
        <div className="container">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="kicker">✦ SIFR</span>
                <h2>{t.featured}</h2>
                <p>{t.featuredSub}</p>
              </div>
              <Link href="/shop" className="btn btn-ghost btn-sm">{t.viewAll} →</Link>
            </div>
          </Reveal>
          <div className="grid">
            {featured.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </div>
      </section>

      <section className="alt-band">
        <div className="container">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="kicker">✦ SIFR</span>
                <h2>{t.whyUs}</h2>
                <p>{t.whyUsSub}</p>
              </div>
            </div>
          </Reveal>
          <div className="features">
            {[
              ["🎁", t.f1t, t.f1p], ["⚡", t.f2t, t.f2p], ["🚚", t.f3t, t.f3p], ["↩️", t.f4t, t.f4p],
            ].map(([ic, title, body]) => (
              <Reveal key={title}>
                <div className="feature"><span className="ic">{ic}</span><h3>{title}</h3><p>{body}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal>
            <div className="sec-head">
              <div>
                <span className="kicker">✦ SIFR</span>
                <h2>{t.readersSay}</h2>
              </div>
            </div>
          </Reveal>
          <div className="testis">
            {[
              [t.t1, t.t1n, t.t1c], [t.t2, t.t2n, t.t2c], [t.t3, t.t3n, t.t3c],
            ].map(([text, name, city]) => (
              <Reveal key={name}>
                <div className="testi">
                  <span className="q">“</span>
                  <Stars rating={5} />
                  <p style={{ marginTop: 10 }}>{text}</p>
                  <div className="who">
                    <span className="avatar">{name.charAt(0)}</span>
                    <span><b>{name}</b><small>{city}</small></span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="newsletter" style={{ marginTop: 44 }}>
              <div>
                <h2>{t.newsTitle}</h2>
                <p>{t.newsSub}</p>
              </div>
              <div>
                <div className="news-form">
                  <input
                    type="email" value={email} placeholder={t.emailPh} aria-label={t.emailPh}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && subscribe()}
                  />
                  <button className="btn btn-primary" onClick={subscribe}>{t.subscribe}</button>
                </div>
                {msg && <div className={`form-msg ${msg.ok ? "ok" : "err"}`}>{msg.text}</div>}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
