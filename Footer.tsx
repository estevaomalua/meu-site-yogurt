import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { siteConfig, buildWhatsAppLink } from '@/data/siteConfig';

const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Pedido', href: '#produtos' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Footer() {
  return (
    <footer className="bg-grape-700 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-pink-500 text-xl">
                🥛
              </span>
              <span className="font-display text-2xl font-extrabold">
                {siteConfig.brand}
              </span>
            </div>
            <p className="mt-3 font-display text-lg text-white/80">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm text-white/60">
              Iogurtes frescos e saborosos, feitos com carinho para toda a
              família.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white/70">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/80 transition-colors hover:text-lemon-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white/70">
              Siga-nos
            </h3>
            <div className="mt-4 flex gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-pink-500"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={buildWhatsAppLink(`Olá ${siteConfig.brand}!`)}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-pink-500"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-pink-500"
                aria-label="Telefone"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/60">
          © 2026 {siteConfig.brand}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
