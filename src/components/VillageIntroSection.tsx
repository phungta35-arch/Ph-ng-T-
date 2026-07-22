import React from 'react';
import { Mountain, Users, Heart, Sun, Droplets, Wind, ShieldCheck, MapPin, ChevronRight, Sparkles } from 'lucide-react';
import { VILLAGE_INFO } from '../data/villageData';

interface VillageIntroSectionProps {
  onOpenBooking: () => void;
}

export const VillageIntroSection: React.FC<VillageIntroSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="gioithieu" className="py-12 sm:py-16 bg-gradient-to-b from-emerald-50 via-white to-emerald-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Tổng Quan & Bản Sắc</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Giới Thiệu Thôn Sơn Thành
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            Mảnh đất vùng cao trong lành thuộc xã Hồ Thầu, tỉnh Tuyên Quang — nơi hội tụ nét đẹp nguyên sơ của thiên nhiên và tình người nồng ấm.
          </p>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Column */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-emerald-100 dark:border-slate-700 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
                <Mountain className="w-6 h-6 text-emerald-600" />
                Vị Trí Địa Lý & Cảnh Quan Thiên Nhiên
              </h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                <strong>Thôn Sơn Thành</strong> thuộc xã Hồ Thầu, tỉnh Tuyên Quang. Thôn nằm ẩn mình giữa dãy núi cao trùng điệp, khí hậu mát mẻ quanh năm. Nơi đây sở hữu mảng xanh ngút ngàn của rừng nguyên sinh, những đồi chè Shan Tuyết cổ thụ rêu phong và những thửa ruộng bậc thang kỳ vĩ uốn lượn theo triền đồi.
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                Với cảnh quan còn giữ nguyên vẹn vẻ hoang sơ, không khí trong lành tinh khôi, Sơn Thành trở thành điểm đến lý tưởng cho những ai muốn rời xa ồn ào phố thị để hòa mình vào thiên nhiên và tìm lại sự cân bằng trong tâm hồn.
              </p>
            </div>

            {/* Cultural Identity Card */}
            <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-emerald-100 dark:border-slate-700 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
                <Users className="w-6 h-6 text-emerald-600" />
                Cộng Đồng Dân Cư & Truyền Thống Văn Hóa
              </h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                Thôn Sơn Thành hiện có <strong>{VILLAGE_INFO.population}</strong>, trong đó đồng bào dân tộc Dao Tiền, Dao Đỏ và Tày chiếm đa số. Người dân Sơn Thành nổi tiếng với tinh thần đoàn kết, cần cù lao động và gìn giữ nét văn hóa dân tộc sâu sắc qua các thế hệ.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-emerald-50 dark:bg-slate-700/50 rounded-xl text-center border border-emerald-100 dark:border-slate-600">
                  <span className="block text-sm font-bold text-emerald-800 dark:text-emerald-300">Lễ Cấp Sắc</span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">Nghi lễ trưởng thành</span>
                </div>
                <div className="p-3 bg-emerald-50 dark:bg-slate-700/50 rounded-xl text-center border border-emerald-100 dark:border-slate-600">
                  <span className="block text-sm font-bold text-emerald-800 dark:text-emerald-300">Páo Dung & Then</span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">Dân ca ngọt ngào</span>
                </div>
                <div className="p-3 bg-emerald-50 dark:bg-slate-700/50 rounded-xl text-center border border-emerald-100 dark:border-slate-600">
                  <span className="block text-sm font-bold text-emerald-800 dark:text-emerald-300">Nghệ Thuật Nhuộm Chàm</span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">Thêu thổ cẩm thủ công</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Sidebar Widget Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Weather & Climate Card */}
            <div className="bg-gradient-to-br from-emerald-800 to-green-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-emerald-700/40 rounded-full blur-2xl" />
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-semibold text-emerald-200 uppercase tracking-wide">Môi trường & Khí hậu</span>
                  <h4 className="text-lg font-bold">Hồ Thầu - Sơn Thành</h4>
                </div>
                <div className="p-2 bg-emerald-700/60 rounded-xl">
                  <Sun className="w-6 h-6 text-amber-300 animate-pulse" />
                </div>
              </div>

              <div className="flex items-baseline space-x-3 my-2">
                <span className="text-4xl font-extrabold text-amber-300">{VILLAGE_INFO.weather.temp}</span>
                <span className="text-sm text-emerald-100 font-medium">{VILLAGE_INFO.weather.condition}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-emerald-700/60 text-xs">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-emerald-300" />
                  <span>Độ ẩm: <strong>{VILLAGE_INFO.weather.humidity}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-emerald-300" />
                  <span>Không khí: <strong>{VILLAGE_INFO.weather.airQuality}</strong></span>
                </div>
              </div>
            </div>

            {/* Quick Fact Table Card */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-emerald-100 dark:border-slate-700 space-y-4">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                Thông Tin Hành Chính
              </h4>

              <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Đơn vị hành chính:</span>
                  <span className="font-semibold text-right">{VILLAGE_INFO.fullAddress}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Tổng diện tích:</span>
                  <span className="font-semibold">{VILLAGE_INFO.area}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Quy mô dân số:</span>
                  <span className="font-semibold">{VILLAGE_INFO.population}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Các dân tộc:</span>
                  <span className="font-semibold">{VILLAGE_INFO.ethnicities.join(', ')}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-500 dark:text-slate-400">Trọng điểm phát triển:</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">Du lịch sinh thái & Trà OCOP</span>
                </div>
              </div>

              <button
                onClick={onOpenBooking}
                className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
              >
                <span>Đặt Lịch Ghé Thăm Sơn Thành</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
