"use client";
import Link from "next/link";
import { useStore } from "@/components/store";
import { PageHero, Reveal } from "@/components/ui";
export default function PrivacyPolicyPage() {
  const { t } = useStore();
  return (<>
    <PageHero title={t.privacyTitle} crumb={t.privacyTitle} />
    <section style={{ paddingTop: 36 }}><div className="container" style={{ maxWidth: 820 }}>
      <Reveal><article className="panel info-body">
        <h2 style={{ fontSize: 27, marginBottom: 12 }}>🔒 {t.privacyTitle}</h2>
        <p>{t.privP}</p><p>{t.privP2}</p>
        <Link href="/terms-of-use" className="btn btn-ghost btn-sm">{t.termsTitle}</Link>
      </article></Reveal>
    </div></section>
  </>);
}
