"use client";
import Link from "next/link";
import { useStore } from "@/components/store";
import { PageHero, Reveal } from "@/components/ui";
export default function FaqPage() {
  const { t } = useStore();
  const faqs = [[t.faq1q, t.faq1a], [t.faq2q, t.faq2a], [t.faq3q, t.faq3a]];
  return (<>
    <PageHero title={t.faqTitle} crumb={t.faqTitle} />
    <section style={{ paddingTop: 36 }}><div className="container" style={{ maxWidth: 820 }}>
      <Reveal><article className="panel info-body">
        <h2 style={{ fontSize: 27, marginBottom: 16 }}>❓ {t.faqTitle}</h2>
        {faqs.map(([q, a]) => (
          <div key={q} style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: 19 }}>{q}</h3><p>{a}</p>
          </div>
        ))}
        <Link href="/contact" className="btn btn-ghost btn-sm">{t.contact}</Link>
      </article></Reveal>
    </div></section>
  </>);
}
