import type { Metadata } from "next";
import { CalendarDays, Mail, MapPin } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal, SectionHeading } from "@/components/site/reveal";
import { Faq } from "@/components/site/faq";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact | Emmanuel Bate, Video Editor",
  description: "Tell me about your project or book a free call.",
};

export default function ContactPage() {
  const cards = [
    { icon: CalendarDays, title: "Book a free call", body: "15–30 min to talk through your project.", href: site.bookingUrl, cta: "Request a call", external: true },
    { icon: Mail, title: "Email", body: site.email, href: `mailto:${site.email}`, cta: "Send an email" },
    { icon: MapPin, title: "Based in", body: `${site.location}. Working remotely worldwide.` },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s make something worth watching."
        intro="Tell me about your project and I’ll reply within 24 hours with ideas, a timeline and a quote."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-24 lg:grid-cols-[1fr_340px]">
        <Reveal>
          <ContactForm />
        </Reveal>

        <div className="space-y-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={0.1 + i * 0.08}>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <c.icon className="size-5 text-rec" />
                <p className="mt-4 font-semibold text-white">{c.title}</p>
                <p className="mt-1 text-sm break-words text-white/60">{c.body}</p>
                {c.href && (
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noreferrer" : undefined}
                    className="mt-4 inline-block text-sm font-medium text-white underline decoration-rec underline-offset-4 hover:text-rec"
                  >
                    {c.cta} →
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-32">
        <SectionHeading eyebrow="FAQ" title="Questions people ask" />
        <Reveal className="mt-10">
          <Faq />
        </Reveal>
      </section>
    </>
  );
}
