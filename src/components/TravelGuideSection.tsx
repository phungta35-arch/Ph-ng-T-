import React from 'react';
import { Compass, Navigation, ShieldCheck, Shirt, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { TRAVEL_GUIDE } from '../data/villageData';

export const TravelGuideSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Kinh Nghiệm Chuyến Đi</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Cẩm Nang Du Lịch Sơn Thành
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Những thông tin hướng dẫn lộ trình di chuyển, chuẩn bị trang phục và lưu ý văn hóa giúp chuyến đi của bạn an toàn và trọn vẹn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Route Map Guide */}
          <div className="bg-emerald-50/60 dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-slate-700 space-y-6">
            <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
              <Navigation className="w-6 h-6 text-emerald-600" />
              Hướng Dẫn Lộ Trình Di Chuyển
            </h3>

            {TRAVEL_GUIDE.routes.map((r, idx) => (
              <div key={idx} className="space-y-3">
                <h4 className="font-semibold text-slate-900 dark:text-white text-base">{r.title}</h4>
                <div className="space-y-2">
                  {r.steps.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-3 p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                        {sIdx + 1}
                      </span>
                      <p className="leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Etiquette & Preparation Tips */}
          <div className="bg-emerald-50/60 dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-slate-700 space-y-6">
            <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-emerald-600" />
              Nét Đẹp Ứng Xử & Lưu Ý Văn Hóa
            </h3>

            <div className="space-y-3">
              {TRAVEL_GUIDE.tips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
