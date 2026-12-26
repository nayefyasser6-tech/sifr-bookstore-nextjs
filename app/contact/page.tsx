"use client";

import { useState } from "react";
import { useStore } from "@/components/store";
import { PageHero, Reveal } from "@/components/ui";

export default function ContactPage() {
  const { t, toast } = useStore();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const send = () => {
    if (form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) && form.message.trim()) {
      setMsg({ ok: true, text: t.contactOk });
      toast(`✉️ ${t.contactOk}`);
      setForm({ name: "", email: "", subject: "", message: "" });
    } else {
      setMsg({ ok: false, text: t.contactErr });
    }
  };

  return (
    <>
      <PageHero title={t.contactTitle} sub={t.contactSub} crumb={t.contact} />
      <section style={{ paddingTop: 36 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <Reveal>
            <div className="panel">
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="cn">{t.yourName}</label>
                  <input id="cn" value={form.name} onChange={set("name")} />
                </div>
                <div className="field">
                  <label htmlFor="ce">{t.yourEmail}</label>
                  <input id="ce" type="email" value={form.email} onChange={set("email")} />
                </div>
                <div className="field full">
                  <label htmlFor="cs">{t.subject}</label>
                  <input id="cs" value={form.subject} onChange={set("subject")} />
                </div>
                <div className="field full">
                  <label htmlFor="cm">{t.message}</label>
                  <textarea id="cm" rows={6} value={form.message} onChange={set("message")} />
                </div>
              </div>
              {msg && <div className={`form-msg ${msg.ok ? "ok" : "err"}`} style={{ color: msg.ok ? "var(--ok)" : "var(--bad)" }}>{msg.text}</div>}
              <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={send}>✉️ {t.send}</button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
