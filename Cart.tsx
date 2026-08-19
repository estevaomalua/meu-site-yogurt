import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatKz } from '@/data/products';

interface CartProps {
  onCheckout: () => void;
}

export default function Cart({ onCheckout }: CartProps) {
  const {
    items,
    isOpen,
    closeCart,
    increase,
    decrease,
    remove,
    totalPrice,
    totalItems,
  } = useCart();

  return (
    <>
      {/* Fundo escurecido */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-50 bg-grape-700/30 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Painel lateral */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-card transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b border-grape-100 bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-pink-500" />
            <h2 className="font-display text-xl font-bold text-grape-700">
              O seu carrinho
            </h2>
            {totalItems > 0 && (
              <span className="chip bg-pink-soft text-pink-500">{totalItems}</span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="grid h-9 w-9 place-items-center rounded-full bg-cream-100 text-grape-700 transition-colors hover:bg-pink-soft"
            aria-label="Fechar carrinho"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Lista de itens */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="text-6xl">🛒</span>
              <p className="mt-4 font-display text-xl font-bold text-grape-700">
                O carrinho está vazio
              </p>
              <p className="mt-2 text-sm text-grape-700/60">
                Adicione um iogurte delicioso para começar o seu pedido.
              </p>
              <button onClick={closeCart} className="btn-ghost mt-6">
                Ver produtos
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.product.id}
                  className="flex animate-slideInRight gap-3 rounded-3xl bg-white p-3 shadow-soft"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-20 w-20 flex-shrink-0 rounded-2xl object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-grape-700">
                        {item.product.name}
                      </h3>
                      <button
                        onClick={() => remove(item.product.id)}
                        className="text-grape-700/40 transition-colors hover:text-pink-500"
                        aria-label={`Remover ${item.product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-grape-700/60">
                      {formatKz(item.product.price)}
                    </p>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decrease(item.product.id)}
                          className="grid h-7 w-7 place-items-center rounded-full bg-cream-100 text-grape-700 transition-colors hover:bg-pink-soft hover:text-pink-500"
                          aria-label="Diminuir"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-display font-bold text-grape-700">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => increase(item.product.id)}
                          className="grid h-7 w-7 place-items-center rounded-full bg-cream-100 text-grape-700 transition-colors hover:bg-pink-soft hover:text-pink-500"
                          aria-label="Aumentar"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display font-bold text-pink-500">
                        {formatKz(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Rodapé com total */}
        {items.length > 0 && (
          <div className="border-t border-grape-100 bg-white px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="font-body font-semibold text-grape-700/70">
                Total
              </span>
              <span className="font-display text-2xl font-extrabold text-pink-500">
                {formatKz(totalPrice)}
              </span>
            </div>
            <button onClick={onCheckout} className="btn-primary mt-4 w-full">
              Finalizar Pedido
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
