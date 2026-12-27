"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { bookById, ebookPrice, type Book, type Lang } from "@/lib/books";
import { strings, type Strings } from "@/lib/i18n";

export type Format = "paper" | "ebook";
export interface CartItem { id: number; format: Format; qty: number }

interface Store {
  lang: Lang;
  t: Strings;
  toggleLang: () => void;
  setLang: (l: Lang) => void;
  user: { name: string; email: string } | null;
  login: (name: string, email: string) => void;
  logout: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  cart: CartItem[];
  wishlist: number[];
  coupon: boolean;
  setCoupon: (v: boolean) => void;
  addToCart: (book: Book, format?: Format, qty?: number) => void;
  setQty: (id: number, format: Format, qty: number) => void;
  removeItem: (id: number, format: Format) => void;
  clearCart: () => void;
  toggleWish: (id: number) => void;
  cartCount: number;
  subtotal: number;
  toast: (msg: string) => void;
  bump: number;
}

const Ctx = createContext<Store | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [coupon, setCoupon] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const [bump, setBump] = useState(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Language always starts in English on a new visit; Arabic is session-only.
    try { localStorage.removeItem("sifr-lang"); } catch { /* ignore */ }
    setTheme(load<"light" | "dark">("sifr-theme", "light"));
    setCart(load<CartItem[]>("sifr-cart", []));
    setWishlist(load<number[]>("sifr-wishlist", []));
    setCoupon(load<boolean>("sifr-coupon", false));
    setUser(load<{ name: string; email: string } | null>("sifr-user", null));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sifr-theme", JSON.stringify(theme));
  }, [theme]);

  useEffect(() => { localStorage.setItem("sifr-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("sifr-wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("sifr-coupon", JSON.stringify(coupon)); }, [coupon]);
  useEffect(() => { localStorage.setItem("sifr-user", JSON.stringify(user)); }, [user]);

  const t = strings(lang);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2800);
  }, []);

  const addToCart = useCallback((book: Book, format: Format = "paper", qty = 1) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === book.id && i.format === format);
      if (found) return prev.map((i) => (i === found ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { id: book.id, format, qty }];
    });
    setBump((b) => b + 1);
    toast(`«${book.title[lang]}» ${strings(lang).added}`);
  }, [lang, toast]);

  const setQty = useCallback((id: number, format: Format, qty: number) => {
    setCart((prev) => qty <= 0
      ? prev.filter((i) => !(i.id === id && i.format === format))
      : prev.map((i) => (i.id === id && i.format === format ? { ...i, qty } : i)));
  }, []);

  const removeItem = useCallback((id: number, format: Format) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.format === format)));
  }, []);

  const toggleWish = useCallback((id: number) => {
    setWishlist((prev) => {
      const has = prev.includes(id);
      toast(has ? strings(lang).removedFav : strings(lang).savedFav);
      return has ? prev.filter((x) => x !== id) : [...prev, id];
    });
  }, [lang, toast]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = useMemo(() => cart.reduce((s, i) => {
    const b = bookById(i.id);
    if (!b) return s;
    return s + (i.format === "ebook" ? ebookPrice(b) : b.price) * i.qty;
  }, 0), [cart]);

  const value: Store = {
    lang, t,
    toggleLang: () => setLang((l) => (l === "en" ? "ar" : "en")),
    setLang,
    user,
    login: (name, email) => { setUser({ name, email }); toast(strings(lang).loginOk); },
    logout: () => { setUser(null); toast(strings(lang).loggedOut); },
    theme, toggleTheme: () => setTheme((th) => (th === "light" ? "dark" : "light")),
    cart, wishlist, coupon, setCoupon,
    addToCart, setQty, removeItem,
    clearCart: () => { setCart([]); setCoupon(false); },
    toggleWish, cartCount, subtotal, toast, bump,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className={`toast${toastMsg ? " show" : ""}`} role="status" aria-live="polite">{toastMsg}</div>
    </Ctx.Provider>
  );
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function totals(subtotal: number, coupon: boolean) {
  const discount = coupon ? subtotal * 0.2 : 0;
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 || afterDiscount >= 50 ? 0 : 4.99;
  return { discount, shipping, total: afterDiscount + shipping, afterDiscount };
}
