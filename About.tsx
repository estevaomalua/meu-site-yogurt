import { useReveal } from '@/hooks/useReveal';

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="sobre" className="bg-cream-50 py-20">
      <div
        ref={ref}
        className={`mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2`}
      >
        {/* Imagem */}
        <div className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-lemon-300/60 blur-2xl" />
            <div className="absolute -bottom-4 -right-4 h-28 w-28 rounded-full bg-grape-200/60 blur-2xl" />
            <div className="overflow-hidden rounded-5xl bg-white p-3 shadow-card ring-1 ring-white/60">
              <img
                src="https://images.pexels.com/photos/2531176/pexels-photo-2531176.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Preparação de iogurtes com frutas frescas"
                loading="lazy"
                className="h-[360px] w-full rounded-4xl object-cover"
              />
            </div>
            <span className="absolute -right-3 top-8 animate-floaty text-4xl">🍓</span>
            <span className="absolute -left-3 bottom-10 animate-floatySlow text-3xl">✨</span>
          </div>
        </div>

        {/* Texto */}
        <div className={`reveal ${visible ? 'is-visible' : ''}`}>
          <span className="chip bg-pink-soft text-pink-500">Sobre nós</span>
          <h2 className="section-title mt-4">Feito com carinho para você</h2>
          <p className="mt-4 font-body text-lg text-grape-700/80">
            Trabalhamos para oferecer iogurtes saborosos, frescos e de qualidade
            para toda a família.
          </p>
          <p className="mt-3 font-body text-grape-700/70">
            Cada copo é preparado com ingredientes selecionados e muito amor,
            para que cada colher seja um pequeno momento de felicidade.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="chip bg-cream-200 text-grape-700">🌱 Natural</span>
            <span className="chip bg-pink-soft text-pink-500">🥛 Cremoso</span>
            <span className="chip bg-grape-100 text-grape-700">❄️ Sempre fresco</span>
          </div>
        </div>
      </div>
    </section>
  );
}
