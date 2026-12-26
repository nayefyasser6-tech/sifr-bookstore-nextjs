"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, categoryName, ebookPrice, money, type Book } from "@/lib/books";
import { useStore } from "./store";

export function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="stars" aria-label={`${rating} / 5`}>
      {"★".repeat(full)}<span className="dim">{"★".repeat(5 - full)}</span>
    </span>
  );
}

export function Cover({ book, size = "" }: { book: Book; size?: string }) {
  const { lang } = useStore();
  const [from, to, accent] = book.palette;
  return (
    <div
      className={`cover ${size}`}
      style={{ background: `linear-gradient(155deg, ${from}, ${to})` }}
      aria-label={book.title[lang]}
    >
      <span className={`pattern pattern-${book.pattern}`} />
      <span className="sheen" />
      <span className="spine" />
      <span className="frame" style={{ borderColor: accent, color: accent }} />
      <span className="c-cat" style={{ color: accent }}>{categoryName(book.category, lang)}</span>
      <span className="orn" style={{ color: accent }}>❦</span>
      <span className="c-title">{book.title[lang]}</span>
      <span className="c-rule" style={{ background: accent }} />
      <span className="c-author">{book.author[lang]}</span>
      <span className="c-pub">{book.publisher[lang]}</span>
    </div>
  );
}

export function BookCard({ book }: { book: Book }) {
  const { lang, t, addToCart, wishlist, toggleWish } = useStore();
  const wished = wishlist.includes(book.id);
  return (
    <article className="book-card">
      {book.badge && <span className="badge">{book.badge[lang]}</span>}
      <button
        className={`fav-btn${wished ? " on" : ""}`}
        onClick={() => toggleWish(book.id)}
        aria-label={t.wishlist}
        title={t.wishlist}
      >{wished ? "♥" : "♡"}</button>
      <Link href={`/book/${book.slug}`} className="cover-wrap" aria-label={book.title[lang]}>
        <Cover book={book} />
      </Link>
      <Link href={`/book/${book.slug}`}><h3>{book.title[lang]}</h3></Link>
      <div className="author">{book.author[lang]}</div>
      <div className="meta">
        <Stars rating={book.rating} />
        <b>{book.rating.toFixed(1)}</b>
        <span>({book.reviewsCount.toLocaleString(lang === "ar" ? "ar-EG" : "en-GB")} {t.reviews})</span>
      </div>
      <div className="card-foot">
        <div className="card-price">
          <span className="price">{money(book.price)}</span>
          <small>{t.paperback} · {t.ebook} {money(ebookPrice(book))}</small>
        </div>
        <div className="card-actions">
          <button className="btn btn-primary btn-sm" onClick={() => addToCart(book)}>{t.addToCart}</button>
          <Link href={`/book/${book.slug}`} className="btn btn-ghost btn-sm">{t.quickView}</Link>
        </div>
      </div>
    </article>
  );
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { el.classList.add("in"); obs.disconnect(); } }),
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

