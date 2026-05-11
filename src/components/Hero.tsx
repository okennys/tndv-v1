import { motion } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";

export function Hero() {
  const [activeVideo, setActiveVideo] = useState(0);
  const videos = ["/video1.mp4", "/video2.mp4"];

  const handleEnded = () => {
    setActiveVideo((prev) => (prev + 1) % videos.length);
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center bg-brand-900 pt-20 overflow-hidden">
      {/* Background patterns/images */}
      <div className="absolute inset-0 z-0 bg-brand-900 overflow-hidden">
        {videos.map((vid, index) => (
          <video
            key={vid}
            ref={(el) => {
              if (el) {
                el.muted = true;
                if (index === activeVideo) {
                  el.play().catch((err) => console.warn("Autoplay bloqueado:", err));
                }
              }
            }}
            src={vid}
            autoPlay
            playsInline
            onEnded={index === activeVideo ? handleEnded : undefined}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 pointer-events-none ${
              index === activeVideo ? "opacity-40" : "opacity-0"
            }`}
          />
        ))}
        {/* Overlays for legibility */}
        <div className="absolute inset-0 bg-brand-900/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/80 to-transparent md:w-3/4"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-transparent to-brand-900/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-500 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
            TNDV GROUP
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-05xl font-serif font-bold text-white leading-tight mb-6">
            Transformando gestão tributária em <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-500">
              vantagem competitiva.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
            Escritório especializado em planejamento tributário estratégico, com mais de 20 anos de atuação no cenário tributário brasileiro. Combinamos expertise técnica, visão analítica e uma abordagem verdadeiramente personalizada para entregar soluções que vão além da conformidade fiscal — geramos valor real para o negócio.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#solucoes"
              className="inline-flex justify-center items-center gap-2 bg-accent-500 hover:bg-accent-400 text-white px-8 py-4 rounded-full text-base font-medium transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-accent-500/30"
            >
              Conheça nossas soluções
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:block relative"
        >
          {/* Dashboard/Stats Abstract Graphic */}
          <div className="relative rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-8 border-b border-slate-700 pb-4">
              <div>
                <p className="text-sm text-slate-400 font-medium tracking-wider uppercase mb-1">Redução Estimada</p>
                <div className="text-3xl font-serif font-bold text-white">Até 24%</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-accent-500/20 flex items-center justify-center border border-accent-500/30">
                <ChevronRight className="w-6 h-6 text-accent-400" />
              </div>
            </div>
            
            <div className="space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-accent-500' : 'bg-slate-600'}`}></div>
                  <div className="flex-1 h-3 rounded-full bg-slate-700 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${85 - i * 15}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                      className={`h-full ${i === 0 ? 'bg-accent-500' : 'bg-slate-500'}`}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-brand-900 border border-slate-700 p-4 rounded-xl shadow-xl flex items-center gap-4">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-brand-900 object-cover" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop" alt="Consultor" />
                <img className="w-10 h-10 rounded-full border-2 border-brand-900 object-cover" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop" alt="Especialista" />
                <div className="w-10 h-10 rounded-full border-2 border-brand-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-white">+50</div>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Equipe de Especialistas</p>
                <p className="text-xs text-slate-400">Ao seu dispor</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
