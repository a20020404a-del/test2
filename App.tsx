
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Staff from './components/Staff';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen selection:bg-stone-200 selection:text-stone-900">
      <Navbar />
      <main>
        {/* HERO SECTION */}
        <Hero />
        
        {/* PHILOSOPHY SECTION */}
        <section id="about" className="py-32 md:py-48 bg-white border-b border-stone-50">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="flex flex-col items-center text-center">
              <span className="text-[10px] uppercase tracking-[0.6em] text-stone-400 mb-8 block">Our Philosophy</span>
              
              <div className="max-w-3xl relative">
                {/* Decoration Background Text */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-stone-50 text-[15vw] font-serif select-none -z-10 opacity-70 whitespace-nowrap">
                  Radiance
                </div>
                
                <h2 className="text-4xl md:text-6xl font-serif font-light text-stone-900 mb-16 leading-tight tracking-tight italic relative z-10">
                  指先から、<br className="md:hidden" />静かなる自信を。
                </h2>
                
                <div className="space-y-10 text-stone-600 leading-[2.2] text-sm md:text-base tracking-widest font-light relative z-10">
                  <p>
                    ルミエールが追求するのは、単なる装飾ではありません。<br className="hidden md:block" />
                    それは、日々の仕草ひとつひとつに品格を与え、心までも輝かせる「光（Lumière）」そのものです。
                  </p>
                  <p>
                    プライベートサロンならではの、喧騒を忘れる静寂。<br className="hidden md:block" />
                    ネイリストが一人ひとりの感性に深く共鳴し、まだ言語化されていない「理想」をかたちにします。
                  </p>
                  <p>
                    自分自身を愛しみ、慈しむ時間。<br className="hidden md:block" />
                    その一分一秒が、ルミエールでの贅沢な体験となります。
                  </p>
                </div>

                <div className="mt-20">
                  <a href="#staff" className="text-[10px] uppercase tracking-[0.4em] text-stone-900 border-b border-stone-900 pb-2 hover:text-amber-700 hover:border-amber-700 transition-all">
                    Meet Our Stylist
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <Gallery />

        {/* STAFF INTRODUCTION */}
        <Staff />

        {/* SERVICE MENU SECTION */}
        <Services />
        
        {/* CINEMATIC REVIEW SECTION */}
        <section className="py-48 bg-[#FDFBF7] relative overflow-hidden">
           <div className="max-w-4xl mx-auto px-6 text-center">
             <div className="text-amber-500/40 mb-12 flex justify-center space-x-1">
                <span className="text-2xl">✧</span>
                <span className="text-2xl">✧</span>
                <span className="text-2xl">✧</span>
             </div>
             <blockquote className="text-3xl md:text-4xl font-serif italic text-stone-800 mb-16 leading-relaxed font-light">
               "一歩足を踏み入れた瞬間から、特別な物語が始まるような感覚。技術の高さはもちろん、私の抽象的な要望を完璧に汲み取ってくれるネイリストさんの感性に、心から信頼を寄せています。"
             </blockquote>
             <cite className="text-[10px] uppercase tracking-[0.6em] text-stone-400 not-italic block">— Madame S, VIP Client</cite>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
