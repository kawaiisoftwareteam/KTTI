import React from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import { CONTACT_EMAIL, MAILTO_URL, WHATSAPP_URL } from "@/data/contact";

/** Building blocks shared by the long-form course pages. */

export type Item = { lead?: string; text: string };
export type Faq = { q: string; a: string };

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32 space-y-5 text-lg text-neutral-700 leading-relaxed">
      <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase leading-tight pb-4 border-b border-neutral-200">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl sm:text-2xl font-black text-neutral-900 leading-snug pt-4">{children}</h3>;
}

/** A paragraph that opens with the question it answers. */
export function Answer({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <p>
      <strong className="text-neutral-900">{q}</strong> {children}
    </p>
  );
}

export function CheckList({ items }: { items: Item[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-4">
      {items.map(({ lead, text }) => (
        <li
          key={text}
          className="flex gap-3 items-start bg-white p-5 rounded-2xl border border-neutral-100 shadow-sm text-base"
        >
          <CheckCircle2 className="w-5 h-5 text-[#A71728] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {lead && <strong className="text-neutral-900">{lead} </strong>}
            {text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: Item[] }) {
  return (
    <ol className="grid sm:grid-cols-2 gap-4">
      {items.map(({ lead, text }, idx) => (
        <li
          key={text}
          className="flex gap-4 items-start bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-[#A71728] text-white font-black flex items-center justify-center text-sm shrink-0"
          >
            {idx + 1}
          </span>
          <span className="text-base">
            {lead && <strong className="block text-lg text-neutral-900">{lead}</strong>}
            {text}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((faq) => (
        <details
          key={faq.q}
          className="group rounded-2xl bg-white border border-neutral-100 open:shadow-md transition-shadow"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden px-6 py-5 sm:px-8 font-bold text-neutral-900 group-open:text-[#A71728]">
            {faq.q}
            <Plus
              className="w-5 h-5 shrink-0 text-[#A71728] transition-transform group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="px-6 pb-6 sm:px-8 text-base text-neutral-600">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ContentsNav({ items }: { items: { id: string; title: string }[] }) {
  return (
    <aside className="w-full lg:w-1/4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto shrink-0 order-2 lg:order-1">
      <nav aria-label="Contents" className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-neutral-100">
        <p className="font-black text-neutral-900 uppercase tracking-wider mb-6 pb-4 border-b border-neutral-100">
          Contents
        </p>
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="block text-sm font-bold text-neutral-600 hover:text-[#A71728] transition-colors leading-relaxed"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

/** Closing call to action with KTTI's phone, WhatsApp, email and address. Anchor: #contact */
export function ContactCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section id="contact" className="scroll-mt-32 bg-[#A71728] text-white rounded-3xl p-8 sm:p-12 space-y-6">
      <h2 className="text-2xl sm:text-3xl font-black uppercase leading-tight">{title}</h2>
      <p className="text-lg leading-relaxed text-white/95">{children}</p>
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 font-bold text-base">
        <a
          href="tel:+8801617047247"
          className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-[#A71728] rounded-full hover:bg-neutral-100 transition-colors"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
          Call +880 1617-047247
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-white/60 rounded-full hover:bg-white/10 transition-colors"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          WhatsApp +880 1817-047247
        </a>
      </div>
      <address className="not-italic space-y-3 border-t border-white/30 pt-6">
        <a href={MAILTO_URL} className="flex items-center gap-3 hover:underline">
          <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
          {CONTACT_EMAIL}
        </a>
        <span className="flex items-start gap-3">
          <MapPin className="w-5 h-5 shrink-0 mt-1" aria-hidden="true" />
          House 26/10, Level 8 &amp; 9, Plot 13 &amp; 15, Block-B, Zahurul Islam City, Main Road, Aftabnagar,
          Dhaka-1212
        </span>
      </address>
    </section>
  );
}

/** Small table: first column labels the row; `total` emphasises the last row. */
export function InfoTable({ head, rows, total = false }: { head: string[]; rows: string[][]; total?: boolean }) {
  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-neutral-100">
      <table className="w-full text-left text-sm sm:text-base border-collapse">
        <thead>
          <tr className="bg-[#A71728] text-white">
            {head.map((label) => (
              <th key={label} scope="col" className="px-4 sm:px-5 py-4 font-bold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {rows.map(([label, ...cells], idx) => (
            <tr
              key={label}
              className={total && idx === rows.length - 1 ? "bg-[#A71728]/5 font-bold text-[#A71728]" : undefined}
            >
              <th scope="row" className="px-4 sm:px-5 py-4 font-bold text-neutral-900">
                {label}
              </th>
              {cells.map((cell, i) => (
                <td key={i} className="px-4 sm:px-5 py-4">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