const NAV = [
  { href: "/", key: "home" },
  { href: "/shop", key: "shop" },
  { href: "/categories", key: "categories" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

const Ico = {
  globe: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>),
  moon: (<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/></svg>),
  sun: (<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>),
  book: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 6c-1.8-1.6-4.2-2.4-8-2.4v14.8c3.8 0 6.2.8 8 2.4 1.8-1.6 4.2-2.4 8-2.4V3.6c-3.8 0-6.2.8-8 2.4z"/><path d="M12 6v14.8"/></svg>),
};

export function Header() {
  const { t, lang, setLang, theme, toggleTheme, cartCount, wishlist, user, logout } = useStore();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawerQuery, setDrawerQuery] = useState("");
  const router = useRouter();
  const lastY = useRef(0);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setLangOpen(false); setHidden(false); lastY.current = 0; }, [pathname]);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (open || langOpen || y < 90) setHidden(false);
      else if (y > lastY.current + 6) setHidden(true);
      else if (y < lastY.current - 6) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, langOpen]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open ]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setLangOpen(false); setOpen(false); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className={hidden ? "header-hidden" : ""}>
        <div className="container header-in">
          <Link href="/" className="logo" aria-label={t.brand}>
            <span className="logo-mark">{Ico.book}</span>
            <span><b>{t.brand}</b><small>{t.brandSub}</small></span>
          </Link>
          <nav className="main" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={isActive(n.href) ? "nav-link active" : "nav-link"}>
                {t[n.key]}
              </Link>
            ))}
            <span className="nav-sep" aria-hidden />
            <Link href="/wishlist" className={isActive("/wishlist") ? "nav-link active" : "nav-link"}>{t.wishlist}{wishlist.length > 0 ? ` (${wishlist.length})` : ""}</Link>
            <Link href="/cart" className={isActive("/cart") ? "nav-link active" : "nav-link"}>{t.cart}{cartCount > 0 ? ` (${cartCount})` : ""}</Link>
            {user ? (
              <button className="nav-link nav-btn" onClick={logout}>{user.name} · {t.logout}</button>
            ) : (
              <Link href="/login" className={isActive("/login") ? "nav-link active" : "nav-link"}>{t.login}</Link>
            )}
          </nav>
          <div className="header-actions">
            <div className="lang-wrap desktop-only" ref={langRef}>
              <button className="icon-btn globe-btn" onClick={() => setLangOpen((o) => !o)} aria-label="Language / اللغة" aria-haspopup="menu" aria-expanded={langOpen}>{Ico.globe}</button>
              {langOpen && (
                <div className="lang-menu" role="menu">
                  <button role="menuitem" className={lang === "en" ? "on" : ""} onClick={() => { setLang("en"); setLangOpen(false); }}>
                    English {lang === "en" && <span aria-hidden>✓</span>}
                  </button>
                  <button role="menuitem" className={lang === "ar" ? "on" : ""} onClick={() => { setLang("ar"); setLangOpen(false); }}>
                    العربية {lang === "ar" && <span aria-hidden>✓</span>}
                  </button>
                </div>
              )}
            </div>
            <button className="icon-btn desktop-only" onClick={toggleTheme} aria-label={theme === "light" ? t.darkMode : t.lightMode} title={theme === "light" ? t.darkMode : t.lightMode}>
              {theme === "light" ? Ico.moon : Ico.sun}
            </button>
            <button className="icon-btn burger" onClick={() => setOpen(true)} aria-label={t.menu} aria-expanded={open}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            </button>
          </div>
        </div>
      </header>

      {open && <div className="drawer-overlay" onClick={() => setOpen(false)} aria-hidden />}
      <aside className={`drawer${open ? " open" : ""}`} aria-hidden={!open} aria-label={t.menu}>
        <div className="drawer-head">
          <span className="logo"><span className="logo-mark">{Ico.book}</span><span><b>{t.brand}</b><small>{t.brandSub}</small></span></span>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label={t.close}>✕</button>
        </div>
        <nav className="drawer-nav">
          <form className="drawer-search" onSubmit={(e) => { e.preventDefault(); setOpen(false); router.push(`/shop?q=${encodeURIComponent(drawerQuery.trim())}`); }}>
            <input value={drawerQuery} onChange={(e) => setDrawerQuery(e.target.value)} placeholder={t.searchPh} aria-label={t.search} />
            <button type="submit" aria-label={t.search}>{t.search}</button>
          </form>
          <div className="drawer-tools">
            <span className="drawer-tools-ico" aria-hidden>{Ico.globe}</span>
            <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>English{lang === "en" ? " ✓" : ""}</button>
            <button className={lang === "ar" ? "on" : ""} onClick={() => setLang("ar")}>العربية{lang === "ar" ? " ✓" : ""}</button>
            <button className="drawer-theme" onClick={toggleTheme} aria-label={theme === "light" ? t.darkMode : t.lightMode}>
              {theme === "light" ? Ico.moon : Ico.sun}<span>{theme === "light" ? t.darkMode : t.lightMode}</span>
            </button>
          </div>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={isActive(n.href) ? "active" : ""} onClick={() => setOpen(false)}>{t[n.key]}</Link>
          ))}
          <h5>{t.categories}</h5>
          {CATEGORIES.map((c) => (
            <Link key={c.key} href={`/category/${c.key}`} className={pathname === `/category/${c.key}` ? "active" : ""} onClick={() => setOpen(false)}>
              {c.name[lang]}
            </Link>
          ))}
          <h5>{t.account}</h5>
          {user ? (
            <button className="drawer-btn" onClick={() => { logout(); setOpen(false); }}>{user.name} — {t.logout}</button>
          ) : (
            <Link href="/login" onClick={() => setOpen(false)}>{t.login}</Link>
          )}
          <Link href="/wishlist" onClick={() => setOpen(false)}>{t.wishlist}{wishlist.length > 0 ? ` (${wishlist.length})` : ""}</Link>
          <Link href="/cart" onClick={() => setOpen(false)}>{t.cart}{cartCount > 0 ? ` (${cartCount})` : ""}</Link>
          <Link href="/checkout" onClick={() => setOpen(false)}>{t.checkout}</Link>
          <h5>{t.footerHelp}</h5>
          <Link href="/shipping" onClick={() => setOpen(false)}>{t.shipTitle}</Link>
          <Link href="/returns" onClick={() => setOpen(false)}>{t.retTitle}</Link>
          <Link href="/faq" onClick={() => setOpen(false)}>{t.faqTitle}</Link>
          <Link href="/privacy-policy" onClick={() => setOpen(false)}>{t.privacyTitle}</Link>
          <Link href="/terms-of-use" onClick={() => setOpen(false)}>{t.termsTitle}</Link>
        </nav>
      </aside>
    </>
  );
}

