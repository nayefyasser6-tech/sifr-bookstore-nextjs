"use client";
import Link from "next/link";
import { useStore } from "@/components/store";
import { PageHero, Reveal } from "@/components/ui";
export default function TermsOfUsePage() {
  const { t } = useStore();
  return (<>
    <PageHero title={t.termsTitle} crumb={t.termsTitle} />
    <section style={{ paddingTop: 36 }}><div className="container" style={{ maxWidth: 820 }}>
      <Reveal><article className="panel info-body">
        <h2 style={{ fontSize: 27, marginBottom: 12 }}>📜 {t.termsTitle}</h2>
        <p>{t.termsP1}</p><p>{t.termsP2}</p><p>{t.termsP3}</p>
        <Link href="/privacy-policy" className="btn btn-ghost btn-sm">{t.privacyTitle}</Link>
      </article></Reveal>
    </div></section>
  </>);
}
