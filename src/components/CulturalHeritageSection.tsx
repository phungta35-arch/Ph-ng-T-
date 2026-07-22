import React, { useState } from 'react';
import { Sparkles, Heart, BookOpen, Music, Utensils, Shirt, Flame, X } from 'lucide-react';
import { CULTURAL_ITEMS } from '../data/villageData';
import { CulturalItem } from '../types';

export const CulturalHeritageSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<CulturalItem | null>(null);

  return (
    <section id="vanhoa" className="py-12 sm:py-16 bg-emerald-950 text-white relative overflow-hidden">
      
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-900/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/80 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Di Sản & Truyền Thống</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Văn Hóa Đặc Sắc Thôn Sơn Thành
          </h2>
          <div className="w-20 h-1 bg-amber-400 mx-auto rounded-full" />
          <p className="text-emerald-100/90 text-base sm:text-lg">
            Nơi kết tinh kho tàng tri thức dân gian phong phú của đồng bào Dao, Tày qua từng nghi lễ, điệu hát, nếp áo thổ cẩm và bài thuốc núi rừng.
          </p>
        </div>

        {/* Culture Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CULTURAL_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group bg-emerald-900/60 hover:bg-emerald-900 rounded-2xl overflow-hidden border border-emerald-700/50 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer transform hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden bg-emerald-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/20 to-transparent" />
                <span className="absolute top-3 right-3 bg-amber-500 text-emerald-950 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow">
                  {item.ethnicGroup}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-amber-300 group-hover:text-amber-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-emerald-100/80 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-emerald-800/80 flex items-center justify-between text-xs text-amber-300 font-semibold">
                  <span>Khám phá nét đẹp</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Culture Item Modal */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
            <div className="bg-emerald-950 text-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-amber-400/30 max-h-[90vh] flex flex-col">
              
              <div className="relative h-60 bg-emerald-900">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent" />
                
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 bg-emerald-900/80 hover:bg-emerald-800 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 right-6 space-y-1">
                  <span className="bg-amber-400 text-emerald-950 text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {selectedItem.ethnicGroup}
                  </span>
                  <h3 className="text-2xl font-extrabold text-amber-300">{selectedItem.title}</h3>
                </div>
              </div>

              <div className="p-6 overflow-y-auto space-y-4 text-emerald-100 text-sm sm:text-base leading-relaxed">
                <div>
                  <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">Mô tả & Ý nghĩa di sản</h4>
                  <p>{selectedItem.description}</p>
                </div>

                <div className="p-4 bg-emerald-900/80 rounded-xl border border-emerald-700/60 space-y-2 text-xs sm:text-sm">
                  <div className="flex items-start gap-2">
                    <Heart className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Giá trị nhân văn:</strong> {selectedItem.significance}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Thời gian tổ chức / thực hiện:</strong> {selectedItem.period}</span>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-6 py-2.5 rounded-xl text-xs transition-all"
                  >
                    Đóng cửa sổ
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
