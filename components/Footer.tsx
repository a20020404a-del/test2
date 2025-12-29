
import React from 'react';
import { Instagram, Facebook, Phone, MapPin, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="access" className="bg-stone-900 text-stone-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <h2 className="text-2xl font-serif font-bold text-white mb-6">Lumière</h2>
            <p className="text-sm leading-relaxed mb-6">
              指先から始まる自信と輝き。洗練された技術と心温まるおもてなしで、最高のネイル体験をお届けします。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-rose-300 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-rose-300 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Access</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-rose-300 flex-shrink-0" />
                <span>〒150-0001 東京都渋谷区神宮前 1-2-3<br />ルミエールビル 2F</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-rose-300 flex-shrink-0" />
                <span>03-1234-5678</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Hours</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <Clock className="h-5 w-5 mr-3 text-rose-300 flex-shrink-0" />
                <div>
                  <p>平日: 11:00 - 21:00</p>
                  <p>土日祝: 10:00 - 19:00</p>
                  <p className="mt-2 text-stone-500">定休日: 火曜日・第3水曜日</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Newsletter</h3>
            <p className="text-sm mb-4">最新のデザインやキャンペーン情報をお届けします。</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-stone-800 border-none rounded-lg px-4 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-rose-300"
              />
              <button className="bg-stone-700 hover:bg-stone-600 px-4 py-2 rounded-lg text-white text-sm transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest uppercase">
          <p>&copy; 2024 Lumière Nail Studio. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
