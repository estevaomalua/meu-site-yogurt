import { ShoppingBag, Sparkles } from 'lucide-react';

// Frutas decorativas que flutuam à volta do copo de iogurte.
const decor = [
  { emoji: '🍓', className: 'left-2 top-10 animate-floaty', size: 'text-4xl' },
  { emoji: '🫐', className: 'right-4 top-0 animate-floatySlow', size: 'text-3xl' },
  { emoji: '🍒', className: 'left-6 bottom-6 animate-floatySlow', size: 'text-3xl' },
  { emoji: '🥭', className: 'right-0 bottom-16 animate-floaty', size: 'text-4xl' },
  { emoji: '✨', className: 'right-10 top-24 animate-floaty', size: 'text-2xl' },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-pink-soft via-cream-100 to-cream-50 pt-28 pb-20 sm:pt-32"
    >
      {/* Manchas suaves de fundo */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-grape-200/40 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        {/* Texto */}
        <div className="animate-fadeIn text-center lg:text-left">
          <span className="chip bg-lemon-300 text-grape-700">
            <Sparkles className="h-4 w-4" /> Fresquinho todos os dias
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-grape-700 sm:text-5xl lg:text-6xl">
            O sabor que deixa o seu dia{' '}
            <span className="text-pink-500">mais gostoso!</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl font-body text-lg text-grape-700/80 lg:mx-0">
            Iogurtes deliciosos, frescos e preparados para tornar cada momento
            especial.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start justify-center">
            <a href="#produtos" className="btn-primary w-full sm:w-auto">
              <ShoppingBag className="h-5 w-5" /> Ver Iogurtes
            </a>
            <a href="#produtos" className="btn-ghost w-full sm:w-auto">
              Fazer Pedido
            </a>
          </div>

          {/* Mini estatísticas */}
          <div className="mt-10 flex items-center justify-center gap-8 lg:justify-start">
            {[
              { n: '4', l: 'Sabores' },
              { n: '100%', l: 'Fresco' },
              { n: '★ 4.9', l: 'Clientes' },
            ].map((s) => (
              <div key={s.l} className="text-center lg:text-left">
                <p className="font-display text-2xl font-extrabold text-pink-500">
                  {s.n}
                </p>
                <p className="text-sm font-semibold text-grape-700/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Imagem */}
        <div className="relative mx-auto w-full max-w-md animate-popIn">
          <div className="absolute inset-0 -z-10 m-auto h-72 w-72 rounded-full bg-white/50 blur-2xl" />
          <div className="overflow-hidden rounded-5xl bg-white p-3 shadow-card ring-1 ring-white/60">
            <img
              src="https://images.pexels.com/photos/23332948/pexels-photo-23332948.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Copo de iogurte com frutas frescas"
              className="h-[420px] w-full rounded-4xl object-cover"
              loading="eager"
            />
          </div>
          {/* Frutas decorativas */}
          {decor.map((d, i) => (
            <span
              key={i}
              className={`absolute ${d.className} ${d.size} drop-shadow`}
            >
              {d.emoji}
            </span>
          ))}
          {/* Etiqueta de preço */}
          <div className="absolute -bottom-4 left-4 animate-floaty rounded-2xl bg-white px-4 py-3 shadow-card">
            <p className="text-xs font-semibold text-grape-700/60">A partir de</p>
            <p className="font-display text-xl font-extrabold text-pink-500">
              1.500 Kz
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
