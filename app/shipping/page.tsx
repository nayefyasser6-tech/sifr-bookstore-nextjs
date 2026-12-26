"use client";
import Link from "next/link";
import { useStore } from "@/components/store";
import { PageHero, Reveal } from "@/components/ui";
export default function ShippingPage() {
  const { t } = useStore();
  return (<>
    <PageHero title={t.shipTitle} crumb={t.shipTitle} />
    <section style={{ paddingTop: 36 }}><div className="container" style={{ maxWidth: 820 }}>
      <Reveal><article className="panel info-body">
        <h2 style={{ fontSize: 27, marginBottom: 12 }}>🚚 {t.shipTitle}</h2>
        <p>{t.shipP}</p>
        <Link href="/returns" className="btn btn-ghost btn-sm">{t.retTitle}</Link>
      </article></Reveal>
    </div></section>
  </>);
}
