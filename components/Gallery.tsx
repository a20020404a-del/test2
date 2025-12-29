
import React from 'react';

const galleryItems = [
  { id: '1', url: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?q=80&w=800', size: 'large' },
  { id: '2', url: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=800', size: 'small' },
  { id: '3', url: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=800', size: 'small' },
  { id: '4', url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=800', size: 'medium' },
  { id: '5', url: 'https://images.unsplash.com/photo-1621235651582-74720932223a?q=80&w=800', size: 'medium' },
  { id: '6', url: 'https://images.unsplash.com/photo-1610992015732-2449b0c26670?q=80&w=800', size: 'small' },
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col items-center mb-24">
          <span className="text-[10px] uppercase tracking-[0.6em] text-stone-400 mb-4">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-stone-900 tracking-tight italic">Collection</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
          {/* Item 1 - Large */}
          <div className="col-span-2 md:row-span-2 relative group overflow-hidden bg-stone-100">
            <img src={galleryItems[0].url} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt="" />
            <div className="absolute inset-0 bg-stone-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          
          {/* Item 2 */}
          <div className="aspect-square relative group overflow-hidden bg-stone-100">
            <img src={galleryItems[1].url} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt="" />
          </div>
          
          {/* Item 3 */}
          <div className="aspect-square relative group overflow-hidden bg-stone-100">
            <img src={galleryItems[2].url} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt="" />
          </div>

          {/* Item 4 */}
          <div className="col-span-2 aspect-[16/9] md:aspect-auto relative group overflow-hidden bg-stone-100">
            <img src={galleryItems[3].url} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt="" />
          </div>

          {/* Item 5 */}
          <div className="aspect-square relative group overflow-hidden bg-stone-100">
            <img src={galleryItems[4].url} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt="" />
          </div>

          {/* Item 6 */}
          <div className="aspect-square relative group overflow-hidden bg-stone-100">
            <img src={galleryItems[5].url} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt="" />
          </div>
        </div>

        <div className="mt-24 text-center">
           <a href="https://instagram.com" className="text-[10px] uppercase tracking-[0.4em] text-stone-400 hover:text-stone-900 transition-colors inline-flex items-center">
             Explore more on Instagram <span className="ml-3 w-12 h-[1px] bg-stone-300"></span>
           </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
