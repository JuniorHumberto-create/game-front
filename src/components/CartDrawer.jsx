import React from 'react';
import { X, Trash2, Plus, Minus, CreditCard, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      {/* Overlay with blur */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity animate-fade-in"
        onClick={onClose}
      ></div>

      {/* Slide-out Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md glass border-l border-white/10 animate-fade-in flex flex-col shadow-3xl">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-white/5 relative bg-white/2">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <ShoppingBag size={20} className="text-primary" />
                <h2 className="text-2xl font-black font-heading tracking-tight uppercase italic">Resumen</h2>
              </div>
              <p className="text-xs font-bold text-text-muted uppercase tracking-widest">
                {cartCount} Elementos en tu arsenal
              </p>
            </div>
            <button 
              onClick={onClose}
              className="p-3 hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/10"
              aria-label="Cerrar"
            >
              <X size={24} />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-none">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mb-6 rotate-12">
                  <ShoppingBag size={40} className="text-text-muted" />
                </div>
                <h3 className="text-xl font-black mb-2 uppercase italic tracking-tight">Tu inventario está vacío</h3>
                <p className="text-text-muted text-sm font-medium mb-10 px-10">
                  Explora nuestra selección y añade hardware de élite a tu carrito.
                </p>
                <button 
                  onClick={onClose}
                  className="btn-primary"
                >
                  Regresar a la Tienda
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex gap-6 group relative">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#16161f] flex-shrink-0 border border-white/5 shadow-xl">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                        <span className="text-[9px] font-black text-primary uppercase tracking-widest">{item.category}</span>
                        <h4 className="font-heading font-extrabold text-base leading-tight group-hover:text-primary transition-colors">{item.name}</h4>
                       </div>
                       <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-text-muted hover:text-danger p-2 hover:bg-danger/10 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1 border border-white/5">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 hover:bg-white/5 hover:text-primary rounded-lg transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-black w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 hover:bg-white/5 hover:text-primary rounded-lg transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-xs text-text-muted font-bold line-through mb-1">${(item.price * 1.2).toFixed(2)}</p>
                        <p className="font-black text-lg text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout Footer Enhancement */}
          {cart.length > 0 && (
            <div className="p-8 border-t border-white/10 bg-white/2 relative overflow-hidden">
              {/* Subtle accent line */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
              
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-text-muted font-bold text-sm uppercase">Subtotal Neto</span>
                  <span className="font-black text-lg">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-muted font-bold text-sm uppercase">Descuentos</span>
                   <span className="font-black text-sm text-success">- $0.00</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-white/5">
                  <span className="text-white font-black text-lg uppercase italic italic">Total Arsenal</span>
                  <span className="font-black text-3xl text-primary glow-text">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="relative group">
                <button className="w-full btn-primary py-5 justify-center gap-4 text-xl tracking-tighter uppercase italic shadow-primary-glow">
                  <CreditCard size={24} />
                  Desplegar Pago
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 mt-6 py-3 bg-white/5 rounded-xl border border-white/5 border-dashed">
                <ShieldCheck size={16} className="text-success" />
                <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">Garantía Game-Live: 12 Meses Platinum</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
