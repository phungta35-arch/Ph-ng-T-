import React, { useState, useEffect } from 'react';
import { MessageSquare, Star, Heart, Send, CheckCircle2, User } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/villageData';
import { ReviewEntry } from '../types';

export const GuestbookSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewEntry[]>(() => {
    const saved = localStorage.getItem('son_thanh_reviews');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_REVIEWS;
      }
    }
    return INITIAL_REVIEWS;
  });

  const [author, setAuthor] = useState('');
  const [origin, setOrigin] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('son_thanh_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    const newRev: ReviewEntry = {
      id: 'rev-' + Date.now(),
      author,
      origin: origin || 'Du khách',
      rating,
      date: new Date().toLocaleDateString('vi-VN'),
      comment,
      avatarBg: 'bg-emerald-700',
      likes: 1
    };

    setReviews([newRev, ...reviews]);
    setSubmitted(true);
    setAuthor('');
    setOrigin('');
    setComment('');

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  const handleLike = (id: string) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, likes: r.likes + 1 } : r));
  };

  return (
    <section id="camnhan" className="py-12 sm:py-16 bg-gradient-to-b from-emerald-50/30 via-white to-emerald-50/40 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Sổ Tay Kỷ Niệm & Góc Cảm Nhận</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Cảm Nhận Từ Du Khách Ghé Thăm
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Những chia sẻ, kỷ niệm chân thành từ du khách khắp mọi miền đất nước sau hành trình trải nghiệm tại Thôn Sơn Thành.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Write Review Form */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm border border-emerald-100 dark:border-slate-700 space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Send className="w-5 h-5 text-emerald-600" />
              Gửi Lời Chúc & Cảm Nhận Của Bạn
            </h3>

            {submitted ? (
              <div className="p-6 bg-emerald-50 dark:bg-emerald-950/60 rounded-2xl text-center space-y-2 border border-emerald-200 text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold">Cảm ơn chia sẻ quý báu của bạn!</h4>
                <p className="text-xs">Cảm nhận của bạn đã được lưu vào Sổ tay kỷ niệm Thôn Sơn Thành.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tên của bạn *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Nguyễn Thị Hương"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Đến từ đâu?</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: Hà Nội, TP. Hồ Chí Minh..."
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Đánh giá trải nghiệm</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setRating(s)}
                        className="p-1 cursor-pointer"
                      >
                        <Star className={`w-6 h-6 ${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Lời cảm nhận *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Chia sẻ kỷ niệm chuyến đi, món ăn ngon hay ấn tượng về con người Sơn Thành..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm transition-colors shadow-md cursor-pointer"
                >
                  Gửi Cảm Nhận
                </button>
              </form>
            )}
          </div>

          {/* Reviews Stream */}
          <div className="lg:col-span-7 space-y-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-emerald-100 dark:border-slate-700 shadow-sm space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${rev.avatarBg} rounded-full flex items-center justify-center text-white font-bold text-sm shadow`}>
                      {rev.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-base">{rev.author}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{rev.origin} • {rev.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                  "{rev.comment}"
                </p>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleLike(rev.id)}
                    className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" />
                    <span>Yêu thích ({rev.likes})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
