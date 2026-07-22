import React, { useState } from 'react';
import { ShoppingBag, Star, CheckCircle2, PhoneCall, X, Truck, ShieldCheck, Heart } from 'lucide-react';
import { LOCAL_PRODUCTS } from '../data/villageData';
import { LocalProduct } from '../types';

export const LocalProductsSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<LocalProduct | null>(null);
  const [orderModalProduct, setOrderModalProduct] = useState<LocalProduct | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [buyerName, setBuyerName] = useState<string>('');
  const [buyerPhone, setBuyerPhone] = useState<string>('');
  const [buyerAddress, setBuyerAddress] = useState<string>('');
  const [orderSuccess, setOrderSuccess] = useState<boolean>(false);

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerPhone) return;
    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      setOrderModalProduct(null);
      setQuantity(1);
      setBuyerName('');
      setBuyerPhone('');
      setBuyerAddress('');
    }, 2500);
  };

  return (
    <section id="dacsan" className="py-12 sm:py-16 bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <ShoppingBag className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Nông Sản Bản Địa & OCOP</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Đặc Sản Thôn Sơn Thành
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Sản vật chắt lọc từ sinh khí đất trời vùng cao Tuyên Quang — thơm ngon, an toàn và đậm đà phong vị bản làng.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {LOCAL_PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-emerald-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {prod.badge && (
                    <span className="absolute top-3 left-3 bg-amber-500 text-emerald-950 font-bold text-xs px-3 py-1 rounded-full shadow">
                      {prod.badge}
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950 px-2.5 py-0.5 rounded-md border border-emerald-200/60 dark:border-emerald-800">
                      {prod.origin}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{prod.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {prod.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                    {prod.description}
                  </p>

                  <div className="pt-2 flex items-baseline justify-between">
                    <div>
                      <span className="text-xl font-extrabold text-emerald-700 dark:text-emerald-400">{prod.price} VNĐ</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400"> / {prod.unit}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0 flex gap-2">
                <button
                  onClick={() => setSelectedProduct(prod)}
                  className="flex-1 bg-emerald-50 hover:bg-emerald-100 dark:bg-slate-700 dark:hover:bg-slate-600 text-emerald-800 dark:text-emerald-300 font-semibold py-2.5 rounded-xl text-xs transition-colors cursor-pointer text-center"
                >
                  Chi tiết
                </button>
                <button
                  onClick={() => setOrderModalProduct(prod)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors shadow-sm cursor-pointer text-center"
                >
                  Đặt Hàng HTX
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Product Details Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-500/30">
              <div className="relative h-56 bg-slate-900">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 bg-slate-950/60 text-white p-2 rounded-full hover:bg-slate-950 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedProduct.name}</h3>
                <div className="text-emerald-600 dark:text-emerald-400 font-extrabold text-xl">
                  {selectedProduct.price} VNĐ <span className="text-xs text-slate-500">/ {selectedProduct.unit}</span>
                </div>

                <div className="space-y-2 text-sm">
                  <p><strong>Nguồn gốc:</strong> {selectedProduct.origin}</p>
                  <p><strong>Quy cách & Đặc điểm:</strong> {selectedProduct.ingredientsOrDetails}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex gap-3">
                  <button
                    onClick={() => {
                      const p = selectedProduct;
                      setSelectedProduct(null);
                      setOrderModalProduct(p);
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    Gửi Yêu Cầu Đặt Mua
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Order Request Modal */}
        {orderModalProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-emerald-500/30">
              
              <div className="bg-emerald-800 text-white p-5 flex justify-between items-center">
                <h3 className="font-bold text-lg">Đặt Mua Nông Sản HTX Sơn Thành</h3>
                <button onClick={() => setOrderModalProduct(null)} className="text-white hover:text-amber-300">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {orderSuccess ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">Đặt Hàng Thành Công!</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Cảm ơn quý khách! Ban Quản Lý Hợp Tác Xã Thôn Sơn Thành sẽ liên hệ qua SĐT <strong>{buyerPhone}</strong> để xác nhận đơn hàng và đóng gói gửi tới quý khách.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleOrderSubmit} className="p-6 space-y-4">
                  <div className="p-3 bg-emerald-50 dark:bg-slate-800 rounded-xl border border-emerald-200 dark:border-slate-700 flex items-center gap-3">
                    <img src={orderModalProduct.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <span className="font-bold block text-sm">{orderModalProduct.name}</span>
                      <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">{orderModalProduct.price} VNĐ / {orderModalProduct.unit}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Số lượng ({orderModalProduct.unit})</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Họ và tên người nhận</label>
                    <input
                      type="text"
                      placeholder="Ví dụ: Nguyễn Văn An"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Số điện thoại liên hệ</label>
                    <input
                      type="tel"
                      placeholder="Ví dụ: 0912 345 678"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Địa chỉ nhận hàng (Tỉnh/Thành)</label>
                    <textarea
                      rows={2}
                      placeholder="Nhập địa chỉ chi tiết giao hàng..."
                      value={buyerAddress}
                      onChange={(e) => setBuyerAddress(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm transition-colors cursor-pointer shadow-md"
                  >
                    Xác Nhận Đặt Hàng Nông Sản
                  </button>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
