import React from 'react';
import { Compass, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Compass className="w-8 h-8 text-emerald-500" />
              <span className="text-2xl font-bold tracking-tighter">SamoTur</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Biz bilan dunyoni kashf eting. Sifatli va unutilmas sayohatlar kafolati.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-zinc-500">Kompaniya</h4>
            <ul className="space-y-4 text-sm font-medium text-zinc-300">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Biz haqimizda</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Turlar</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Vakansiyalar</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-zinc-500">Yordam</h4>
            <ul className="space-y-4 text-sm font-medium text-zinc-300">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Qo'llab-quvvatlash</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Maxfiylik siyosati</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Shartlar</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-zinc-500">Kontaktlar</h4>
            <ul className="space-y-4 text-sm font-medium text-zinc-300">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-500" />
                +998 90 123 45 67
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-500" />
                info@samotur.uz
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-emerald-500" />
                Toshkent, O'zbekiston
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-zinc-500 text-xs">
            © 2026 SamoTur. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
