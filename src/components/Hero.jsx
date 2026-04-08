import React from 'react';
import { ArrowRight, Zap, Target, Rocket, Activity } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-12 lg:pt-24 pb-32 overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/20 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
      
      {/* Decorative Lines */}
      <div className="absolute top-40 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-[1.2] text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border border-white/10 text-accent mb-8 animate-fade-in shadow-xl">
              <span className="flex h-2 w-2 rounded-full bg-accent animate-ping"></span>
              <span className="text-[11px] font-black tracking-widest uppercase italic">The 2026 Collection is Here</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter uppercase italic">
              Level up <br />
              <span className="glow-text text-primary">Your Game</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-muted mb-12 max-w-xl mx-auto lg:mx-0 font-medium">
              Equípate con hardware de grado militar y periféricos de alto rendimiento. 
              En Game-Live no solo vendemos tecnología, vendemos ventaja competitiva.
            </p>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <button className="btn-primary py-5 px-10 text-lg shadow-primary-glow">
                Comprar Ahora
                <Rocket size={20} className="animate-float" />
              </button>
              
              <button className="flex items-center gap-3 px-6 py-5 rounded-xl border border-white/10 font-bold hover:bg-white/5 transition-all group">
                <Activity size={20} className="text-accent group-hover:rotate-12 transition-transform" />
                <span>Ver Benchmarks</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-8 max-w-sm mx-auto lg:mx-0">
              <div>
                <p className="text-2xl font-black font-heading text-white">50k+</p>
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Clientes</p>
              </div>
              <div>
                <p className="text-2xl font-black font-heading text-white">2.4ms</p>
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Latencia</p>
              </div>
              <div>
                <p className="text-2xl font-black font-heading text-white">24/7</p>
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Soporte</p>
              </div>
            </div>
          </div>

          <div className="flex-1 relative order-first lg:order-last">
            <div className="relative z-10 group">
              {/* Main Image Container */}
              <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-3xl shadow-primary/20 bg-bg-card aspect-[4/5] lg:aspect-auto">
                <img 
                  src="https://images.unsplash.com/photo-1624705002846-619280e89356?auto=format&fit=crop&q=80&w=1200" 
                  alt="High Tech Gear" 
                  className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/80 via-transparent to-transparent"></div>
              </div>

              {/* Floating Floating Cards */}
              <div className="absolute -top-10 -right-10 glass p-6 rounded-3xl border border-white/10 shadow-2xl animate-float hidden md:block" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                    <Zap size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted font-bold">Rendimiento</p>
                    <p className="text-lg font-black font-heading">+45% FPS</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 glass p-5 rounded-2xl border border-white/10 shadow-2xl animate-float md:block hidden">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-bg-deep bg-primary flex items-center justify-center text-[10px] font-bold">
                        U
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] font-bold text-white">Unidos al directo</p>
                </div>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 rounded-[3rem] group-hover:bg-primary/30 transition-all"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
