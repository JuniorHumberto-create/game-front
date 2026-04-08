import React, { useState, useEffect } from 'react';
import { X, Mail, Lock, User, Code, Globe, ArrowRight, ShieldCheck, Heart, AlertCircle, Loader2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const AuthOverlay = ({ isOpen, onClose }) => {
  const { loginUser, registerUser, loading, error, setError } = useStore();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: ''
  });

  // Clear errors when switching between login/register
  useEffect(() => {
    setError(null);
  }, [isLogin, setError]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    let result;
    
    if (isLogin) {
      result = await loginUser(formData.email, formData.password);
    } else {
      result = await registerUser(formData.username, formData.email, formData.password);
      if (result.success) {
        // Automatically switch to login or notify success
        setIsLogin(true);
        setError(null);
        alert('Registro exitoso. Ahora puedes iniciar sesión.');
        return;
      }
    }

    if (result.success && isLogin) {
      onClose();
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      {/* Dynamic Overlay */}
      <div 
        className="absolute inset-0 bg-black/95 backdrop-blur-2xl transition-opacity animate-fade-in"
        onClick={onClose}
      >
        {/* Background Decorative Blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full opacity-50"></div>
      </div>

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-[#0a0a0f] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(139,92,246,0.15)] animate-fade-in">
        
        {/* Visual Header */}
        <div className="h-32 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent flex items-center justify-center relative border-b border-white/5">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-3 hover:bg-white/5 rounded-2xl transition-all text-text-muted hover:text-white border border-transparent hover:border-white/10"
          >
            <X size={20} />
          </button>
          
          <div className="relative group">
            <div className="w-16 h-16 bg-bg-deep rounded-2xl flex items-center justify-center border border-white/10 shadow-3xl group-hover:scale-105 transition-transform duration-500">
               <span className="text-primary font-black text-4xl font-heading italic">G</span>
            </div>
            <div className="absolute -inset-2 bg-primary/20 blur-xl rounded-full opacity-50"></div>
          </div>
        </div>

        <div className="p-10 lg:p-14">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-black font-heading mb-3 tracking-tighter uppercase italic">
              {isLogin ? 'Retornar al Combat' : 'Iniciar Alistamiento'}
            </h2>
            <p className="text-text-muted text-sm font-medium">
              {isLogin ? 'Accede a tu cuenta de operador Game-Live.' : 'Únete a la nueva era del hardware competitivo.'}
            </p>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-danger/10 border border-danger/20 rounded-2xl flex items-center gap-3 text-danger animate-fade-in">
              <AlertCircle size={20} />
              <p className="text-sm font-bold">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Nombre de Operador</label>
                <div className="relative group">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
                  <input 
                    type="text" 
                    name="username"
                    required
                    disabled={loading}
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-primary/50 focus:bg-white/10 outline-none transition-all text-sm font-medium text-white disabled:opacity-50"
                    placeholder="E.g. Ghost_2026"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Correo de Enlace</label>
              <div className="relative group">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  name="email"
                  required
                  disabled={loading}
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-primary/50 focus:bg-white/10 outline-none transition-all text-sm font-medium text-white disabled:opacity-50"
                  placeholder="enlace@operativo.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Cripto-Clave</label>
                {isLogin && (
                  <button type="button" className="text-[10px] text-primary font-black uppercase tracking-widest hover:underline">Recuperar</button>
                )}
              </div>
              <div className="relative group">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
                <input 
                  type="password" 
                  name="password"
                  required
                  disabled={loading}
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:border-primary/50 focus:bg-white/10 outline-none transition-all text-sm font-medium text-white disabled:opacity-50"
                  placeholder="********"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary py-5 justify-center text-xl tracking-tighter uppercase italic shadow-primary-glow mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Autenticar' : 'Confirmar Registro'}
                  <ArrowRight size={22} />
                </>
              )}
            </button>
          </form>

          <div className="mt-12">
            <div className="relative flex items-center justify-center mb-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <span className="relative bg-[#0a0a0f] px-6 text-[10px] text-text-muted uppercase font-black tracking-[0.3em]">Protocolos Externos</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button disabled={loading} className="flex items-center justify-center gap-3 bg-white/3 border border-white/5 py-4 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all text-xs font-black uppercase tracking-widest disabled:opacity-50">
                <Globe size={18} className="text-text-muted" />
                Google
              </button>
              <button disabled={loading} className="flex items-center justify-center gap-3 bg-white/3 border border-white/5 py-4 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all text-xs font-black uppercase tracking-widest disabled:opacity-50">
                <Code size={18} className="text-text-muted" />
                Github
              </button>
            </div>
          </div>

          <p className="text-center mt-12 text-sm text-text-muted font-medium">
            {isLogin ? '¿Nuevo en el despliegue?' : '¿Ya tienes credenciales?'}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              disabled={loading}
              className="ml-3 text-primary font-black uppercase tracking-widest text-xs hover:underline decoration-2 underline-offset-4 transition-all disabled:opacity-50"
            >
              {isLogin ? 'Únete a la Red' : 'Sincronizar'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthOverlay;
