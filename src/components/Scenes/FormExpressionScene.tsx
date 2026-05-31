import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Heart, PenTool, Sparkles } from 'lucide-react';

interface FormExpressionSceneProps {
  onNext: (expression: { nickname: string; message: string; loveLevel: string }) => void;
}

export default function FormExpressionScene({ onNext }: FormExpressionSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [nickname, setNickname] = useState('');
  const [message, setMessage] = useState('');
  const [loveLevel, setLoveLevel] = useState('Tak Terhingga & Melampaui Batas Angkasa! ♾️');
  const [error, setError] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { scale: 0.8, y: 120, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.2)' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) {
      setError('Jangan lupa tulis panggilan sayang kamu! 😉');
      return;
    }
    if (!message.trim() || message.length < 5) {
      setError('Tuliskan setidaknya sedikit ungkapan perasaanmu ya sayang... 🥰');
      return;
    }

    // Success animation before progressing
    gsap.to(cardRef.current, {
      scale: 0.9,
      y: -50,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.in',
      onComplete: () => {
        onNext({ nickname, message, loveLevel });
      }
    });
  };

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center min-h-[80vh] w-full px-4 py-8 z-20 relative select-none"
    >
      <div
        ref={cardRef}
        className="w-full max-w-2xl bg-white border-4 border-black neo-shadow-lg rounded-2xl overflow-hidden flex flex-col"
      >
        {/* Header Bar */}
        <div className="bg-[#ffc0db] border-b-4 border-black px-4 py-4.5 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="w-4 h-4 rounded-full border-2 border-black bg-[#e60023] animate-pulse" />
            <span className="w-4 h-4 rounded-full border-2 border-black bg-white" />
            <span className="w-4 h-4 rounded-full border-2 border-black bg-[#7ec8f8]" />
          </div>
          <span className="text-black font-space font-black uppercase text-xs sm:text-sm tracking-wider">
            ✍️ Tulis Perasaanmu Untukku ❤️
          </span>
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4 text-[#e60023] fill-[#e60023]" />
          </div>
        </div>

        {/* Content Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 bg-[#fff7f9] flex flex-col gap-6">
          <div className="text-center sm:text-left border-2 border-black bg-yellow-100 p-4 rounded-xl shadow-[3px_3px_0px_#000] relative">
            <div className="absolute -top-3 -right-3 rotate-12 bg-[#e60023] text-white text-[10px] sm:text-xs font-space font-extrabold px-2.5 py-1 rounded-full border-2 border-black shadow-[2px_2px_0px_#000]">
              Pesan Dari Hati 💖
            </div>
            <h2 className="font-space font-black text-lg text-black mb-1 flex items-center justify-center sm:justify-start gap-2">
              <PenTool className="w-5 h-5 text-black" />
              Tulis Ungkapan Perasaanmu
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-gray-800 leading-relaxed font-sans">
              Tulis apa aja yang ada di hatimu buat aku di sini ya sayang. Panggilan kesayangan kita, cerita lucu kita, atau apa pun pesan manis darimu biar nanti bisa nampil di bagian akhir halaman! 🥰
            </p>
          </div>

          {/* Form Fields */}
          <div className="flex flex-col gap-5 text-left">
            {/* Field 1: Nickname */}
            <div className="flex flex-col gap-1.5">
              <label className="font-space font-bold text-xs sm:text-sm text-black flex items-center gap-1.5 uppercase tracking-wide">
                <span>🧸 1. Panggilan sayang buat aku hari ini:</span>
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  setError('');
                }}
                maxLength={30}
                placeholder="Contoh: Sayangku, Cantikku, Cintaku, Pacarku Tersayang..."
                className="w-full bg-white border-3 border-black px-4 py-3 rounded-xl font-space font-extrabold text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#e60023] focus:border-[#e60023] placeholder-gray-400 shadow-[3px_3px_0px_#000] transition-all"
              />
            </div>

            {/* Field 2: Love Level */}
            <div className="flex flex-col gap-1.5">
              <label className="font-space font-bold text-xs sm:text-sm text-black flex items-center gap-1.5 uppercase tracking-wide">
                <span>🌌 2. Seberapa sayang kamu sama aku hari ini?</span>
              </label>
              <select
                value={loveLevel}
                onChange={(e) => setLoveLevel(e.target.value)}
                className="w-full bg-white border-3 border-black px-4 py-3 rounded-xl font-space font-extrabold text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#e60023] focus:border-[#e60023] shadow-[3px_3px_0px_#000] transition-all cursor-pointer"
              >
                <option value="1.000% Sayang Banget! 🥰">1.000% Sayang Banget! 🥰</option>
                <option value="1.000.000% Sayang Poll! 💖">1.000.000% Sayang Poll! 💖</option>
                <option value="Tak Terhingga & Melampaui Batas Angkasa! ♾️">Tak Terhingga & Melampaui Batas Angkasa! ♾️</option>
                <option value="Melebihi Apapun di Seluruh Alam Semesta! 🌍🌠">Melebihi Apapun di Seluruh Alam Semesta! 🌍🌠</option>
              </select>
            </div>

            {/* Field 3: Long Message */}
            <div className="flex flex-col gap-1.5">
              <label className="font-space font-bold text-xs sm:text-sm text-black flex items-center gap-1.5 uppercase tracking-wide">
                <span>💌 3. Pesan manis, kemanjaan, atau harapanmu buat kita:</span>
              </label>
              <textarea
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setError('');
                }}
                rows={4}
                maxLength={450}
                placeholder="Tulis di sini ya sayang... Alasan kamu sayang aku, memori lucu pas jalan bareng, atau doa-doa indah kamu buat hubungan kita ke depannya... ✨"
                className="w-full bg-white border-3 border-black px-4 py-3 rounded-xl font-sans font-bold text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#e60023] focus:border-[#e60023] placeholder-gray-400 shadow-[3px_3px_0px_#000] transition-all resize-none leading-relaxed"
              />
              <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono font-bold px-1">
                <span>*Maksimal 450 karakter</span>
                <span>{message.length} / 450</span>
              </div>
            </div>
          </div>

          {/* Validation Alert */}
          {error && (
            <div className="border-2 border-black bg-red-100 text-[#e60023] p-3 rounded-xl font-space font-bold text-xs sm:text-sm text-center shadow-[2px_2px_0px_#000] animate-bounce">
              ⚠️ {error}
            </div>
          )}

          {/* Action Button */}
          <button
            type="submit"
            className="w-full mt-2 px-6 py-4 bg-[#e60023] text-white border-3 border-black rounded-xl font-space font-extrabold text-sm tracking-wide shadow-[4px_4px_0px_#000] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000] active:translate-y-[1px] cursor-pointer transition-all flex items-center justify-center gap-2 uppercase"
          >
            <Sparkles className="w-5 h-5 text-white animate-spin" />
            <span>Kirim & Lihat Hasil Kejutan! 💖</span>
          </button>
        </form>

        {/* Footer info system status */}
        <div className="bg-black h-6.5 flex items-center justify-between px-4 text-[10px] text-white font-mono tracking-wider">
          <span>Dibuat dengan segenap cinta</span>
          <span>Hanya untuk mata kita berdua 🥰</span>
        </div>
      </div>
    </div>
  );
}
