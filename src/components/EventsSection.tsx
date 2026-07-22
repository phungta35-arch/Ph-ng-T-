import React from 'react';
import { Calendar, MapPin, Sparkles, Clock, Tag } from 'lucide-react';
import { VILLAGE_EVENTS } from '../data/villageData';

export const EventsSection: React.FC = () => {
  return (
    <section id="sukien" className="py-12 sm:py-16 bg-gradient-to-b from-white via-emerald-50/20 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Đời Sống Cộng Đồng</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Lễ Hội & Sự Kiện Thôn Sơn Thành
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Những khoảnh khắc rộn rã niềm vui, tôn vinh truyền thống văn hóa và nhịp sống lao động hăng hái của bà con nhân dân.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {VILLAGE_EVENTS.map((event) => (
            <div
              key={event.id}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-emerald-100 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all space-y-4 relative overflow-hidden"
            >
              <div className="flex justify-between items-start gap-3">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                    {event.category === 'tourism' && '🎉 Hội du lịch & văn hóa'}
                    {event.category === 'festival' && '🪕 Lễ hội tâm linh cổ truyền'}
                    {event.category === 'agricultural' && '🍃 Mùa vụ nông nghiệp'}
                    {event.category === 'meeting' && '🛒 Sinh hoạt chợ phiên'}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {event.title}
                  </h3>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                  event.status === 'ongoing' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 animate-pulse' :
                  event.status === 'upcoming' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                  'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                }`}>
                  {event.status === 'ongoing' && 'Đang diễn ra'}
                  {event.status === 'upcoming' && 'Sắp tới'}
                  {event.status === 'annual' && 'Hàng năm'}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {event.description}
              </p>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Dương lịch: <strong>{event.date}</strong></span>
                </div>
                {event.lunarDate && (
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Âm lịch: <strong>{event.lunarDate}</strong></span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 sm:col-span-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Địa điểm: <strong>{event.location}</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
