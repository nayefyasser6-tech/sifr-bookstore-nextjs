"use client";

import Link from "next/link";
import { useStore } from "@/components/store";
import { PageHero, Reveal } from "@/components/ui";

export default function PoliciesPage() {
  const { t } = useStore();
  const sections = [
    { id: "shipping", icon: "🚚", title: t.shipT, body: t.shipP },
    { id: "returns", icon: "↩️", title: t.retT, body: t.retP },
    { id: "privacy", icon: "🔒", title: t.privT, body: t.privP },
  ];
  const faqs = [
    [t.faq1q, t.faq1a], [t.faq2q, t.faq2a], [t.faq3q, t.faq3a],
  ];
  return (
    <>
      <PageHero title={t.policiesTitle} sub={t.policiesSub} crumb={t.footerHelp} />
      <section style={{ paddingTop: 36 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="chip-row">
            <Link href="/shipping" className="chip">🚚 {t.shipTitle}</Link><Link href="/returns" className="chip">↩️ {t.retTitle}</Link><Link href="/privacy-policy" className="chip">🔒 {t.privacyTitle}</Link><Link href="/terms-of-use" className="chip">📜 {t.termsTitle}</Link>
            <Link href="/faq" className="chip">❓ {t.faqT}</Link>
          </div>
          {sections.map((s) => (
            <Reveal key={s.id}>
              <article id={s.id} className="panel info-body policy-block">
                <h2 style={{ fontSize: 27, marginBottom: 10 }}>{s.icon} {s.title}</h2>
                <p>{s.body}</p>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <article id="faq" className="panel info-body policy-block">
              <h2 style={{ fontSize: 27, marginBottom: 14 }}>❓ {t.faqT}</h2>
              {faqs.map(([q, a]) => (
                <div key={q} style={{ marginBottom: 16 }}>
                  <h3 style={{ fontSize: 18 }}>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
              <Link href="/contact" className="btn btn-ghost btn-sm">{t.contact}</Link>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
