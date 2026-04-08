import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { useStore } from '../context/StoreContext';
import { Filter, SlidersHorizontal } from 'lucide-react';

const ProductGrid = () => {
  const { products } = useStore();
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', 'Laptops', 'Hardware', 'Periféricos', 'Monitores'];

  return (
    <section className="py-24 relative" id="products">
      {/* Decorative side text */}
      <div className="absolute left-4 top-24 -rotate-90 origin-left hidden xl:block">
        <span className="text-[10px] font-black tracking-[0.4em] text-text-muted/30 uppercase italic leading-none">
          High Performance Equipment
        </span>
      </div>

      <div className="container">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between items-center text-center md:text-left gap-8 mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black font-heading mb-6 leading-tight tracking-tighter">
              DOMINA EL <br />
              <span className="glow-text text-primary">CAMPO DE BATALLA</span>
            </h2>
            <p className="text-text-muted font-medium text-lg max-w-lg leading-relaxed">
              Equipamiento curado para entusiastas de alto nivel. 
              Cada pieza es seleccionada para ofrecer el máximo rendimiento en eSports.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-2 p-2 glass rounded-2xl border border-white/5">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black tracking-widest uppercase transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
              >
                {cat}
              </button>
            ))}
            <div className="w-[1px] h-6 bg-white/10 mx-2 hidden sm:block"></div>
            <button className="p-2.5 text-text-muted hover:text-primary transition-colors">
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10">
          {products
            .filter(p => activeCategory === 'Todos' || p.category === activeCategory)
            .map((product, idx) => (
              <div 
                key={product.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
        </div>

        {/* Load More Visual CTA */}
        <div className="mt-20 flex flex-col items-center justify-center">
          <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent mb-8"></div>
          <button className="px-10 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 hover:border-primary/50 transition-all group">
            <span className="group-hover:text-primary transition-colors italic uppercase tracking-widest text-sm">Explorar Catálogo Completo</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
