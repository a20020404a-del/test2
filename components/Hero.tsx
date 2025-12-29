
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-100">
      {/* Background with slight zoom effect */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://res.cloudinary.com/dnmpt5bel/image/upload/v1767019855/Gemini_Generated_Image_2rtatg2rtatg2rta_l9zxtr.png"
          alt="Luxury Nail Art"
          className="w-full h-full object-cover opacity-90 scale-105 animate-[reveal_1.5s_ease-out]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-black/10"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <div className="animate-fade-up">
          <span className="block text-[10px] md:text-xs uppercase tracking-[0.5em] text-stone-800 mb-8 font-medium">
            Tokyo Private Salon & Art Studio
          </span>
          <h1 className="text-6xl md:text-9xl font-serif font-light text-stone-900 leading-tight mb-12 tracking-tight">
            The Art of <br />
            <span className="italic">Radiance</span>
          </h1>
          <p className="text-sm md:text-base text-stone-700 mb-12 max-w-lg mx-auto leading-relaxed font-light tracking-wide">
            指先から始まる、品格ある毎日。ルミエールは、<br className="hidden md:block" />
            あなた自身の美しさを引き出すプライベートな聖域です。
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a href="#services" className="group relative overflow-hidden bg-stone-900 text-stone-50 px-12 py-5 rounded-sm transition-all shadow-2xl">
              <span className="relative z-10 text-[10px] uppercase tracking-[0.4em]">Explore Service</span>
              <div className="absolute inset-0 bg-stone-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </a>
            <a href="#gallery" className="text-[10px] uppercase tracking-[0.4em] text-stone-800 border-b border-stone-400 pb-2 hover:text-amber-700 hover:border-amber-700 transition-all">
              View Collection
            </a>
          </div>
        </div>
      </div>

      {/* Floating lines decoration */}
      <div className="absolute left-12 bottom-12 hidden lg:block opacity-30">
        <div className="h-[1px] w-48 bg-stone-900"></div>
        <span className="text-[8px] uppercase tracking-[0.8em] mt-4 block text-stone-900">Est. 2024</span>
      </div>
    </section>
  );
};

export default Hero;
