import React from 'react';
import { ShoppingCart, Star, Zap, Cpu } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useStore();
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="glass-card group p-5 flex flex-col h-full relative overflow-hidden">
      {/* Dynamic Background Pattern on Hover */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -translate-y-12 translate-x-12 group-hover:bg-primary/20 transition-all"></div>

      {/* Product Image Section */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-[#16161f] border border-white/5">
        <img 
          src={product.image} 
          alt={product.name} 
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${isOutOfStock ? 'grayscale opacity-40' : ''}`}
        />
        
        {/* Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.discount > 0 && (
            <div className="bg-primary text-white text-[10px] font-black px-3 py-1.5 rounded-lg shadow-xl uppercase tracking-tighter">
              -{product.discount}% OFF
            </div>
          )}
          {product.category === 'Laptops' && (
            <div className="bg-accent/20 backdrop-blur-md text-accent text-[9px] font-black px-3 py-1.5 rounded-lg border border-accent/30 uppercase">
              Elite Series
            </div>
          )}
        </div>

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-[4px]">
            <span className="bg-danger/20 text-danger border border-danger/30 px-5 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest shadow-2xl">
              Sin Existencias
            </span>
          </div>
        )}

        {/* Quick View / Add Floating Action (Visual Desktop Only) */}
        {!isOutOfStock && (
          <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button 
              onClick={() => addToCart(product)}
              className="w-12 h-12 bg-white text-black rounded-xl flex items-center justify-center shadow-2xl hover:bg-primary hover:text-white transition-all scale-90 hover:scale-100"
            >
              <ShoppingCart size={22} />
            </button>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-3 text-text-muted">
          <span className="text-[10px] font-black uppercase tracking-[0.15em]">{product.category}</span>
          <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-lg">
            <Star size={12} className="fill-warning text-warning" />
            <span className="text-xs font-black text-white">4.9</span>
          </div>
        </div>
        
        <h3 className="font-heading font-extrabold text-xl mb-2 leading-tight group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <p className="text-text-muted text-sm line-clamp-2 mb-6 font-medium leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Pricing and CTAs */}
      <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
        <div>
          <div className="flex items-end gap-3 mb-1">
            <span className="text-2xl font-black text-white leading-none">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-text-muted line-through font-bold mb-0.5">${product.originalPrice}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
             <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 10 ? 'bg-success shadow-[0_0_8px_var(--success)]' : product.stock > 0 ? 'bg-warning' : 'bg-danger'}`}></div>
             <p className={`text-[10px] font-black uppercase tracking-widest ${product.stock > 10 ? 'text-success' : product.stock > 0 ? 'text-warning' : 'text-danger'}`}>
              {product.stock > 10 ? 'Disponible' : product.stock > 0 ? `${product.stock} Unidades` : 'Agotado'}
            </p>
          </div>
        </div>

        {/* Mobile-visible Buy Button */}
        <button 
          onClick={() => addToCart(product)}
          disabled={isOutOfStock}
          className={`sm:hidden p-3 rounded-xl transition-all ${isOutOfStock ? 'bg-white/5 text-text-muted' : 'bg-primary/20 text-primary active:scale-95'}`}
        >
          <ShoppingCart size={20} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
