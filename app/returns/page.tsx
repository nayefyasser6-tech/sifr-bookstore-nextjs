"use client";
import Link from "next/link";
import { useStore } from "@/components/store";
import { PageHero, Reveal } from "@/components/ui";
export default function ReturnsPage() {
  const { t } = useStore();
  return (<>
    <PageHero title={t.retTitle} crumb={t.retTitle} />
    <section style={{ paddingTop: 36 }}><div className="container" style={{ maxWidth: 820 }}>
      <Reveal><article className="panel info-body">
        <h2 style={{ fontSize: 27, marginBottom: 12 }}>↩️ {t.retTitle}</h2>
        <p>{t.retP}</p>
        <Link href="/contact" className="btn btn-ghost btn-sm">{t.contact}</Link>
      </article></Reveal>
    </div></section>
  </>);
}
