import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-zinc-50 pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-50/90 z-10" />
        <img
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=2000"
          alt="Landscape"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-8">
            <MapPin className="w-3 h-3" />
            Explore the World with Us
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-zinc-900 leading-[0.9] mb-8">
            Sayohat <br />
            <span className="text-emerald-600 italic font-serif font-light">Yangi</span> Dunyo
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            SamoTur bilan hayotingizdagi eng unutilmas sayohatlarni boshlang. 
            Minimalizm va qulaylik uyg'unligida yangi ufqlarni kashf eting.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#tours"
              className="group flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white rounded-full text-lg font-medium hover:bg-zinc-800 transition-all active:scale-95"
            >
              Turlarni ko'rish
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="px-8 py-4 bg-white border border-zinc-200 text-zinc-900 rounded-full text-lg font-medium hover:bg-zinc-50 transition-all active:scale-95">
              Biz haqimizda
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-zinc-400">
        <div className="w-px h-12 bg-zinc-300 mx-auto mb-2" />
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
      </div>
    </section>
  );
};
