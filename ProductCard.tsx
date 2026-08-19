import { Plus, Check } from 'lucide-react';
import { type Product, formatKz } from '@/data/products';
import { useCart } from '@/context/CartContext';

const accentClasses: Record<Product['accent'], string> = {
  pink: 'from-pink-100 to-pink-soft',
  lemon: 'from-lemon-300/60 to-cream-100',
  grape: 'from-grape-100 to-grape-200',
  cream: 'from-cream-200 to-cream-100',
};

export default function ProductCard({ product }: { product: Product }) {
  const { add, lastAddedId } = useCart();
  const justAdded = lastAddedId === product.id;

  return (
    <article className="group flex flex-col overflow-hidden rounded-4xl bg-white shadow-soft ring-1 ring-grape-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-card">
      {/* Imagem com zoom suave no hover */}
      <div
        className={`relative overflow-hidden bg-gradient-to-b ${accentClasses[product.accent]}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-xl shadow-soft">
          {product.emoji}
        </span>
        <span className="absolute right-3 top-3 chip bg-white/90 font-display font-bold text-pink-500 shadow-soft">
          {formatKz(product.price)}
        </span>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold text-grape-700">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 font-body text-sm text-grape-700/70">
          {product.description}
        </p>
        <button
          onClick={() => add(product.id)}
          className="btn-primary mt-5 w-full"
          aria-label={`Adicionar ${product.name}`}
        >
          {justAdded ? (
            <>
              <Check className="h-5 w-5" /> Adicionado
            </>
          ) : (
            <>
              <Plus className="h-5 w-5" /> Adicionar
            </>
          )}
        </button>
      </div>
    </article>
  );
}
