"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useStore } from "@/components/store";
import { PageHero, Reveal } from "@/components/ui";

function LoginForm() {
  const { t, user, login, logout } = useStore();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/checkout";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || form.password.length < 4) {
      setErr(t.loginErr);
      return;
    }
    const name = form.name.trim() || form.email.split("@")[0];
    login(name, form.email.trim());
    router.push(next);
  };

  return (
    <>
      <PageHero title={t.loginTitle} sub={t.loginSub} crumb={t.login} />
      <section style={{ paddingTop: 36 }}>
        <div className="container login-grid">
          <Reveal>
            <div className="panel">
              {user ? (
                <>
                  <h2 style={{ fontSize: 26, marginBottom: 10 }}>👤 {user.name}</h2>
                  <p style={{ color: "var(--muted)", marginBottom: 18 }}>{user.email}</p>
                  <div className="hero-cta">
                    <Link href="/checkout" className="btn btn-primary">{t.checkout}</Link>
                    <button className="btn btn-ghost" onClick={logout}>{t.logout}</button>
                  </div>
                </>
              ) : (
                <>
                  <div className="form-grid">
                    <div className="field full">
                      <label htmlFor="ln">{t.yourName}</label>
                      <input id="ln" value={form.name} onChange={set("name")} autoComplete="name" />
                    </div>
                    <div className="field full">
                      <label htmlFor="le">{t.yourEmail}</label>
                      <input id="le" type="email" value={form.email} onChange={set("email")} autoComplete="email" />
                    </div>
                    <div className="field full">
                      <label htmlFor="lp">{t.password}</label>
                      <input id="lp" type="password" value={form.password} onChange={set("password")} autoComplete="current-password"
                        onKeyDown={(e) => { if (e.key === "Enter") submit(); }} />
                    </div>
                  </div>
                  {err && <div className="form-msg err" style={{ color: "var(--bad)" }}>{err}</div>}
                  <button className="btn btn-primary" style={{ marginTop: 16, width: "100%", justifyContent: "center" }} onClick={submit}>
                    👤 {t.signIn}
                  </button>
                  <p style={{ color: "var(--muted)", fontSize: 13.5, marginTop: 14 }}>{t.demoNote}</p>
                </>
              )}
            </div>
          </Reveal>
          <Reveal>
            <div className="panel">
              <h2 style={{ fontSize: 26, marginBottom: 10 }}>🛒 {t.guestTitle}</h2>
              <p style={{ color: "var(--muted)", marginBottom: 18 }}>{t.guestSub}</p>
              <Link href="/checkout" className="btn btn-ghost">{t.continueGuest}</Link>
              <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 18 }}>
                {t.orWord} <Link href="/shop" style={{ color: "var(--brown)", fontWeight: 800 }}>{t.continueShopping}</Link>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
