import React, { useState } from 'react';
import { MapPin, Compass, Calendar, Sparkles, CheckCircle2, Navigation, Eye, X, TreePine } from 'lucide-react';
import { VILLAGE_SPOTS } from '../data/villageData';
import { VillageSpot } from '../types';

interface InteractiveSpotMapProps {
  onSelectSpotForBooking?: (spotName: string) => void;
}

export const InteractiveSpotMap: React.FC<InteractiveSpotMapProps> = ({ onSelectSpotForBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalSpot, setActiveModalSpot] = useState<VillageSpot | null>(null);

  const categories = [
    { id: 'all', label: 'Tất cả điểm đến' },
    { id: 'natural', label: 'Cảnh quan thiên nhiên' },
    { id: 'cultural', label: 'Văn hóa bản địa' },
    { id: 'homestay', label: 'Homestay nghỉ dưỡng' },
    { id: 'agricultural', label: 'Nông sản & Đồi chè' },
  ];

  const filteredSpots = selectedCategory === 'all'
    ? VILLAGE_SPOTS
    : VILLAGE_SPOTS.filter(s => s.category === selectedCategory);

  return (
    <section id="diemden" className="py-12 sm:py-16 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Tiềm Năng Du Lịch & Khám Phá</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Điểm Đến Du Lịch Sơn Thành
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Khám phá những thắng cảnh thơ mộng, đỉnh săn mây và không gian trải nghiệm văn hóa độc đáo tại Sơn Thành.
          </p>
        </div>

        {/* Filter Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white shadow-md scale-105'
                  : 'bg-emerald-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Spot Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredSpots.map((spot) => (
            <div
              key={spot.id}
              className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-emerald-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image Container with overlay badge */}
              <div className="relative h-52 sm:h-60 overflow-hidden bg-slate-100 dark:bg-slate-700">
                <img
                  src={spot.image}
                  alt={spot.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <span className="absolute top-3 left-3 bg-emerald-900/90 backdrop-blur-md text-emerald-200 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/40">
                  {spot.category === 'natural' && '🌲 Thắng cảnh thiên nhiên'}
                  {spot.category === 'cultural' && '🪕 Văn hóa bản địa'}
                  {spot.category === 'homestay' && '🏡 Homestay nghỉ dưỡng'}
                  {spot.category === 'agricultural' && '🍃 Nông sản đồi chè'}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs text-emerald-300 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {spot.location}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {spot.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                    {spot.description}
                  </p>
                </div>

                {/* Highlights tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {spot.highlights.slice(0, 2).map((h, idx) => (
                    <span key={idx} className="text-[11px] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-md font-medium border border-emerald-200/60 dark:border-emerald-800/60">
                      ✓ {h}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    {spot.bestTimeToVisit}
                  </span>

                  <button
                    onClick={() => setActiveModalSpot(spot)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Chi Tiết</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Spot Detail Modal */}
        {activeModalSpot && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-500/30 max-h-[90vh] flex flex-col">
              
              {/* Modal Header Image */}
              <div className="relative h-64 sm:h-72 bg-slate-900 shrink-0">
                <img
                  src={activeModalSpot.image}
                  alt={activeModalSpot.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                <button
                  onClick={() => setActiveModalSpot(null)}
                  className="absolute top-4 right-4 bg-slate-950/60 hover:bg-slate-950 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                  <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {activeModalSpot.location}
                  </span>
                  <h3 className="text-xl sm:text-3xl font-extrabold">{activeModalSpot.name}</h3>
                </div>
              </div>

              {/* Modal Content Scrollable */}
              <div className="p-6 overflow-y-auto space-y-6 text-slate-800 dark:text-slate-200">
                
                <div>
                  <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-2">Giới thiệu chi tiết</h4>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeModalSpot.fullDetails}
                  </p>
                </div>

                {/* Activities List */}
                <div>
                  <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-3">Hoạt động trải nghiệm nổi bật</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeModalSpot.activities.map((act, idx) => (
                      <div key={idx} className="flex items-center space-x-2 p-2.5 bg-emerald-50 dark:bg-slate-800 rounded-xl border border-emerald-100 dark:border-slate-700 text-xs sm:text-sm">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Best Visit Time & Map Note */}
                <div className="p-4 bg-amber-50 dark:bg-slate-800 rounded-2xl border border-amber-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-amber-900 dark:text-amber-300 block">Thời điểm ghé thăm đẹp nhất:</span>
                    <span className="text-amber-800 dark:text-amber-200">{activeModalSpot.bestTimeToVisit}</span>
                  </div>
                  {onSelectSpotForBooking && (
                    <button
                      onClick={() => {
                        const name = activeModalSpot.name;
                        setActiveModalSpot(null);
                        onSelectSpotForBooking(name);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors shrink-0"
                    >
                      Đăng Ký Trải Nghiệm Điểm Này
                    </button>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
