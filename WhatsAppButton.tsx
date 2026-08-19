import { MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppLink } from '@/data/siteConfig';
import { useCart } from '@/context/CartContext';
import { formatKz } from '@/data/products';

// Botão flutuante do WhatsApp — envia a mensagem com o pedido atual.
export default function WhatsAppButton() {
  const { items, totalPrice, totalItems } = useCart();

  let message = `Olá ${siteConfig.brand}! Gostaria de fazer um pedido.`;
  if (items.length > 0) {
    const lines = items.map(
      (i) => `• ${i.product.name} x${i.quantity} — ${formatKz(i.product.price * i.quantity)}`
    );
    message = [
      `Olá ${siteConfig.brand}! Quero fazer o seguinte pedido:`,
      '',
      ...lines,
      '',
      `Total: ${formatKz(totalPrice)} (${totalItems} itens)`,
    ].join('\n');
  }

  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-lemon-400 px-4 py-3 font-display font-bold text-grape-700 shadow-card transition-all hover:-translate-y-1 hover:bg-lemon-500"
      aria-label="Fazer pedido pelo WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[200px] group-hover:opacity-100 sm:inline">
        Fazer pedido pelo WhatsApp
      </span>
    </a>
  );
}
