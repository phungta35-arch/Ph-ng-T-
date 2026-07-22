import React, { useState } from 'react';
import { 
  TreePine, 
  MapPin, 
  Compass, 
  Sparkles, 
  PhoneCall, 
  ShoppingBag, 
  Calendar, 
  Image as ImageIcon, 
  Menu, 
  X, 
  Bot, 
  Sun, 
  Moon,
  CloudSun,
  BookOpen,
  Edit3
} from 'lucide-react';
import { VILLAGE_INFO } from '../data/villageData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenAiChat: () => void;
  onOpenBookingModal: () => void;
  onOpenEditInfo?: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  villageInfo?: typeof VILLAGE_INFO;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenAiChat,
  onOpenBookingModal,
  onOpenEditInfo,
  isDarkMode,
  onToggleTheme,
  villageInfo = VILLAGE_INFO
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'gioithieu', label: 'Giới thiệu', icon: Compass },
    { id: 'diemden', label: 'Điểm du lịch', icon: MapPin },
    { id: 'vanhoa', label: 'Văn hóa Dao', icon: Sparkles },
    { id: 'dacsan', label: 'Đặc sản OCOP', icon: ShoppingBag },
    { id: 'kinhte', label: 'Kinh tế', icon: TreePine },
    { id: 'sukien', label: 'Lễ hội & Sự kiện', icon: Calendar },
    { id: 'thuvien', label: 'Thư viện ảnh', icon: ImageIcon },
    { id: 'camnhan', label: 'Cẩm nang & Sổ tay', icon: BookOpen },
    { id: 'lienhe', label: 'Liên hệ', icon: PhoneCall },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-emerald-900/90 text-white shadow-lg border-b border-emerald-700/50 transition-colors duration-300">
      {/* Top micro bar with village location & weather status */}
      <div className="bg-emerald-950/80 text-emerald-100 text-xs py-1.5 px-4 hidden md:flex justify-between items-center border-b border-emerald-800/40">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            {VILLAGE_INFO.fullAddress}
          </span>
          <span className="text-emerald-400">•</span>
          <span className="flex items-center gap-1.5 text-emerald-200">
            <CloudSun className="w-3.5 h-3.5 text-amber-300" />
            Thời tiết Hồ Thầu: <strong className="text-white">{VILLAGE_INFO.weather.temp}</strong> ({VILLAGE_INFO.weather.condition})
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-emerald-300">Hotline: <a href={`tel:${VILLAGE_INFO.hotline}`} className="hover:underline text-white font-semibold">{VILLAGE_INFO.hotline}</a></span>
          <span className="text-emerald-400">•</span>
          <button 
            onClick={onOpenAiChat}
            className="flex items-center gap-1 text-amber-300 hover:text-amber-200 transition-colors cursor-pointer font-medium"
          >
            <Bot className="w-3.5 h-3.5" />
            Trợ lý AI Sơn Thành
          </button>
        </div>
      </div>

      {/* Main navigation container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Village Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleItemClick('gioithieu')}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center text-emerald-950 font-bold shadow-md group-hover:scale-105 transition-transform">
              <TreePine className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-950" />
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-white leading-tight">
                THÔN SƠN THÀNH
              </h1>
              <p className="text-xs text-emerald-200 font-medium">
                Xã Hồ Thầu • Tỉnh Tuyên Quang
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs xl:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-700 text-white shadow-inner font-semibold'
                      : 'text-emerald-100 hover:bg-emerald-800/60 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 opacity-80" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Actions: AI Assistant, Homestay Booking & Theme */}
          <div className="hidden sm:flex items-center space-x-3">
            {onOpenEditInfo && (
              <button
                onClick={onOpenEditInfo}
                className="flex items-center space-x-1.5 bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 hover:text-white px-3 py-2 rounded-lg text-xs font-semibold border border-emerald-600/40 transition-all cursor-pointer shadow-sm"
                title="Sửa thông tin trang"
              >
                <Edit3 className="w-3.5 h-3.5 text-emerald-300" />
                <span>Sửa thông tin</span>
              </button>
            )}

            <button
              onClick={onOpenAiChat}
              className="flex items-center space-x-1.5 bg-emerald-800/80 hover:bg-emerald-700 text-amber-300 hover:text-amber-200 px-3 py-2 rounded-lg text-xs font-semibold border border-amber-400/30 transition-all cursor-pointer shadow-sm"
              title="Hỏi đáp AI về Sơn Thành"
            >
              <Bot className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Hỏi AI</span>
            </button>

            <button
              onClick={onOpenBookingModal}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-emerald-950 font-bold px-4 py-2 rounded-lg text-xs sm:text-sm shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              Đặt Homestay
            </button>

            <button
              onClick={onToggleTheme}
              className="p-2 text-emerald-200 hover:text-white hover:bg-emerald-800 rounded-lg transition-colors"
              title={isDarkMode ? 'Chuyển sang Chế độ Sáng' : 'Chuyển sang Chế độ Tối'}
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile menu toggle button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenAiChat}
              className="p-2 text-amber-300 bg-emerald-800 rounded-lg"
              title="Hỏi AI"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-emerald-100 hover:text-white hover:bg-emerald-800 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-emerald-950 border-t border-emerald-800 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-fadeIn">
          <div className="flex justify-between items-center pb-2 mb-2 border-b border-emerald-800/60 text-xs text-emerald-300">
            <span>📍 {VILLAGE_INFO.fullAddress}</span>
            <button onClick={onToggleTheme} className="flex items-center space-x-1 text-emerald-200">
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
              <span>{isDarkMode ? 'Sáng' : 'Tối'}</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2.5 rounded-lg text-xs font-medium text-left transition-colors ${
                    isActive
                      ? 'bg-emerald-700 text-white font-bold'
                      : 'bg-emerald-900/60 text-emerald-100 hover:bg-emerald-800'
                  }`}
                >
                  <Icon className="w-4 h-4 text-emerald-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-emerald-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingModal();
              }}
              className="w-full bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold py-2.5 rounded-lg text-sm shadow-md text-center"
            >
              Trải Nghiệm & Đặt Phòng Homestay
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
