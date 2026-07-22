import React from 'react';
import { TreePine, MapPin, PhoneCall, Mail, ChevronUp } from 'lucide-react';
import { VILLAGE_INFO } from '../data/villageData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenBooking: () => void;
  onOpenEditInfo?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking, onOpenEditInfo }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-emerald-950 text-white border-t border-emerald-800">
      
      {/* Top Footer Call to Action */}
      <div className="bg-emerald-900/80 border-b border-emerald-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-xl font-bold text-amber-300">Chào Mừng Quý Khách Đến Với Thôn Sơn Thành</h3>
            <p className="text-xs sm:text-sm text-emerald-100 mt-1">
              Trải nghiệm cảnh quan thiên nhiên trong lành và văn hóa đặc sắc người Dao Xã Hồ Thầu!
            </p>
          </div>
          <button
            onClick={onOpenBooking}
            className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-lg shrink-0 cursor-pointer"
          >
            Đăng Ký Ghé Thăm Homestay
          </button>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold">
                <TreePine className="w-6 h-6 text-emerald-950" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold tracking-tight text-white">{VILLAGE_INFO.name}</h4>
                <p className="text-xs text-amber-300 font-medium">{VILLAGE_INFO.commune} • {VILLAGE_INFO.district}</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-emerald-200 leading-relaxed">
              {VILLAGE_INFO.slogan}
            </p>

            <div className="space-y-2 text-xs text-emerald-300 pt-2">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{VILLAGE_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Hotline: <strong className="text-white">{VILLAGE_INFO.hotline}</strong> ({VILLAGE_INFO.phone})</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Email: {VILLAGE_INFO.email}</span>
              </p>
            </div>
          </div>

          {/* Nav Quick Links Column 1 */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-sm font-bold text-amber-300 uppercase tracking-wider">Danh Mục Tra Cứu</h5>
            <ul className="space-y-2 text-xs sm:text-sm text-emerald-200">
              <li>
                <button onClick={() => onNavigate('gioithieu')} className="hover:text-amber-300 transition-colors">Giới thiệu tổng quan</button>
              </li>
              <li>
                <button onClick={() => onNavigate('diemden')} className="hover:text-amber-300 transition-colors">Địa điểm du lịch & Check-in</button>
              </li>
              <li>
                <button onClick={() => onNavigate('vanhoa')} className="hover:text-amber-300 transition-colors">Văn hóa & Lễ Cấp Sắc</button>
              </li>
              <li>
                <button onClick={() => onNavigate('dacsan')} className="hover:text-amber-300 transition-colors">Trà Shan Tuyết & Đặc sản OCOP</button>
              </li>
            </ul>
          </div>

          {/* Nav Quick Links Column 2 */}
          <div className="lg:col-span-4 space-y-3">
            <h5 className="text-sm font-bold text-amber-300 uppercase tracking-wider">Cẩm Nang & Đặt Lịch</h5>
            <ul className="space-y-2 text-xs sm:text-sm text-emerald-200">
              <li>
                <button onClick={() => onNavigate('kinhte')} className="hover:text-amber-300 transition-colors">Kinh tế & Nông nghiệp sạch</button>
              </li>
              <li>
                <button onClick={() => onNavigate('sukien')} className="hover:text-amber-300 transition-colors">Sự kiện & Hội chợ phiên Hồ Thầu</button>
              </li>
              <li>
                <button onClick={() => onNavigate('thuvien')} className="hover:text-amber-300 transition-colors">Thư viện ảnh núi rừng Sơn Thành</button>
              </li>
              <li>
                <button onClick={() => onNavigate('camnhan')} className="hover:text-amber-300 transition-colors">Cẩm nang & Sổ tay kỷ niệm</button>
              </li>
              <li>
                <button onClick={() => onNavigate('lienhe')} className="hover:text-amber-300 transition-colors">Liên hệ BQL & Đặt Homestay</button>
              </li>
              {onOpenEditInfo && (
                <li>
                  <button onClick={onOpenEditInfo} className="hover:text-amber-300 transition-colors text-amber-400 font-semibold flex items-center gap-1">
                    <span>✏️ Chỉnh sửa thông tin trang</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 mt-8 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-400 gap-4">
          <p>© 2026 Thôn Sơn Thành - Xã Hồ Thầu - Tỉnh Tuyên Quang. Bảo lưu mọi quyền.</p>
          <div className="flex items-center space-x-4">
            <span>Cổng thông tin văn hóa & du lịch cộng đồng</span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer"
              title="Về đầu trang"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
