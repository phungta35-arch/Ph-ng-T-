import React, { useState } from 'react';
import { Image as ImageIcon, Eye, X, Camera, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/villageData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'Tất cả hình ảnh' },
    { id: 'landscape', label: 'Cảnh quan núi rừng' },
    { id: 'people', label: 'Con người & Cuộc sống' },
    { id: 'food', label: 'Ẩm thực & Nông sản' },
    { id: 'events', label: 'Lễ hội & Sinh hoạt' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(g => g.category === activeCategory);

  return (
    <section id="thuvien" className="py-12 sm:py-16 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Thư Viện Ảnh Thôn Sơn Thành</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Khoảnh Khắc Đẹp Sơn Thành
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Ghi lại những bức ảnh khoảnh khắc ấn tượng về đất và người Thôn Sơn Thành, Xã Hồ Thầu, Tỉnh Tuyên Quang.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-emerald-700 text-white shadow-md scale-105'
                  : 'bg-emerald-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-800"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute bottom-0 inset-x-0 p-5 text-white transform translate-y-1 group-hover:translate-y-0 transition-transform space-y-1">
                <h3 className="text-base font-bold text-amber-300 flex items-center justify-between">
                  <span>{item.title}</span>
                  <Eye className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-xs text-slate-200 line-clamp-2">
                  {item.caption}
                </p>
                {item.photographer && (
                  <span className="text-[10px] text-emerald-300 block pt-1 font-medium">
                    📸 Tác giả: {item.photographer}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal Viewer */}
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fadeIn">
            <div className="relative max-w-4xl w-full bg-slate-900 text-white rounded-3xl overflow-hidden border border-emerald-500/30 shadow-2xl flex flex-col">
              
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-10 bg-slate-950/80 hover:bg-slate-950 text-white p-2.5 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 bg-slate-900 space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-amber-300">{lightboxItem.title}</h3>
                <p className="text-sm text-slate-200 leading-relaxed">{lightboxItem.caption}</p>
                {lightboxItem.photographer && (
                  <p className="text-xs text-emerald-400">📸 Ảnh chụp bởi: {lightboxItem.photographer}</p>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
