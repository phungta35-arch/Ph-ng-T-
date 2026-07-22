import React, { useState } from 'react';
import { Edit3, Save, X, Check, Building, PhoneCall, Mail, MapPin, Sparkles, RefreshCw } from 'lucide-react';
import { VILLAGE_INFO } from '../data/villageData';

interface EditInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  villageInfo: typeof VILLAGE_INFO;
  onSaveInfo: (newInfo: typeof VILLAGE_INFO) => void;
}

export const EditInfoModal: React.FC<EditInfoModalProps> = ({
  isOpen,
  onClose,
  villageInfo,
  onSaveInfo
}) => {
  const [formData, setFormData] = useState<typeof VILLAGE_INFO>(villageInfo);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (field: keyof typeof VILLAGE_INFO, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleWeatherChange = (field: keyof typeof VILLAGE_INFO['weather'], value: string) => {
    setFormData(prev => ({
      ...prev,
      weather: {
        ...prev.weather,
        [field]: value
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveInfo(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1500);
  };

  const handleResetDefault = () => {
    setFormData(VILLAGE_INFO);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-500/30 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-green-900 text-white p-5 flex items-center justify-between shadow-md shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold shadow">
              <Edit3 className="w-5 h-5 text-emerald-950" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                <span>Chỉnh Sửa Thông Tin Trang Web</span>
                <Sparkles className="w-4 h-4 text-amber-300" />
              </h3>
              <p className="text-xs text-emerald-200">Cập nhật thông tin hành chính, điện thoại hotline & nội dung giới thiệu</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-2 rounded-full hover:bg-emerald-700/50 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-7 overflow-y-auto space-y-6 text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
          
          {savedSuccess && (
            <div className="p-4 bg-emerald-100 text-emerald-900 dark:bg-emerald-900/80 dark:text-emerald-200 rounded-2xl flex items-center gap-2 font-bold text-sm">
              <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Đã lưu cập nhật thông tin trang thành công!</span>
            </div>
          )}

          {/* Section 1: Thông tin hành chính */}
          <div className="space-y-4">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-400 text-sm uppercase tracking-wider border-b border-emerald-100 dark:border-slate-800 pb-2 flex items-center gap-2">
              <Building className="w-4 h-4 text-emerald-600" />
              1. Thông Tin Hành Chính & Tên Thôn
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tên đơn vị / Thôn *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tên Xã / Phường</label>
                <input
                  type="text"
                  value={formData.commune}
                  onChange={(e) => handleChange('commune', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tên Tỉnh / Thành phố</label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => handleChange('district', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Địa chỉ đầy đủ</label>
              <input
                type="text"
                value={formData.fullAddress}
                onChange={(e) => handleChange('fullAddress', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>

          {/* Section 2: Liên hệ */}
          <div className="space-y-4">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-400 text-sm uppercase tracking-wider border-b border-emerald-100 dark:border-slate-800 pb-2 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              2. Đường Đây Nóng & Thông Tin Liên Hệ
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Hotline BQL *</label>
                <input
                  type="text"
                  required
                  value={formData.hotline}
                  onChange={(e) => handleChange('hotline', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-emerald-600 dark:text-emerald-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Số điện thoại phụ</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Hòm thư Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Khẩu hiệu / Slogan chính</label>
              <textarea
                rows={2}
                value={formData.slogan}
                onChange={(e) => handleChange('slogan', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>

          {/* Section 3: Thống kê & Khí hậu */}
          <div className="space-y-4">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-400 text-sm uppercase tracking-wider border-b border-emerald-100 dark:border-slate-800 pb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              3. Thống Kê Dân Cư & Khí Hậu
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Diện tích tự nhiên</label>
                <input
                  type="text"
                  value={formData.area}
                  onChange={(e) => handleChange('area', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Dân số & Hộ gia đình</label>
                <input
                  type="text"
                  value={formData.population}
                  onChange={(e) => handleChange('population', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nhiệt độ hiện tại</label>
                <input
                  type="text"
                  value={formData.weather.temp}
                  onChange={(e) => handleWeatherChange('temp', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Thời tiết</label>
                <input
                  type="text"
                  value={formData.weather.condition}
                  onChange={(e) => handleWeatherChange('condition', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Độ ẩm</label>
                <input
                  type="text"
                  value={formData.weather.humidity}
                  onChange={(e) => handleWeatherChange('humidity', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Chất lượng không khí</label>
                <input
                  type="text"
                  value={formData.weather.airQuality}
                  onChange={(e) => handleWeatherChange('airQuality', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Footer Action Buttons */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetDefault}
              className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-xs flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Khôi phục mặc định</span>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-300 cursor-pointer transition-colors"
              >
                Hủy bỏ
              </button>

              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Lưu Thay Đổi</span>
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
