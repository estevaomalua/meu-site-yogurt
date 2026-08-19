// Informações da loja — altere aqui o número do WhatsApp, contactos, etc.
export const siteConfig = {
  brand: 'Yogurito',
  tagline: 'Deliciosamente fresco.',
  // Número do WhatsApp no formato internacional, só dígitos (sem + nem espaços).
  // Ex: Angola -> 244XXXXXXXXX
  whatsappNumber: '244933932646',
  phone: '+244 933 932 646',
  instagram: 'https://instagram.com/yogurito',
  instagramHandle: '@yogurito',
  location: 'Luanda, Angola',
  hours: 'Seg–Sáb: 8h00 – 19h00',
  email: 'ola@yogurito.ao',
};

// Constrói o link do WhatsApp com a mensagem do pedido já preenchida.
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
