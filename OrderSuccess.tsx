import { Printer, MessageCircle, CheckCircle2 } from 'lucide-react';
import { type OrderInfo } from './OrderForm';
import { formatKz } from '@/data/products';

interface OrderSuccessProps {
  order: OrderInfo;
  whatsappLink: string;
}

export default function OrderSuccess({ order, whatsappLink }: OrderSuccessProps) {
  return (
    <div className="text-center">
      <div className="mx-auto grid h-16 w-16 animate-popIn place-items-center rounded-full bg-pink-soft">
        <CheckCircle2 className="h-9 w-9 text-pink-500" />
      </div>
      <h2 className="mt-4 font-display text-2xl font-extrabold text-grape-700">
        Pedido realizado com sucesso!
      </h2>
      <p className="mt-1 text-sm text-grape-700/70">
        Nº do pedido{' '}
        <span className="font-display font-bold text-pink-500">{order.id}</span>
      </p>

      {/* Recibo imprimível */}
      <div className="mt-5 rounded-3xl bg-white p-5 text-left shadow-soft">
        <div className="flex items-center justify-between border-b border-dashed border-grape-200 pb-3">
          <span className="font-display font-bold text-grape-700">
            Recibo #{order.id}
          </span>
          <span className="text-xs text-grape-700/60">{order.name}</span>
        </div>
        <ul className="mt-3 space-y-1 text-sm text-grape-700/80">
          {order.items.map((i, idx) => (
            <li key={idx} className="flex justify-between">
              <span>
                {i.name} × {i.quantity}
              </span>
              <span>{formatKz(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-dashed border-grape-200 pt-3">
          <span className="font-semibold text-grape-700">Total</span>
          <span className="font-display font-extrabold text-pink-500">
            {formatKz(order.total)}
          </span>
        </div>
        <dl className="mt-4 space-y-1 text-sm text-grape-700/70">
          <div className="flex gap-2">
            <dt className="font-semibold">Endereço:</dt>
            <dd>{order.bairro}, {order.address}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold">Pagamento:</dt>
            <dd>{order.payment}</dd>
          </div>
          {order.notes && (
            <div className="flex gap-2">
              <dt className="font-semibold">Obs:</dt>
              <dd>{order.notes}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button onClick={() => window.print()} className="btn-ghost flex-1">
          <Printer className="h-5 w-5" /> Imprimir Pedido
        </button>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-lemon flex-1"
        >
          <MessageCircle className="h-5 w-5" /> Enviar pelo WhatsApp
        </a>
      </div>
    </div>
  );
}
