import React from 'react';
import { Compass, Sparkles, MapPin, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import { VILLAGE_INFO } from '../data/villageData';

interface HeroBannerProps {
  onExploreClick: () => void;
  onBookingClick: () => void;
  onOpenAiChat: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onBookingClick,
  onOpenAiChat
}) => {
  return (
    <div className="relative overflow-hidden bg-emerald-950 text-white min-h-[500px] lg:min-h-[580px] flex items-center">
      {/* Background image with gradient mask */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/80 to-emerald-900/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent opacity-90" />
      </div>

      {/* Decorative leaf/cloud pattern */}
      <div className="absolute right-0 top-0 w-1/3 h-full pointer-events-none opacity-10 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="max-w-3xl space-y-6">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-800/80 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm font-medium backdrop-blur-md shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Cổng Thông Tin Văn Hóa & Du Lịch Cộng Đồng</span>
          </div>

          {/* Main Hero Heading */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              THÔN SƠN THÀNH
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-emerald-300 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-amber-400 shrink-0" />
              <span>Xã Hồ Thầu - Tỉnh Tuyên Quang</span>
            </p>
          </div>

          {/* Descriptive Intro Paragraph */}
          <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed font-normal max-w-2xl">
            Sơn Thành là mảnh đất sơn thủy hữu tình mang đậm bản sắc văn hóa người Dao, Tày. Nơi ngụ cư của những cội chè Shan Tuyết cổ thụ hàng trăm năm tuổi, những thửa ruộng bậc thang uốn lượn vàng óng và những con người nồng hậu, hiếu khách.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onExploreClick}
              className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-6 py-3.5 rounded-xl text-sm sm:text-base shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Compass className="w-5 h-5 text-emerald-950" />
              <span>Khám Phá Sơn Thành</span>
              <ArrowRight className="w-4 h-4 text-emerald-950" />
            </button>

            <button
              onClick={onBookingClick}
              className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-6 py-3.5 rounded-xl text-sm sm:text-base shadow-lg transition-all cursor-pointer"
            >
              <HeartHandshake className="w-5 h-5" />
              <span>Trải Nghiệm Homestay</span>
            </button>

            <button
              onClick={onOpenAiChat}
              className="flex items-center space-x-2 bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 font-medium px-4 py-3.5 rounded-xl text-sm border border-emerald-600/50 transition-colors backdrop-blur-md cursor-pointer"
            >
              <span>Hỏi AI Sơn Thành</span>
            </button>
          </div>

          {/* Quick Statistic Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-emerald-800/60">
            <div className="bg-emerald-900/50 backdrop-blur-md p-3.5 rounded-xl border border-emerald-700/40 text-center">
              <span className="block text-2xl font-bold text-amber-300">1.250 ha</span>
              <span className="text-xs text-emerald-200">Diện tích tự nhiên</span>
            </div>
            <div className="bg-emerald-900/50 backdrop-blur-md p-3.5 rounded-xl border border-emerald-700/40 text-center">
              <span className="block text-2xl font-bold text-amber-300">185 hộ</span>
              <span className="text-xs text-emerald-200">820 nhân khẩu</span>
            </div>
            <div className="bg-emerald-900/50 backdrop-blur-md p-3.5 rounded-xl border border-emerald-700/40 text-center">
              <span className="block text-2xl font-bold text-amber-300">OCOP 4★</span>
              <span className="text-xs text-emerald-200">Trà Shan Tuyết cổ thụ</span>
            </div>
            <div className="bg-emerald-900/50 backdrop-blur-md p-3.5 rounded-xl border border-emerald-700/40 text-center">
              <span className="block text-2xl font-bold text-amber-300">22°C</span>
              <span className="text-xs text-emerald-200">Khí hậu mát lành</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
