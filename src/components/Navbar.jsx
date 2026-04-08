import React, { useState } from 'react';
import { ShoppingCart, User, Search, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Navbar = ({ onOpenCart, onOpenAuth }) => {
  const { cartCount, user, logout } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 py-3 border-b border-white/5">
      <div className="container flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary-glow group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-2xl font-heading italic">G</span>
            </div>
            <div className="absolute -inset-1 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-xl font-black tracking-tighter leading-none bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">
              GAME-LIVE
            </span>
            <span className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase leading-none mt-1">Tech Store</span>
          </div>
        </div>

        {/* Navigation Links - Centered */}
        <div className="hidden lg:flex items-center gap-1">
          {['Laptops', 'Hardware', 'Periféricos', 'Monitores'].map((item) => (
            <a 
              key={item}
              href="#" 
              className="px-5 py-2 text-sm text-text-muted hover:text-white transition-all font-semibold rounded-lg hover:bg-white/5 flex items-center gap-1 group"
            >
              {item}
              <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>

        {/* Action Bar */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-white/5 border border-white/5 rounded-xl px-4 py-2 focus-within:border-primary/50 focus-within:bg-white/10 transition-all">
            <Search size={16} className="text-text-muted" />
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="bg-transparent border-none outline-none px-3 text-sm w-32 xl:w-48 text-text-main placeholder:text-text-muted/50"
            />
          </div>

          <div className="h-8 w-[1px] bg-white/10 mx-2 hidden sm:block"></div>

          {/* Cart Button */}
          <button 
            onClick={onOpenCart}
            className="p-2.5 hover:bg-white/5 rounded-xl transition-all relative group"
            aria-label="Carrito"
          >
            <ShoppingCart size={22} className="text-text-main group-hover:text-primary transition-colors" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-primary text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-bg-deep shadow-lg">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Section */}
          {user ? (
            <div className="flex items-center gap-3 pl-2 pr-2 py-1.5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all">
              <div className="w-8 h-8 bg-gradient-to-tr from-primary to-accent rounded-lg flex items-center justify-center text-xs font-black shadow-inner shadow-black/20">
                {user.username?.[0]?.toUpperCase()}
              </div>
              <span className="text-sm font-bold hidden xl:block">{user.username}</span>
              <button 
                onClick={logout}
                className="p-1.5 hover:text-danger hover:bg-danger/10 rounded-lg transition-all"
                title="Cerrar sesión"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="btn-primary !py-2.5 !px-5 text-sm"
            >
              <User size={16} />
              <span className="hidden sm:inline">Identificarse</span>
            </button>
          )}

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2 text-text-main hover:bg-white/5 rounded-xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Enhancement */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full glass border-t border-white/5 p-8 animate-fade-in shadow-2xl">
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              {['Laptops', 'Hardware', 'Periféricos', 'Monitores'].map((item) => (
                <a key={item} href="#" className="text-sm font-bold p-4 bg-white/5 rounded-xl border border-white/5 hover:border-primary/50 transition-all">
                  {item}
                </a>
              ))}
            </div>
            {!user && (
              <button 
                onClick={() => { onOpenAuth(); setIsMenuOpen(false); }}
                className="btn-primary w-full justify-center py-4 text-lg"
              >
                Acceder a Cuenta
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
