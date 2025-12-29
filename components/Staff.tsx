
import React from 'react';

const Staff: React.FC = () => {
  return (
    <section id="staff" className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-[0.6em] text-stone-400 mb-8 block">Owner Stylist</span>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">
            {/* Minimal Circular Icon (LINE style) */}
            <div className="relative flex-shrink-0">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-stone-100 shadow-lg">
                <img 
                  src="https://res.cloudinary.com/dnmpt5bel/image/upload/v1767019370/unnamed_2_kfrhex.jpg" 
                  alt="木村真麻" 
                  className="w-full h-full object-cover grayscale-[10%]"
                />
              </div>
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-amber-500 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-[8px] text-white">✦</span>
              </div>
            </div>

            {/* Staff Details */}
            <div className="text-center md:text-left pt-2">
              <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-2 tracking-tight italic">
                Maasa Kimura
              </h2>
              <p className="text-stone-400 text-sm font-serif mb-8 tracking-[0.3em]">木村 真麻</p>
              
              <div className="max-w-xl space-y-6 text-stone-500 text-sm leading-loose tracking-wide font-light">
                <p>
                  都内の一等地のサロンにて長年トップカラーリスト・ネイリストとして活躍。
                  2024年、よりパーソナルで贅沢な時間を提供するため「LUMIÈRE」をオープンいたしました。
                </p>
                <p>
                  お客様一人ひとりの肌色を最も美しく見せるパーソナルカラーの提案と、
                  日常に溶け込む洗練されたニュアンスアートを得意としています。
                </p>
                <div className="pt-6 border-t border-stone-50 italic text-[11px] text-stone-400">
                  "指先から生まれる、ささやかで確かな幸せを大切にしています。"
                </div>
              </div>

              <div className="mt-8 flex justify-center md:justify-start space-x-8">
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-900 mb-1">Qualification</h4>
                  <p className="text-[11px] text-stone-500">JNA 1級ネイリスト / 色彩検定 1級</p>
                </div>
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-900 mb-1">Art Style</h4>
                  <p className="text-[11px] text-stone-500">Nuance, Minimalist Luxury</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Staff;
