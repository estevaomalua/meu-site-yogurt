import { useState } from 'react';
import { X, CheckCircle2, Printer, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatKz } from '@/data/products';
import { siteConfig, buildWhatsAppLink } from '@/data/siteConfig';
import OrderSuccess from './OrderSuccess';

export interface OrderInfo {
  id: string;
  name: string;
  phone: string;
  bairro: string;
  address: string;
  payment: string;
  notes: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
}

const paymentOptions = ['Dinheiro', 'Transferência', 'Multicaixa Express'];

interface OrderFormProps {
  open: boolean;
  onClose: () => void;
}

export default function OrderForm({ open, onClose }: OrderFormProps) {
  const { items, totalPrice, clear, closeCart } = useCart();
  const [order, setOrder] = useState<OrderInfo | null>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    bairro: '',
    address: '',
    payment: paymentOptions[0],
    notes: '',
  });

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newOrder: OrderInfo = {
      id: 'YGT-' + Math.floor(1000 + Math.random() * 9000),
      ...form,
      items: items.map((i) => ({
        name: i.product.name,
        quantity: i.quantity,
        price: i.product.price,
      })),
      total: totalPrice,
    };
    setOrder(newOrder);
    clear();
    closeCart();
  }

  function handleClose() {
    setOrder(null);
    setForm({
      name: '',
      phone: '',
      bairro: '',
      address: '',
      payment: paymentOptions[0],
      notes: '',
    });
    onClose();
  }

  // Mensagem pré-preenchida para o WhatsApp a partir do pedido confirmado.
  function whatsappMessageFromOrder(o: OrderInfo): string {
    const lines = [
      `Olá ${siteConfig.brand}! Quero confirmar o meu pedido.`,
      `*Pedido:* ${o.id}`,
      `*Nome:* ${o.name}`,
      '',
      '*Itens:*',
      ...o.items.map((i) => `• ${i.name} x${i.quantity} — ${formatKz(i.price * i.quantity)}`),
      '',
      `*Total:* ${formatKz(o.total)}`,
      `*Endereço:* ${o.bairro}, ${o.address}`,
      `*Pagamento:* ${o.payment}`,
    ];
    if (o.notes) lines.push(`*Obs:* ${o.notes}`);
    return lines.join('\n');
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-grape-700/40 backdrop-blur-sm sm:items-center">
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-5xl bg-cream-50 p-6 shadow-card animate-fadeIn sm:rounded-5xl">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white text-grape-700 shadow-soft hover:bg-pink-soft"
          aria-label="Fechar"
        >
          <X className="h-5 w-5" />
        </button>

        {order ? (
          <OrderSuccess
            order={order}
            whatsappLink={buildWhatsAppLink(whatsappMessageFromOrder(order))}
          />
        ) : (
          <>
            <h2 className="font-display text-2xl font-extrabold text-grape-700">
              Finalizar Pedido
            </h2>
            <p className="mt-1 text-sm text-grape-700/70">
              Preencha os seus dados para concluir a compra.
            </p>

            {items.length === 0 ? (
              <p className="mt-6 rounded-2xl bg-pink-soft p-4 text-center text-sm font-semibold text-pink-500">
                O carrinho está vazio. Adicione produtos antes de finalizar.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <Field label="Nome">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="O seu nome"
                    className="input"
                  />
                </Field>
                <Field label="Telefone">
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="9XX XXX XXX"
                    className="input"
                  />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Bairro">
                    <input
                      required
                      value={form.bairro}
                      onChange={(e) => setForm({ ...form, bairro: e.target.value })}
                      placeholder="Ex: Maianga"
                      className="input"
                    />
                  </Field>
                  <Field label="Endereço">
                    <input
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Rua, nº, referência"
                      className="input"
                    />
                  </Field>
                </div>
                <Field label="Forma de pagamento">
                  <select
                    value={form.payment}
                    onChange={(e) => setForm({ ...form, payment: e.target.value })}
                    className="input"
                  >
                    {paymentOptions.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Observações (opcional)">
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Alguma instrução especial?"
                    rows={2}
                    className="input resize-none"
                  />
                </Field>

                {/* Resumo */}
                <div className="rounded-3xl bg-white p-4 shadow-soft">
                  <p className="font-display text-sm font-bold text-grape-700">
                    Resumo do pedido
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-grape-700/70">
                    {items.map((i) => (
                      <li
                        key={i.product.id}
                        className="flex justify-between"
                      >
                        <span>
                          {i.product.name} × {i.quantity}
                        </span>
                        <span>{formatKz(i.product.price * i.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex justify-between border-t border-grape-100 pt-2">
                    <span className="font-semibold text-grape-700">Total</span>
                    <span className="font-display font-extrabold text-pink-500">
                      {formatKz(totalPrice)}
                    </span>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full">
                  <CheckCircle2 className="h-5 w-5" /> Confirmar Pedido
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-body text-sm font-semibold text-grape-700">
        {label}
      </span>
      {children}
    </label>
  );
}
