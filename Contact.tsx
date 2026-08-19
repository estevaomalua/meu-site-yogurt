import { Phone, MessageCircle, Instagram, MapPin, Clock, ArrowRight } from 'lucide-react';
import { siteConfig, buildWhatsAppLink } from '@/data/siteConfig';
import { useReveal } from '@/hooks/useReveal';

const contacts = [
  { icon: Phone, label: 'Telefone', value: siteConfig.phone },
  { icon: MessageCircle, label: 'WhatsApp', value: siteConfig.phone },
  { icon: Instagram, label: 'Instagram', value: siteConfig.instagramHandle },
  { icon: MapPin, label: 'Localização', value: siteConfig.location },
  { icon: Clock, label: 'Atendimento', value: siteConfig.hours },
];

export default function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="contacto" className="bg-gradient-to-b from-pink-soft/40 to-cream-50 py-20">
      <div ref={ref} className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className={`reveal text-center ${visible ? 'is-visible' : ''}`}>
          <span className="chip bg-grape-100 text-grape-700">Estamos perto de si</span>
          <h2 className="section-title mt-4">Fale connosco</h2>
          <p className="mt-3 font-body text-grape-700/70">
            Tire dúvidas, faça encomendas ou diga olá. Adoramos saber de si!
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((c, i) => (
            <div
              key={c.label}
              className={`reveal flex items-center gap-3 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-grape-100 ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-pink-soft text-pink-500">
                <c.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-grape-700/50">
                  {c.label}
                </p>
                <p className="font-body font-semibold text-grape-700">{c.value}</p>
              </div>
            </div>
          ))}

          <a
            href={buildWhatsAppLink(`Olá ${siteConfig.brand}! Gostaria de mais informações.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={`reveal flex items-center justify-between gap-3 rounded-3xl bg-grape-600 p-4 text-white shadow-soft transition-transform hover:-translate-y-1 ${visible ? 'is-visible' : ''}`}
            style={{ transitionDelay: `${contacts.length * 100}ms` }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                  Clique para falar
                </p>
                <p className="font-display font-bold">Entrar em contacto</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
