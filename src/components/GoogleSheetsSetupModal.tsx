import React, { useState } from 'react';
import { FileSpreadsheet, Copy, Check, ExternalLink, X, Send, Sparkles, HelpCircle, AlertCircle } from 'lucide-react';

interface GoogleSheetsSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedWebhookUrl: string;
  onSaveWebhookUrl: (url: string) => void;
}

export const GoogleSheetsSetupModal: React.FC<GoogleSheetsSetupModalProps> = ({
  isOpen,
  onClose,
  savedWebhookUrl,
  onSaveWebhookUrl
}) => {
  const [copied, setCopied] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState(savedWebhookUrl);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [testMessage, setTestMessage] = useState('');

  if (!isOpen) return null;

  const scriptCode = `function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Tạo hàng tiêu đề tự động nếu trang tính còn trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời Gian Đăng Ký",
        "Họ Và Tên",
        "Số Điện Thoại",
        "Email",
        "Ngày Đến",
        "Ngày Về",
        "Số Khách",
        "Loại Homestay",
        "Dịch Vụ Đi Kèm",
        "Ghi Chú Đặc Biệt"
      ]);
      // Định dạng font đậm cho dòng tiêu đề
      sheet.getRange(1, 1, 1, 10).setFontWeight("bold").setBackground("#d1fae5");
    }
    
    // Thêm dữ liệu khách hàng mới vào dòng tiếp theo
    sheet.appendRow([
      new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      data.fullName || "",
      "'" + (data.phone || ""), // Thêm dấu ' để giữ nguyên số 0 đầu số điện thoại
      data.email || "",
      data.checkInDate || "",
      data.checkOutDate || "",
      data.guestCount || 1,
      data.homestayPreference || "",
      Array.isArray(data.services) ? data.services.join(", ") : (data.services || ""),
      data.specialRequests || ""
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ result: "success", message: "Đã lưu thông tin thành công!" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(scriptCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveUrl = () => {
    onSaveWebhookUrl(webhookUrl);
  };

  const handleTestConnection = async () => {
    if (!webhookUrl.trim()) {
      setTestStatus('error');
      setTestMessage('Vui lòng nhập đường dẫn Web App Google Apps Script trước.');
      return;
    }

    setTestStatus('testing');
    setTestMessage('Đang gửi dữ liệu thử nghiệm đến Google Sheets...');

    try {
      const payload = {
        fullName: "Nguyễn Văn Thử Nghiệm",
        phone: "0987654321",
        email: "demo@sonthanh.vn",
        checkInDate: "2026-08-01",
        checkOutDate: "2026-08-03",
        guestCount: 2,
        homestayPreference: "Homestay Bản Dao (Thử nghiệm kết nối)",
        services: ["Tắm lá thuốc người Dao", "Trải nghiệm hái chè"],
        specialRequests: "Dữ liệu kiểm tra kết nối từ website Thôn Sơn Thành"
      };

      // Gửi theo dạng no-cors hoặc JSON
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload)
      });

      setTestStatus('success');
      setTestMessage('Đã gửi thử thành công! Hãy mở Google Sheets của bạn để kiểm tra xem dòng "Nguyễn Văn Thử Nghiệm" đã xuất hiện chưa.');
      onSaveWebhookUrl(webhookUrl);
    } catch (err: any) {
      setTestStatus('error');
      setTestMessage('Không thể gửi đến Google Sheets: ' + (err.message || 'Lỗi mạng'));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-500/30 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-5 flex items-center justify-between shadow-md shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center font-bold">
              <FileSpreadsheet className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                <span>Hướng Dẫn Tích Hợp Google Sheets & Apps Script</span>
                <Sparkles className="w-4 h-4 text-amber-300" />
              </h3>
              <p className="text-xs text-emerald-200">Nhận dữ liệu đặt phòng & liên hệ trực tiếp về file Excel Google Drive</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-2 rounded-full hover:bg-emerald-700/50 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Scroll Area */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-slate-800 dark:text-slate-200 text-xs sm:text-sm leading-relaxed">
          
          {/* Quick Summary Box */}
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800 flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-emerald-900 dark:text-emerald-200 font-bold mb-0.5">Tại sao nên kết nối Google Sheets?</strong>
              <p className="text-slate-700 dark:text-emerald-100/90 text-xs">
                Mỗi khi du khách điền form Đặt phòng Homestay hoặc Đăng ký mua Trà Shan Tuyết trên trang web, dữ liệu sẽ tự động chảy thẳng về Bảng tính Google (Google Sheets) của bạn theo thời gian thực hoàn toàn miễn phí mà không cần máy chủ riêng!
              </p>
            </div>
          </div>

          {/* Step 1 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">1</span>
              <span>Bước 1: Tạo Google Sheets (Bảng tính Google) mới</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 pl-8">
              Truy cập <a href="https://sheets.google.com" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 font-semibold underline inline-flex items-center gap-1">sheets.google.com <ExternalLink className="w-3 h-3" /></a>, tạo một bảng tính trống và đặt tên là <strong>"Danh Sách Đặt Phòng Sơn Thành"</strong>.
            </p>
          </div>

          {/* Step 2 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">2</span>
              <span>Bước 2: Mở trình biên dịch Apps Script</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 pl-8">
              Trên thanh menu trên cùng của Google Sheet, bấm chọn <strong>Tiện ích mở rộng (Extensions)</strong> &rarr; chọn <strong>Apps Script</strong>.
            </p>
          </div>

          {/* Step 3 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between pl-8">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base -ml-8">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">3</span>
                <span>Bước 3: Dán đoạn mã Google Apps Script sau vào file `Mã.gs` (`Code.gs`)</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Đã Sao Chép!' : 'Sao Chép Mã'}</span>
              </button>
            </div>

            <div className="pl-8">
              <pre className="bg-slate-900 text-emerald-400 p-4 rounded-2xl overflow-x-auto text-xs font-mono leading-relaxed border border-slate-700 max-h-52">
                {scriptCode}
              </pre>
            </div>
          </div>

          {/* Step 4 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">4</span>
              <span>Bước 4: Triển khai Ứng dụng Web (Web App Deployment)</span>
            </div>
            <div className="pl-8 space-y-1.5 text-slate-600 dark:text-slate-300">
              <p>1. Trong giao diện Apps Script, bấm nút <strong>Triển khai (Deploy)</strong> ở góc trên bên phải &rarr; chọn <strong>Triển khai mới (New deployment)</strong>.</p>
              <p>2. Bấm vào biểu tượng bánh răng chọn loại <strong>Ứng dụng web (Web app)</strong>.</p>
              <p>3. Tại mục <strong>Thực thi dưới dạng (Execute as)</strong>: Chọn <strong>Tôi (Me - email của bạn)</strong>.</p>
              <p>4. Tại mục <strong>Ai có quyền truy cập (Who has access)</strong>: Chọn <strong>Bất kỳ ai (Anyone)</strong> <em>(Rất quan trọng để website gửi được dữ liệu)</em>.</p>
              <p>5. Bấm <strong>Triển khai (Deploy)</strong>, trao quyền cho ứng dụng khi Google hỏi & Sao chép đường dẫn <strong>URL ứng dụng web (Web app URL)</strong> vừa tạo.</p>
            </div>
          </div>

          {/* Step 5: URL Configuration */}
          <div className="space-y-3 p-4 bg-emerald-50/80 dark:bg-slate-800 rounded-2xl border border-emerald-200 dark:border-slate-700">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base">
              <span className="w-6 h-6 rounded-full bg-amber-500 text-emerald-950 font-extrabold text-xs flex items-center justify-center">5</span>
              <span>Bước 5: Cấu hình Webhook URL & Kiểm tra kết nối</span>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-xs">
              Dán URL Apps Script Web App bạn vừa sao chép vào ô bên dưới:
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                placeholder="https://script.google.com/macros/s/AKfycb.../exec"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs sm:text-sm font-mono text-slate-900 dark:text-slate-100"
              />
              <button
                onClick={handleSaveUrl}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-colors shrink-0 cursor-pointer"
              >
                Lưu URL
              </button>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={handleTestConnection}
                disabled={testStatus === 'testing'}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-5 py-2 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>Gửi Dữ Liệu Thử Nghiệm</span>
              </button>

              {savedWebhookUrl && (
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <Check className="w-4 h-4" /> Đã kết nối Webhook
                </span>
              )}
            </div>

            {testMessage && (
              <div className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                testStatus === 'success' ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200' :
                testStatus === 'error' ? 'bg-rose-100 text-rose-900 dark:bg-rose-900/60 dark:text-rose-200' :
                'bg-blue-100 text-blue-900 dark:bg-blue-900/60 dark:text-blue-200'
              }`}>
                {testStatus === 'error' && <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />}
                {testStatus === 'success' && <Check className="w-4 h-4 shrink-0 mt-0.5" />}
                <span>{testMessage}</span>
              </div>
            )}
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-2 rounded-xl text-xs transition-colors cursor-pointer"
          >
            Đóng Hướng Dẫn
          </button>
        </div>

      </div>
    </div>
  );
};
