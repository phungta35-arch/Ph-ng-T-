import React from 'react';
import { TreePine, TrendingUp, Sun, ShieldAlert, Award, Sprout } from 'lucide-react';

export const EconomicSection: React.FC = () => {
  const pillars = [
    {
      icon: Sprout,
      title: "Nông Nghiệp Sạch & Trà OCOP",
      description: "Phát triển vùng chuyên canh trà Shan Tuyết cổ thụ quy chuẩn hữu cơ, mở rộng diện tích trồng cam sành, lúa nương chất lượng cao."
    },
    {
      icon: TreePine,
      title: "Kinh Tế Rừng & Bảo Tồn",
      description: "Trồng và chăm sóc rừng phòng hộ, rừng sản xuất kết hợp khai thác mật ong tự nhiên, bài thuốc tắm dân tộc bền vững."
    },
    {
      icon: TrendingUp,
      title: "Hợp Tác Xã & Chăn Nuôi",
      description: "Mô hình HTX chế biến nông sản tập trung, nâng cao giá trị thịt lợn bản đen, lạp xưởng gác bếp và măng trúc ngâm."
    },
    {
      icon: Award,
      title: "Du Lịch Cộng Đồng Homestay",
      description: "Đào tạo kỹ năng làm du lịch sinh thái cho bà con bản địa, xây dựng môi trường xanh - sạch - đẹp đón du khách."
    }
  ];

  return (
    <section id="kinhte" className="py-12 sm:py-16 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Phát Triển Bền Vững</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Kinh Tế Thôn Sơn Thành
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Người dân Sơn Thành chủ yếu phát triển nông nghiệp, chăn nuôi, trồng rừng và từng bước mở rộng các mô hình kinh tế bền vững, góp phần nâng cao đời sống.
          </p>
        </div>

        {/* Pillars Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-emerald-50/60 dark:bg-slate-800 p-6 rounded-2xl border border-emerald-100 dark:border-slate-700 space-y-3 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quote / Vision Banner */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-800 to-green-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <h4 className="text-xl sm:text-2xl font-bold text-amber-300">Mục Tiêu Đến Năm 2030</h4>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl leading-relaxed">
              Xây dựng Thôn Sơn Thành trở thành điểm sáng về Nông nghiệp xanh - Du lịch sinh thái cộng đồng của Xã Hồ Thầu, Tỉnh Tuyên Quang; đảm bảo 100% hộ dân có thu nhập ổn định và giữ vững môi trường sống xanh tươi.
            </p>
          </div>
          <div className="shrink-0">
            <span className="px-5 py-2.5 bg-amber-400 text-emerald-950 font-extrabold text-sm rounded-xl shadow">
              Nông Thôn Mới Kiểu Mẫu
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
