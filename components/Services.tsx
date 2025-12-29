
import React from 'react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: '1',
    name: 'Essential Gel',
    price: '¥8,000+',
    description: 'ベースから丁寧に仕上げるワンカラーまたはグラデーション。品格のある指先へ。',
    duration: '60 min'
  },
  {
    id: '2',
    name: 'Artisan Collection',
    price: '¥12,000+',
    description: '季節のインスピレーションに基づいた、繊細なアートピースを施します。',
    duration: '90 min'
  },
  {
    id: '3',
    name: 'Couture Nuance',
    price: '¥16,000+',
    description: 'お客様の感性とネイリストの技術が融合する、唯一無二のフルオーダー。',
    duration: '120 min'
  },
  {
    id: '4',
    name: 'Hand Ritual & Care',
    price: '¥6,000',
    description: '美しさは健やかな地爪から。贅沢な保湿と本格的なケア。',
    duration: '45 min'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-[#F9F7F4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.5em] text-stone-400 mb-4 block">Our Offerings</span>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-stone-900 mb-6 italic">Service Menu</h2>
            <p className="text-stone-500 text-sm leading-loose tracking-wide">
              ルミエールでは、一人ひとりの爪の状態に合わせたパーソナルな施術を行います。使用する商材はすべて厳選された最高級品のみ。静寂な時間の中で、美が紡ぎ出されます。
            </p>
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-stone-400 italic">
            All prices include tax.
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-24 gap-y-16">
          {services.map((service) => (
            <div key={service.id} className="group relative">
              <div className="flex justify-between items-baseline border-b border-stone-200 pb-4 mb-4">
                <h3 className="text-lg md:text-xl font-serif text-stone-800 tracking-wide">{service.name}</h3>
                <span className="text-lg text-amber-700 font-light">{service.price}</span>
              </div>
              <p className="text-stone-500 text-xs md:text-sm leading-relaxed mb-4">{service.description}</p>
              <div className="flex items-center text-[10px] uppercase tracking-widest text-stone-400 group-hover:text-stone-600 transition-colors">
                <span className="w-8 h-[1px] bg-stone-200 mr-3 group-hover:w-12 transition-all"></span>
                {service.duration}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <a href="#" className="inline-block border border-stone-900 px-16 py-4 text-[10px] uppercase tracking-[0.4em] text-stone-900 hover:bg-stone-900 hover:text-stone-50 transition-all duration-500">
            View Detail Catalog
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
