import { products } from '@/data/products';
import ProductCard from './ProductCard';
import { useReveal } from '@/hooks/useReveal';

export default function Products() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="produtos" className="bg-cream-50 py-20">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`reveal mx-auto max-w-2xl text-center ${visible ? 'is-visible' : ''}`}
        >
          <span className="chip bg-grape-100 text-grape-700">Os nossos sabores</span>
          <h2 className="section-title mt-4">Escolha o seu sabor favorito</h2>
          <p className="mt-4 font-body text-grape-700/70">
            Cada iogurte é preparado com ingredientes selecionados para dar o
            melhor de si ao seu paladar.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <div
              key={p.id}
              className={`reveal ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
