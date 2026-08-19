import { useReveal } from '@/hooks/useReveal';

const benefits = [
  { emoji: '🥛', title: 'Cremoso', text: 'Iogurtes com textura deliciosa.' },
  { emoji: '🍓', title: 'Sabores', text: 'Diversos sabores para escolher.' },
  { emoji: '❄️', title: 'Fresco', text: 'Produto preparado e conservado adequadamente.' },
  { emoji: '❤️', title: 'Feito com carinho', text: 'Qualidade em cada produto.' },
];

export default function Benefits() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="bg-gradient-to-b from-cream-50 to-pink-soft/40 py-20">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className={`reveal rounded-4xl bg-white p-6 text-center shadow-soft ring-1 ring-grape-100 transition-transform hover:-translate-y-1 ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <span className="mx-auto grid h-16 w-16 animate-popIn place-items-center rounded-2xl bg-pink-soft text-3xl">
                {b.emoji}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-grape-700">
                {b.title}
              </h3>
              <p className="mt-1 text-sm text-grape-700/70">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
