import { useEffect, useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { siteConfig } from '@/data/siteConfig';

const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/90 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-pink-500 text-xl text-white shadow-soft">
            🥛
          </span>
          <span className="font-display text-2xl font-extrabold text-grape-700">
            {siteConfig.brand}
          </span>
        </a>

        {/* Links de desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-body text-base font-semibold text-grape-700/80 transition-colors hover:text-pink-500"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Ações */}
        <div className="flex items-center gap-2">
          <button
            onClick={openCart}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-white text-grape-700 shadow-soft transition-transform hover:-translate-y-0.5"
            aria-label="Abrir carrinho"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-badgeBounce place-items-center rounded-full bg-pink-500 px-1 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>

          <a href="#produtos" className="btn-primary hidden md:inline-flex">
            Fazer Pedido
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-grape-700 shadow-soft md:hidden"
            aria-label="Abrir menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      {open && (
        <div className="md:hidden">
          <ul className="mx-4 mb-3 animate-fadeIn rounded-3xl bg-white p-4 shadow-card">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 font-body font-semibold text-grape-700 transition-colors hover:bg-pink-soft hover:text-pink-500"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="#produtos"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Fazer Pedido
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
