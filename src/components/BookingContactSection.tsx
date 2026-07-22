import React, { useState, useEffect } from 'react';
import { PhoneCall, Mail, MapPin, Calendar, Users, HeartHandshake, CheckCircle2, X, FileSpreadsheet, Settings } from 'lucide-react';
import { VILLAGE_INFO } from '../data/villageData';
import { BookingFormState } from '../types';
import { GoogleSheetsSetupModal } from './GoogleSheetsSetupModal';

interface BookingContactSectionProps {
  initialSpotName?: string;
}

export const BookingContactSection: React.FC<BookingContactSectionProps> = ({ initialSpotName }) => {
  const [formData, setFormData] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    checkInDate: '',
    checkOutDate: '',
    guestCount: 2,
    homestayPreference: 'Homestay Bản Dao (Người Dao cổ)',
    specialRequests: initialSpotName ? `Đăng ký trải nghiệm tại: ${initialSpotName}` : '',
    services: ['Ăn uống ẩm thực bản địa', 'Tắm lá thuốc người Dao']
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSendingToSheets, setIsSendingToSheets] = useState(false);
  const [sheetsModalOpen, setSheetsModalOpen] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState<string>(() => {
    return localStorage.getItem('son_thanh_sheets_url') || '';
  });

  useEffect(() => {
    if (webhookUrl) {
      localStorage.setItem('son_thanh_sheets_url', webhookUrl);
    }
  }, [webhookUrl]);

  const availableServices = [
    'Ăn uống ẩm thực bản địa (Xôi ngũ sắc, Cá suối, Lợn đen)',
    'Tắm lá thuốc người Dao cổ truyền',
    'Hướng dẫn viên bản địa dắt đi trải nghiệm hái chè',
    'Chương trình văn nghệ & Đêm lửa trại'
  ];

  const handleServiceToggle = (service: string) => {
    if (formData.services.includes(service)) {
      setFormData({
        ...formData,
        services: formData.services.filter(s => s !== service)
      });
    } else {
      setFormData({
        ...formData,
        services: [...formData.services, service]
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    setIsSendingToSheets(true);

    // If Webhook URL is configured, push directly to Google Sheets
    if (webhookUrl.trim()) {
      try {
        await fetch(webhookUrl.trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: JSON.stringify(formData)
        });
      } catch (err) {
        console.error('Error submitting to Google Sheets:', err);
      }
    }

    setIsSendingToSheets(false);
    setIsSubmitted(true);
  };

  return (
    <section id="lienhe" className="py-12 sm:py-16 bg-gradient-to-b from-emerald-900 via-emerald-950 to-emerald-950 text-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-400/30">
            <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
            <span>Liên Hệ & Đặt Phòng</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Liên Hệ Ban Quản Lý & Đặt Homestay
          </h2>
          <div className="w-20 h-1 bg-amber-400 mx-auto rounded-full" />
          <p className="text-emerald-100/90 text-base sm:text-lg">
            Hãy liên hệ với Ban quản lý Thôn Sơn Thành hoặc gửi yêu cầu đặt phòng Homestay để trải nghiệm hành trình du lịch nồng ấm nhất!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Information Card */}
          <div className="lg:col-span-5 bg-emerald-900/80 p-6 sm:p-8 rounded-3xl border border-emerald-700/60 shadow-xl space-y-6">
            <h3 className="text-xl font-bold text-amber-300 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-amber-400" />
              Thông Tin Hành Chính & Liên Hệ
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-emerald-100">
              <div className="p-4 bg-emerald-950/60 rounded-2xl border border-emerald-800 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Địa chỉ chính thức:</strong>
                  <span>{VILLAGE_INFO.fullAddress}</span>
                </div>
              </div>

              <div className="p-4 bg-emerald-950/60 rounded-2xl border border-emerald-800 flex items-start gap-3">
                <PhoneCall className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Điện thoại Hotline BQL:</strong>
                  <a href={`tel:${VILLAGE_INFO.hotline}`} className="text-amber-300 font-bold hover:underline">
                    {VILLAGE_INFO.hotline}
                  </a> / <span>{VILLAGE_INFO.phone}</span>
                </div>
              </div>

              <div className="p-4 bg-emerald-950/60 rounded-2xl border border-emerald-800 flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Hòm thư điện tử:</strong>
                  <span>{VILLAGE_INFO.email}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-400/30 text-xs text-amber-200 space-y-1">
              <strong className="block text-amber-300 font-semibold">Giờ tiếp dân & đón du khách:</strong>
              <p>Mở cửa đón du khách các ngày trong tuần (bao gồm cả Thứ 7, Chủ Nhật và ngày lễ).</p>
            </div>
          </div>

          {/* Homestay Booking Request Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-6 sm:p-8 rounded-3xl shadow-2xl border border-emerald-500/30 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-emerald-600" />
              Đăng Ký Đặt Lịch Ghé Thăm & Homestay
            </h3>

            {isSubmitted ? (
              <div className="p-8 bg-emerald-50 dark:bg-slate-800 rounded-2xl text-center space-y-4 border border-emerald-200 dark:border-slate-700">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">Gửi Đăng Ký Thành Công!</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
                  Cảm ơn quý khách <strong>{formData.fullName}</strong>! Đại diện Ban Quản Lý / Gia chủ Homestay Thôn Sơn Thành sẽ liên hệ trực tiếp qua số điện thoại <strong>{formData.phone}</strong> trong vòng 1-2 giờ để chốt lịch và hỗ trợ chu đáo nhất.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-colors"
                >
                  Gửi Yêu Cầu Khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Họ và tên *</label>
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Số điện thoại *</label>
                    <input
                      type="tel"
                      required
                      placeholder="0912 345 678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Ngày đến (Dự kiến)</label>
                    <input
                      type="date"
                      value={formData.checkInDate}
                      onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Ngày về</label>
                    <input
                      type="date"
                      value={formData.checkOutDate}
                      onChange={(e) => setFormData({ ...formData, checkOutDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Số lượng khách</label>
                    <input
                      type="number"
                      min={1}
                      max={40}
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Lựa chọn loại Homestay</label>
                  <select
                    value={formData.homestayPreference}
                    onChange={(e) => setFormData({ ...formData, homestayPreference: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  >
                    <option value="Homestay Bản Dao (Người Dao cổ)">Homestay Bản Dao (Nhà sàn truyền thống người Dao)</option>
                    <option value="Homestay Đồi Chè Shan Tuyết">Homestay Đồi Chè (Cạnh đồi chè cổ thụ ngắm mây)</option>
                    <option value="Homestay Suối Nguồn">Homestay Suối Nguồn (Gần suối Cửa Rừng mát mẻ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Dịch vụ đi kèm mong muốn</label>
                  <div className="space-y-2">
                    {availableServices.map((srv, idx) => (
                      <label key={idx} className="flex items-center space-x-2.5 text-xs sm:text-sm cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.services.includes(srv)}
                          onChange={() => handleServiceToggle(srv)}
                          className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                        />
                        <span>{srv}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Ghi chú / Yêu cầu đặc biệt</label>
                  <textarea
                    rows={2}
                    placeholder="Ví dụ: Cần ăn chay / có trẻ nhỏ / đặt tắm thuốc lá người Dao..."
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSendingToSheets}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl text-sm transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSendingToSheets && <FileSpreadsheet className="w-4 h-4 animate-spin" />}
                  <span>{isSendingToSheets ? 'Đang gửi dữ liệu...' : 'Xác Nhận Đặt Lịch Chuyến Đi'}</span>
                </button>
              </form>
            )}

            {/* Google Sheets Integration Guide Button */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  {webhookUrl ? (
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">✓ Đã kết nối tự động lưu vào Google Sheets</span>
                  ) : (
                    <span>Tự động đồng bộ data khách hàng về Google Sheets của bạn</span>
                  )}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSheetsModalOpen(true)}
                className="bg-emerald-50 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-slate-700 text-emerald-800 dark:text-emerald-300 font-bold px-3 py-2 rounded-xl transition-colors border border-emerald-200 dark:border-slate-700 flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>{webhookUrl ? 'Sửa Google Sheets Webhook' : 'Cấu hình Google Sheets'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Google Sheets Setup Instructions Modal */}
      <GoogleSheetsSetupModal
        isOpen={sheetsModalOpen}
        onClose={() => setSheetsModalOpen(false)}
        savedWebhookUrl={webhookUrl}
        onSaveWebhookUrl={(url) => setWebhookUrl(url)}
      />
    </section>
  );
};
