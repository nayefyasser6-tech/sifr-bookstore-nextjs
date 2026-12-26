"use client";

import Link from "next/link";
import { useStore } from "@/components/store";

export default function NotFound() {
  const { t } = useStore();
  return (
    <section>
      <div className="container">
        <div className="empty">
          <span className="big-ic">🧭</span>
          <h2 style={{ fontSize: 32 }}>{t.notFound}</h2>
          <p>{t.notFoundSub}</p>
          <Link href="/" className="btn btn-primary">{t.backHome}</Link>
        </div>
      </div>
    </section>
  );
}
