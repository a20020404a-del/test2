
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Camera, Palette, Info } from 'lucide-react';
import { getAINailAdvice, generateNailConceptImage } from '../services/geminiService';
import { AIAdvice } from '../types';

const AINailConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<AIAdvice | null>(null);
  const [conceptImage, setConceptImage] = useState<string | null>(null);
  const [generatingImage, setGeneratingImage] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    setAdvice(null);
    setConceptImage(null);
    try {
      const result = await getAINailAdvice(input);
      setAdvice(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!advice || generatingImage) return;
    setGeneratingImage(true);
    try {
      const img = await generateNailConceptImage(`${advice.title}: ${advice.description}`);
      setConceptImage(img);
    } catch (error) {
      console.error(error);
    } finally {
      setGeneratingImage(false);
    }
  };

  return (
    <section id="ai-consult" className="py-32 bg-stone-900 text-stone-50 overflow-hidden relative">
      {/* Cinematic Background Light */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.6em] text-amber-500/70 mb-4 block">Innovation & Luxury</span>
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6 tracking-wide italic">AI Design Concierge</h2>
          <p className="text-stone-400 text-sm max-w-2xl mx-auto leading-loose tracking-wider">
            あなたの装いや、特別な日の想い、今の気分を。AIコンシェルジュが、<br className="hidden md:block" />
            まだ見ぬ「理想の指先」をアーティスティックに描き出します。
          </p>
        </div>

        <div className="glass border border-white/5 rounded-sm shadow-2xl overflow-hidden text-stone-900">
          <div className="p-8 md:p-16">
            <form onSubmit={handleSubmit} className="relative mb-16">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="例: パリの朝霧のような、静かで透明感のあるデザイン"
                className="w-full bg-white/50 border-b border-stone-300 py-6 pr-20 text-lg focus:outline-none focus:border-stone-900 transition-colors placeholder:text-stone-300 font-light italic"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-4 text-stone-900 hover:text-amber-700 transition-colors"
              >
                {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Send className="h-6 w-6" />}
              </button>
            </form>

            {advice && (
              <div className="animate-fade-up grid lg:grid-cols-12 gap-16">
                <div className="lg:col-span-7 space-y-12">
                  <div className="border-l-2 border-stone-900 pl-8">
                    <h3 className="text-3xl font-serif font-light text-stone-900 mb-6 italic">{advice.title}</h3>
                    <p className="text-stone-600 leading-loose text-sm tracking-wide">{advice.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 flex items-center">
                        <Palette className="h-3 w-3 mr-2" />
                        Palette
                      </h4>
                      <div className="flex -space-x-2">
                        {advice.colorPalette.map((color, i) => (
                          <div
                            key={i}
                            className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                            style={{ backgroundColor: color }}
                          ></div>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 flex items-center">
                        <Info className="h-3 w-3 mr-2" />
                        Stylist Advice
                      </h4>
                      <ul className="space-y-2">
                        {advice.tips.map((tip, i) => (
                          <li key={i} className="text-[11px] text-stone-500 leading-relaxed italic">• {tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="aspect-[4/5] bg-stone-100/50 rounded-sm relative overflow-hidden group border border-stone-200">
                    {conceptImage ? (
                      <img src={conceptImage} alt="AI Concept" className="w-full h-full object-cover reveal-anim" />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                        <div className="w-12 h-12 border border-stone-300 rounded-full flex items-center justify-center mb-6">
                          {generatingImage ? <Loader2 className="h-5 w-5 animate-spin text-stone-400" /> : <Camera className="h-5 w-5 text-stone-300" />}
                        </div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 mb-8 leading-loose">
                          {generatingImage ? 'Generating Concept Image...' : '提案されたコンセプトを可視化します'}
                        </p>
                        <button
                          onClick={handleGenerateImage}
                          disabled={generatingImage}
                          className="px-8 py-3 bg-stone-900 text-stone-50 text-[10px] uppercase tracking-[0.3em] hover:bg-stone-800 transition-all"
                        >
                          Visualize Concept
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-12 flex justify-center pt-8">
                   <button className="bg-stone-900 text-stone-50 px-16 py-5 rounded-sm text-[10px] uppercase tracking-[0.4em] hover:bg-stone-800 transition-all shadow-2xl">
                    Make a Reservation with this Design
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AINailConsultant;