export function Footer() {
  const { t, toast } = useStore();
  const social = (name: string) => toast(`${name} · ${t.brandSub}`);
  return (
    <footer>
      <div className="container footer-in">
        <div>
          <Link href="/" className="logo footer-logo">
            <span className="logo-mark">{Ico.book}</span>
            <span><b>{t.brand}</b><small>{t.brandSub}</small></span>
          </Link>
          <p style={{ marginTop: 16 }}>{t.footerAbout}</p>
          <div className="socials">
            <button onClick={() => social("Instagram")} aria-label="Instagram">◎</button>
            <button onClick={() => social("X")} aria-label="X">𝕏</button>
            <button onClick={() => social("YouTube")} aria-label="YouTube">▶</button>
            <button onClick={() => social("Goodreads")} aria-label="Goodreads">g</button>
          </div>
        </div>
        <div>
          <h4>{t.footerShop}</h4>
          <div className="flinks">
            <Link href="/shop">{t.allBooks}</Link>
            <Link href="/categories">{t.categories}</Link>
            <Link href="/shop?sort=rating">{t.bestsellers}</Link>
            <Link href="/shop?sort=new">{t.newArrivals}</Link>
            <Link href="/wishlist">{t.wishlist}</Link>
          </div>
        </div>
        <div>
          <h4>{t.footerHelp}</h4>
          <div className="flinks">
            <Link href="/shipping">{t.shippingLink}</Link>
            <Link href="/returns">{t.returnsLink}</Link>
            <Link href="/faq">{t.faqLink}</Link>
            <Link href="/privacy-policy">{t.privacyTitle}</Link>
            <Link href="/terms-of-use">{t.termsLink}</Link>
          </div>
        </div>
        <div>
          <h4>{t.footerCompany}</h4>
          <div className="flinks">
            <Link href="/about">{t.about}</Link>
            <Link href="/contact">{t.contact}</Link>
            <Link href="/login">{t.login}</Link>
            <Link href="/cart">{t.cart}</Link>
            <Link href="/checkout">{t.checkout}</Link>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{t.rights}</span>
        <span className="credit">✦ {t.credit}</span>
      </div>
    </footer>
  );
}

export function PageHero({ title, sub, crumb }: { title: string; sub?: string; crumb?: string }) {
  const { t } = useStore();
  return (
    <div className="page-hero">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">{t.homeCrumb}</Link>
          <span aria-hidden>›</span>
          <span>{crumb ?? title}</span>
        </nav>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  );
}
