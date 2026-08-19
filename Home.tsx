import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import Benefits from '@/components/Benefits';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import OrderForm from '@/components/OrderForm';
import WhatsAppButton from '@/components/WhatsAppButton';
import { useState } from 'react';

export default function Home() {
  const [orderOpen, setOrderOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream-50">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Benefits />
        <About />
        <Contact />
      </main>
      <Footer />

      {/* Carrinho lateral */}
      <Cart onCheckout={() => setOrderOpen(true)} />

      {/* Formulário de pedido */}
      <OrderForm open={orderOpen} onClose={() => setOrderOpen(false)} />

      {/* Botão flutuante do WhatsApp */}
      <WhatsAppButton />
    </div>
  );
}
