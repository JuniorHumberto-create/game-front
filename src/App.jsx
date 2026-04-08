import React, { useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import AuthOverlay from './components/AuthOverlay';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <StoreProvider>
      <div className="min-h-screen bg-bg-deep selection:bg-primary selection:text-white">
        <Navbar 
          onOpenCart={() => setIsCartOpen(true)} 
          onOpenAuth={() => setIsAuthOpen(true)} 
        />
        
        <main>
          <Hero />
          <ProductGrid />
          
          {/* Why choose us section? */}
          <section className="py-20 border-t border-border/50 bg-[#08080a]">
            <div className="container grid md:grid-cols-3 gap-12 text-center">
              {[
                { title: "Calidad Certificada", desc: "Todos nuestros productos pasan por pruebas de rendimiento RIGUROSAS." },
                { title: "Soporte 24/7", desc: "Expertos en hardware listos para ayudarte con tu configuración perfecta." },
                { title: "Envío Prioritario", desc: "Recibe tus equipos en tiempo récord con nuestro envío premium." }
              ].map((item, i) => (
                <div key={i} className="animate-fade-in" style={{ animationDelay: `${0.2 * i}s` }}>
                  <h3 className="text-xl font-bold font-heading mb-3 text-primary">{item.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="py-12 border-t border-border bg-bg-deep">
          <div className="container text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">G</div>
              <span className="font-heading font-bold text-xl tracking-tighter">GAME-LIVE</span>
            </div>
            <p className="text-text-muted text-sm mb-6">© 2026 Game-Live. Elevando tu experiencia de juego al siguiente nivel.</p>
            <div className="flex justify-center gap-8 text-xs font-bold text-text-muted uppercase tracking-widest">
              <a href="#" className="hover:text-primary">Privacidad</a>
              <a href="#" className="hover:text-primary">Términos</a>
              <a href="#" className="hover:text-primary">Cookies</a>
            </div>
          </div>
        </footer>

        {/* Overlays */}
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <AuthOverlay isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      </div>
    </StoreProvider>
  );
}

export default App;
