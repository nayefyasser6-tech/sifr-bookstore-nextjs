"use client";

import Link from "next/link";
import { BOOKS } from "@/lib/books";
import { useStore } from "@/components/store";
import { Cover, PageHero, Reveal } from "@/components/ui";

export default function AboutPage() {
  const { t } = useStore();
  return (
    <>
      <PageHero title={t.aboutTitle} sub={t.aboutSub} crumb={t.about} />
      <section style={{ paddingTop: 36 }}>
        <div className="container about-grid">
          <Reveal>
            <div className="about-covers" aria-hidden>
              {[BOOKS[0], BOOKS[3], BOOKS[14], BOOKS[8]].map((b) => <Cover key={b.id} book={b} />)}
            </div>
          </Reveal>
          <Reveal>
            <div className="info-body" style={{ fontSize: 17 }}>
              <span className="kicker">✦ SIFR BOOKS</span>
              <h2 style={{ fontSize: 34, margin: "8px 0 16px" }}>{t.aboutTitle}</h2>
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
              <p>{t.aboutP3}</p>
              <div className="hero-cta">
                <Link href="/shop" className="btn btn-primary">📖 {t.browseBooks}</Link>
                <Link href="/contact" className="btn btn-ghost">{t.contact}</Link>
              </div>
              <div className="hero-stats">
                <div><b>16</b><span>{t.statTitles}</span></div>
                <div><b>32k+</b><span>{t.statReaders}</span></div>
                <div><b>★ 4.8</b><span>{t.statRating}</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
