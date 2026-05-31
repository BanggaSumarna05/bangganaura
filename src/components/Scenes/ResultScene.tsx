import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { appData } from '../../data/appData';
import { Play, Pause, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';
import FallingHearts from '../UI/FallingHearts';
import TurtleFlower from '../UI/TurtleFlower';

interface ResultSceneProps {
  choice: string;
  onRestart: () => void;
  feelingExpression?: {
    nickname: string;
    message: string;
    loveLevel: string;
  } | null;
}

export default function ResultScene({ choice, onRestart, feelingExpression }: ResultSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const bouquetRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  const { loveLetter } = appData;
  const totalMoments = loveLetter.moments.length;

  // Carousel & Auto-play States
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const autoPlayTimeline = useRef<gsap.core.Timeline | null>(null);

  // Deep Talk States & Questions
  const [deepTalkIndex, setDeepTalkIndex] = useState(0);
  const deepTalkQuestions = [
    "Dari semua momen yang udah kita lewati selama ini, momen mana yang paling bikin kamu sadar kalau aku adalah orang yang tepat buat kamu?",
    "Selama kita sama-sama, perubahan positif apa yang paling kamu rasain ada di dalam diri kamu berkat hubungan kita ini?",
    "Hal sederhana apa yang sering aku lakuin selama ini, yang tanpa aku sadari sebenarnya selalu berhasil bikin kamu ngerasa sangat dicintai?",
    "Kalau kamu disuruh milih satu hari terbaik dalam hubungan kita selama ini untuk diulang kembali, hari mana yang bakal kamu pilih dan kenapa?",
    "Dari sekian banyak hal yang udah kita lewati bareng, momen mana yang paling bikin kamu bangga banget sama kekuatan hubungan kita?",
    "Apa satu hal dari sifatku selama ini yang selalu berhasil bikin kamu jatuh cinta lagi dan lagi, walau kadang kita lagi berantem kecil?",
    "Selama kita menjalin hubungan, hal apa dari cara kita berkomunikasi yang menurut kamu paling membuat kita selalu bisa baikan lagi?",
    "Menurut kamu, apa satu pondasi terkuat yang udah berhasil kita bangun berdua selama ini yang nggak akan mudah goyah?",
    "Dari semua kejutan, perhatian, atau hal-hal kecil yang udah kita lalui selama ini, mana yang paling berkesan dan selalu kamu ingat sebelum tidur?",
    "Di luar kata kata sayang, tindakan nyata apa yang selama ini paling ampuh bikin hatimu tenang kalau kamu lagi banyak masalah atau capek?"
  ];

  const handleNextDeepTalk = () => {
    setDeepTalkIndex((prev) => (prev + 1) % deepTalkQuestions.length);
  };

  const handlePrevDeepTalk = () => {
    setDeepTalkIndex((prev) => (prev - 1 + deepTalkQuestions.length) % deepTalkQuestions.length);
  };

  const handleShuffleDeepTalk = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * deepTalkQuestions.length);
    } while (randomIndex === deepTalkIndex && deepTalkQuestions.length > 1);
    setDeepTalkIndex(randomIndex);
  };

  // Flower Burst & Modal States
  const [showLoveModal, setShowLoveModal] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);

  const allMedia = [
    "WhatsApp Image 2026-05-31 at 22.28.54.jpeg",
    "WhatsApp Image 2026-05-31 at 22.28.58.jpeg",
    "WhatsApp Image 2026-05-31 at 22.28.59.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.00.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.002.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.01.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.011.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.08.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.21.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.22.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.223.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.23.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.232.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.24.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.241.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.243.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.271.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.292.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.301.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.312.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.342.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.36.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.364.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.37.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.374.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.39.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.391.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.40.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.401.jpeg",
    "WhatsApp Image 2026-05-31 at 22.29.41.jpeg",
    "WhatsApp Video 2026-05-31 at 22.29.13.mp4",
    "WhatsApp Video 2026-05-31 at 22.29.22.mp4",
    "WhatsApp Video 2026-05-31 at 22.29.35.mp4",
    "WhatsApp Video 2026-05-31 at 22.29.39.mp4",
    "WhatsApp Video 2026-05-31 at 22.29.40.mp4",
    "coffeshop (2).jpeg",
    "coffeshop.jpeg",
    "foto berdua pertamakali.jpeg",
    "foto but.jpeg",
    "videongobroldimotor.mp4",
    "videongopi.mp4",
    "videongopi2.mp4",
    "belanja.jpeg",
    "makansamakamu.jpeg",
    "makanan_pinggir_jalan.jpeg",
    "Random_foto_lagimakan.jpeg"
  ];

  const [flowerBursts, setFlowerBursts] = useState<{
    id: number;
    startX: number;
    startY: number;
    targetX: number;
    targetY: number;
    emoji: string;
    scale: number;
    rotation: number;
  }[]>([]);

  const handleKirimPelukan = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Collect coordinates relative to viewport
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const flowerEmojis = ['🌸', '🌹', '🌺', '🌻', '🌷', '💐', '🌼', '💮', '🏵️'];
    const newBursts = Array.from({ length: 28 }).map((_, i) => {
      const angle = (i / 28) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
      const distance = 90 + Math.random() * 220;
      const targetX = Math.cos(angle) * distance;
      const targetY = Math.sin(angle) * distance - (120 + Math.random() * 120); 
      const emoji = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
      
      return {
        id: Date.now() + i + Math.random(),
        startX: e.clientX || centerX,
        startY: e.clientY || centerY,
        targetX,
        targetY,
        emoji,
        scale: 0.6 + Math.random() * 1.4,
        rotation: (Math.random() - 0.5) * 360,
      };
    });

    setFlowerBursts((prev) => [...prev, ...newBursts]);
    setShowLoveModal(true);

    // Cleanup bursts after animation completes
    setTimeout(() => {
      setFlowerBursts((prev) => prev.filter((b) => !newBursts.find((nb) => nb.id === b.id)));
    }, 2500);
  };

  // Big entry entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Big pop-in entry for the main window frame
      gsap.fromTo(
        cardRef.current,
        { scale: 0.7, y: 150, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 1, ease: 'back.out(1.1)' }
      );

      // Slide-in for the flower bouquet card
      gsap.fromTo(
        bouquetRef.current,
        { x: -50, opacity: 0, rotate: -10 },
        { x: 0, opacity: 1, rotate: 0, duration: 0.8, delay: 0.3, ease: 'power2.out' }
      );

      // Slide-in for the notebook love letter
      gsap.fromTo(
        letterRef.current,
        { x: 50, opacity: 0, rotate: 5 },
        { x: 0, opacity: 1, rotate: 2, duration: 0.8, delay: 0.4, ease: 'power2.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Reactive Stack Update Animation driven by GSAP
  useEffect(() => {
    const cards = galleryRef.current?.querySelectorAll('.moment-item');
    if (!cards || cards.length === 0) return;

    // Arrange polaroid cards physically based on their circular index distance to the active card
    cards.forEach((card, idx) => {
      const diff = (idx - currentIndex + totalMoments) % totalMoments;

      if (diff === 0) {
        // active card: slide fully into focus cleanly
        gsap.to(card, {
          x: 0,
          y: 0,
          scale: 1.02,
          rotation: -2,
          opacity: 1,
          zIndex: 30,
          pointerEvents: 'auto',
          duration: 0.6,
          ease: 'back.out(1.1)',
        });
      } else if (diff === 1) {
        // second card underneath: slightly offset left & scaled down
        gsap.to(card, {
          x: 45,
          y: 15,
          scale: 0.92,
          rotation: 5,
          opacity: 0.85,
          zIndex: 20,
          pointerEvents: 'none',
          duration: 0.6,
          ease: 'power2.out',
        });
      } else {
        // third card underneath: offset to the opposite side
        gsap.to(card, {
          x: -45,
          y: 25,
          scale: 0.84,
          rotation: -7,
          opacity: 0.6,
          zIndex: 10,
          pointerEvents: 'none',
          duration: 0.6,
          ease: 'power2.out',
        });
      }
    });
  }, [currentIndex, totalMoments]);

  // Handles moving to next slide with a beautiful physical swipe-off effect
  const handleNext = () => {
    const cards = galleryRef.current?.querySelectorAll('.moment-item');
    if (!cards || cards.length === 0) return;

    const currentCard = cards[currentIndex];

    // Swipe out effect on the leading card
    gsap.to(currentCard, {
      x: 180,
      rotation: 18,
      opacity: 0,
      scale: 0.85,
      zIndex: 40,
      duration: 0.35,
      ease: 'power2.inOut',
      onComplete: () => {
        // Update active index
        setCurrentIndex((prev) => (prev + 1) % totalMoments);
      }
    });
  };

  // Handles moving to previous slide
  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + totalMoments) % totalMoments;
    const cards = galleryRef.current?.querySelectorAll('.moment-item');
    if (!cards || cards.length === 0) return;

    const targetCard = cards[prevIndex];

    // Gorgeous reverse swipe-in effect
    gsap.fromTo(
      targetCard,
      { x: -180, rotation: -18, opacity: 0, zIndex: 40 },
      {
        x: 0,
        rotation: -2,
        opacity: 1,
        zIndex: 30,
        duration: 0.45,
        ease: 'back.out(1.2)',
        onStart: () => {
          setCurrentIndex(prevIndex);
        }
      }
    );
  };

  // Manage Auto-play timer & line loading bar with exact sync
  useEffect(() => {
    if (!isAutoPlaying) {
      if (autoPlayTimeline.current) {
        autoPlayTimeline.current.kill();
        autoPlayTimeline.current = null;
      }
      gsap.to(progressLineRef.current, { width: '0%', duration: 0.3 });
      return;
    }

    // Kill any existing instances before starting fresh
    if (autoPlayTimeline.current) {
      autoPlayTimeline.current.kill();
    }

    const duration = 4.5; // seconds per photo slide step

    const tl = gsap.timeline({
      repeat: -1,
      onRepeat: handleNext,
    });

    autoPlayTimeline.current = tl;

    // Progress bar animation loop
    tl.fromTo(
      progressLineRef.current,
      { width: '0%' },
      { width: '100%', duration: duration, ease: 'linear' }
    );

    return () => {
      if (tl) {
        tl.kill();
      }
    };
  }, [isAutoPlaying, currentIndex]);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center min-h-[85vh] w-full px-2 py-6 z-20 relative select-none"
    >
      {/* Falling romantic hearts background/foreground overlay effect using GSAP */}
      <FallingHearts />

      {/* Heavy Neo-Brutalism Window */}
      <div
        ref={cardRef}
        className="w-full max-w-5xl bg-white border-4 border-black neo-shadow-lg rounded-2xl overflow-hidden flex flex-col animate-fadeIn"
      >
        {/* Title bar mimicking classic window system */}
        <div className="bg-[#e60023] border-b-4 border-black px-4 py-3.5 flex items-center justify-between text-white">
          <div className="flex gap-2">
            <span className="w-4 h-4 rounded-full border-2 border-black bg-[#ffc0db]" />
            <span className="w-4 h-4 rounded-full border-2 border-black bg-white animate-pulse" />
            <span className="w-4 h-4 rounded-full border-2 border-black bg-yellow-400" />
          </div>
          <span className="text-black font-space font-extrabold uppercase text-xs sm:text-sm tracking-wider bg-white border-2 border-black px-4 py-1 rounded-full shadow-[2px_2px_0px_#000]">
            💌 HALAMAN UNGKAPAN CINTA KITA 💌
          </span>
          <span className="w-4" />
        </div>

        {/* Content Body: Split into Flower / Letter on top, Gallery on bottom */}
        <div className="p-4 md:p-8 flex flex-col gap-8 bg-[#fff7f9]">
          
          {/* Top Section: Flowers and Love Letter side-by-side */}
          <div className="flex flex-col lg:flex-row items-stretch gap-6 w-full">
            
            {/* Left side: Flower bouquet illustration & image */}
            <div
              ref={bouquetRef}
              className="w-full lg:w-[45%] bg-white border-3 border-black p-5 rounded-xl shadow-[6px_6px_0px_#000] flex flex-col justify-between items-center text-center relative overflow-hidden"
            >
              <div className="absolute top-2 right-2 bg-yellow-300 text-black border border-black font-space text-[9px] font-bold px-2 py-0.5 rounded shadow-[1px_1px_0px_#000]">
                Khusus Untukmu 🌸
              </div>

              {/* Graphic Title */}
              <h3 className="font-space font-extrabold text-[#e60023] text-lg uppercase tracking-tight mb-3">
                🌹 BUKET BUNGA UNTUKMU 🌹
              </h3>

              {/* Photo Frame containing romantic flower photo */}
              <div className="w-full h-56 rounded-lg border-2 border-black relative overflow-hidden bg-pink-100 mb-4 shadow-[3px_3px_0px_#000]">
                <img
                  src={loveLetter.flowerBouquetUrl}
                  alt="Floral Bouquet for Pacar"
                  className="w-full h-full object-cover grayscale-[5%] contrast-[105%]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Vector Love Ribbon over photo */}
                <div className="absolute bottom-2 inset-x-2 bg-[#ffc0db] border-2 border-black py-1 px-2 rounded text-center shadow-[2px_2px_0px_#000] flex items-center justify-center gap-1.5 flex-row">
                  <span className="animate-bounce">👑</span>
                  <span className="font-space font-black text-[9px] sm:text-xs text-black tracking-wide uppercase">
                    Bunga tercantik buat pacar terhebat! ✨
                  </span>
                </div>
              </div>

              {/* Small handmade beautiful interactive roses SVG element below */}
              <div className="flex items-center gap-3 bg-[#e60023] text-white px-4 py-2 rounded-lg border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] w-full justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white stroke-black stroke-2 animate-pulse">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="font-space font-extrabold text-xs uppercase tracking-wider text-white">
                  BAGI PACAR TERBAIK 🌹
                </span>
              </div>
            </div>

            {/* Right side: Retro Notepad styled Love Letter */}
            <div
              ref={letterRef}
              className="w-full lg:w-[55%] bg-amber-50 border-3 border-black p-6 rounded-xl shadow-[6px_6px_0px_#000] relative origin-top-right flex flex-col justify-between"
              style={{ transform: 'rotate(2deg)' }}
            >
              {/* Spiral binding rings simulation at the top to feel like a real paper pad */}
              <div className="absolute top-0 inset-x-8 -translate-y-3.5 flex justify-between px-4 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-2.5 h-6 bg-gray-700 rounded-full border border-black shadow-[1px_1px_0px_rgba(0,0,0,0.5)]" />
                    <div className="w-1.5 h-1.5 bg-gray-200 rounded-full mt-0.5 border border-black" />
                  </div>
                ))}
              </div>

              <div className="mt-4">
                {/* Letter Header */}
                <div className="flex justify-between items-baseline border-b-2 border-black/15 pb-2 mb-4">
                  <span className="font-space font-black text-[#e60023] text-sm tracking-wide">
                    KEPADA: <span className="underline bg-[#ffc0db]/55 px-1">{loveLetter.recipient}</span>
                  </span>
                  <span className="font-mono text-[10px] text-gray-500 font-bold">
                    Date: May 31, 2026
                  </span>
                </div>

                {/* Love message paragraphs */}
                <div className="font-sans text-gray-900 font-semibold text-[13px] sm:text-sm md:text-base leading-relaxed tracking-wide space-y-4 whitespace-pre-line py-1 bg-[repeating-linear-gradient(transparent,transparent_23px,#e5e7eb_24px)]">
                  {loveLetter.message}
                </div>
              </div>

              {/* Letter Footer */}
              <div className="border-t-2 border-black/15 pt-3 mt-4 flex justify-between items-center">
                <span className="font-space text-xs font-bold text-gray-500 uppercase tracking-widest bg-yellow-100 px-2 py-0.5 rounded border border-gray-300">
                  Sayang Kamu Selamanya 💕
                </span>
                <span className="font-space font-extrabold text-sm text-black italic bg-white border border-black px-3 py-1 rounded shadow-[2px_2px_0px_#000]">
                  Dari: {loveLetter.sender}
                </span>
              </div>
            </div>

          </div>

          {/* Custom user feelings expression form response card */}
          {feelingExpression && (
            <div className="w-full bg-white border-3 border-black p-5 sm:p-6 rounded-xl shadow-[6px_6px_0px_#000] flex flex-col md:flex-row gap-6 relative overflow-hidden items-stretch animate-fadeIn">
              {/* Decorative paper tag element */}
              <div className="md:w-1/3 bg-[#ffc0db] border-2 border-black p-4 rounded-lg shadow-[3px_3px_0px_#000] flex flex-col justify-between items-center text-center relative min-h-[140px]">
                <div className="absolute -top-2.5 -left-2 bg-yellow-300 text-black border border-black font-space text-[8px] font-bold px-2 py-0.5 rounded shadow-[1.5px_1.5px_0px_#000] uppercase tracking-wider">
                  Pesan Darimu ❤️
                </div>
                <div className="my-auto flex flex-col items-center">
                  <span className="text-3xl mb-1 flex items-center justify-center animate-bounce">💌</span>
                  <h4 className="font-space font-black text-black text-sm uppercase tracking-wide leading-tight mt-1.5">
                    DARI SIKECIL 🧸
                  </h4>
                  <p className="font-space font-black text-[#e60023] text-sm mt-1 underline">
                    {feelingExpression.nickname}
                  </p>
                </div>
                <div className="bg-white border border-black text-[9px] font-mono px-2 py-0.5 rounded text-gray-700 font-semibold w-full truncate">
                  💖 Seberapa Sayang: {feelingExpression.loveLevel.split('!')[0]}
                </div>
              </div>

              {/* Heart-filled custom text wrapper simulating typewriter/lined note block */}
              <div className="md:w-2/3 bg-yellow-50 border-2 border-black p-4.5 sm:p-5 rounded-lg shadow-[3px_3px_0px_#000] flex flex-col justify-between relative min-h-[140px] text-left">
                <div className="absolute top-2 right-2 bg-green-400 text-black border border-black font-space text-[9px] font-bold px-2 py-0.5 rounded shadow-[1px_1px_0px_#000] uppercase tracking-wider">
                  Suka Cita ✔️
                </div>
                <div className="font-sans text-gray-800 font-bold text-xs sm:text-sm md:text-base leading-relaxed tracking-wide italic whitespace-pre-line py-1 bg-[repeating-linear-gradient(transparent,transparent_23px,#e5e7eb_24px)]">
                  "{feelingExpression.message}"
                </div>
                <div className="border-t border-black/15 pt-2 mt-4 text-[10px] text-gray-500 font-space font-bold uppercase tracking-wider flex justify-between items-center">
                  <span>✨ Terukir Selamanya di Hati</span>
                  <span className="text-[#e60023] animate-pulse">♾️ CINTA KITA SELAMANYA</span>
                </div>
              </div>
            </div>
          )}

          {/* Section: Kartu Obrolan Mendalam (Deep Talk) */}
          <div className="w-full bg-[#fcedf2] border-3 border-black p-5 sm:p-7 rounded-2xl shadow-[6px_6px_0px_#000] flex flex-col gap-6 relative overflow-hidden animate-fadeIn mt-2">
            {/* Header / Intro */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-black/15 pb-4">
              <div className="flex flex-col gap-1 text-left">
                <span className="font-space font-black text-[#e60023] text-xs tracking-wider uppercase flex items-center gap-1.5">
                  <span>✨ RUANG JUJUR & TERBUKA</span>
                </span>
                <h3 className="font-space font-black text-black text-lg sm:text-xl uppercase tracking-tight">
                  💬 Kartu Deep Talk Kita Berdua
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 font-sans tracking-wide leading-relaxed font-semibold max-w-3xl">
                  Yuk matikan sejenak dunia luar, tatap matanya, dan obrolin pertanyaan-pertanyaan ini secara jujur. Pertanyaan ini sengaja dibuat tulus untuk membuka isi kepala kita tanpa hiasan pemanis, biar kita bisa makin memahami satu sama lain. 🥰
                </p>
              </div>
              
              {/* Reset/Kocok button */}
              <button
                onClick={handleShuffleDeepTalk}
                className="self-start md:self-auto px-4 py-2 bg-yellow-300 text-black border-2 border-black rounded-xl font-space font-extrabold text-xs tracking-wider shadow-[2px_2px_0px_#000] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_#000] active:translate-y-[0.5px] cursor-pointer transition-all flex items-center gap-1.5 uppercase"
              >
                <span>Acak Pertanyaan 🎲</span>
              </button>
            </div>

            {/* Main Interactive Deck */}
            <div className="flex flex-col md:flex-row items-stretch gap-6">
              {/* Actual Question Card with Neo-Brutalist Border */}
              <div 
                className="w-full md:w-2/3 min-h-[160px] bg-white border-3 border-black p-6 rounded-xl shadow-[4px_4px_0px_#000] flex flex-col justify-between relative transition-all duration-300 hover:shadow-[6px_6px_0px_#000] items-stretch"
                style={{ transform: `rotate(${(deepTalkIndex % 2 === 0 ? -1 : 1) * 0.5}deg)` }}
              >
                {/* Decorative Pin Card Slot */}
                <div className="absolute top-3 left-4 bg-black text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">
                  PERTANYAAN JALUR JUJUR • {deepTalkIndex + 1} DARI 10
                </div>

                <div className="absolute top-2 right-3 text-[#e60023] text-lg select-none">❤️</div>

                {/* Question body text */}
                <div className="my-auto pt-6 pb-4 text-left">
                  <h4 className="font-space font-black text-black text-base sm:text-lg md:text-xl leading-relaxed tracking-tight">
                    "{deepTalkQuestions[deepTalkIndex]}"
                  </h4>
                </div>

                {/* Verification line */}
                <div className="border-t border-black/10 pt-2 flex justify-between items-center text-[10px] text-gray-500 font-mono font-bold uppercase gap-2 flex-wrap">
                  <span>Jawablah dengan jujur, langsung dari lubuk hatimu</span>
                  <span className="text-[#e60023]">🤍 TANPA PEMANIS</span>
                </div>
              </div>

              {/* Navigation and prompt cards */}
              <div className="w-full md:w-1/3 flex flex-col gap-3 justify-center">
                {/* Navigation Buttons Row */}
                <div className="flex gap-2">
                  <button
                    onClick={handlePrevDeepTalk}
                    className="flex-1 py-3 bg-white text-black border-2 border-black rounded-xl font-space font-extrabold text-xs uppercase tracking-wider shadow-[2px_2px_0px_#000] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_#000] active:translate-y-[0.5px] transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>Sebelumnya</span>
                  </button>
                  <button
                    onClick={handleNextDeepTalk}
                    className="flex-1 py-3 bg-[#e60023] text-white border-2 border-black rounded-xl font-space font-extrabold text-xs uppercase tracking-wider shadow-[2px_2px_0px_#000] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_#000] active:translate-y-[0.5px] transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>Berikutnya</span>
                  </button>
                </div>

                {/* Progress dot list */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 p-2 bg-white rounded-lg border-2 border-black">
                  {deepTalkQuestions.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setDeepTalkIndex(idx)}
                      className={`w-3.5 h-3.5 rounded-full border-2 border-black transition-all cursor-pointer ${
                        idx === deepTalkIndex
                          ? 'bg-[#e60023] scale-110 shadow-[1px_1px_0px_#000]'
                          : 'bg-[#ffc0db]'
                      }`}
                      title={`Pertanyaan ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: Polaroid Stack Auto-Playing Carousel (Satisfies Indonesian: "soal muncul foto kolase dan akhir ya ada bunga ucapan rasa cinta dan ada beberapa foto moment bersama") */}
          <div className="border-t-3 border-black pt-6 flex flex-col items-center w-full">
            
            {/* Carousel Header Header with dynamic auto-play status */}
            <div className="flex flex-col sm:flex-row justify-between items-center w-full gap-3 mb-6 bg-black text-white p-3.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000]">
              <div className="flex items-center gap-2">
                <span className="animate-pulse">📸</span>
                <h3 className="font-space font-extrabold text-xs sm:text-sm uppercase tracking-widest text-[#ffc0db]">
                  Galeri Foto Kebersamaan Kita 📸 ({currentIndex + 1}/{totalMoments})
                </h3>
              </div>

              {/* Auto-play Status Badge and Toggle Controls */}
              <div className="flex items-center gap-2 bg-neutral-900 px-3 py-1 rounded-lg border border-neutral-750">
                <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400">
                  Putar Otomatis:
                </span>
                <button
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className={`px-2 py-0.5 rounded text-[10px] sm:text-xs font-space font-extrabold border cursor-pointer flex items-center gap-1.5 transition-all ${
                    isAutoPlaying 
                      ? 'bg-green-500 text-white border-green-700 shadow-[1px_1px_0px_#000]' 
                      : 'bg-neutral-700 text-neutral-300 border-neutral-800'
                  }`}
                >
                  {isAutoPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{isAutoPlaying ? "Aktif" : "Jeda"}</span>
                </button>
              </div>
            </div>

            {/* Giant Stack Carousel Stage area */}
            <div className="w-full flex flex-col items-center justify-center p-2 relative">
              
              {/* Main Stack Container */}
              <div
                ref={galleryRef}
                className="relative w-full max-w-[280px] h-[340px] flex items-center justify-center mb-6"
              >
                {loveLetter.moments.map((moment, i) => (
                  <div
                    key={i}
                    className="moment-item absolute bg-white p-3 border-3 border-black rounded shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between pb-6 w-[240px] h-[300px] origin-bottom select-none cursor-pointer hover:border-[#e60023] transition-colors"
                    onClick={() => {
                      if (i === currentIndex) {
                        handleNext();
                      }
                    }}
                  >
                    {/* Polaroids Picture view bounds */}
                    <div className="w-full aspect-square border-2 border-black overflow-hidden relative bg-neutral-100">
                      <img
                        src={moment.url}
                        alt={moment.caption}
                        className="w-full h-full object-cover grayscale-[8%] contrast-[108%]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-1.5 right-1.5 bg-white border border-black rounded-full w-5.5 h-5.5 flex items-center justify-center font-space font-extrabold text-[10px] text-black shadow-[1px_1px_0px_#000]">
                        {i + 1}
                      </div>

                      {/* Sweet heart watermark overlay on active card */}
                      {i === currentIndex && (
                        <div className="absolute bottom-1 right-1 bg-[#ffc0db] text-black border border-black rounded-full p-1 shadow-[1px_1px_0px_#000] font-bold text-xs animate-pulse">
                          💖
                        </div>
                      )}
                    </div>

                    {/* Captions space */}
                    <p className="font-space text-[12px] font-black text-black text-center mt-3 tracking-tight border-b border-dashed border-gray-400 pb-1 italic">
                      {moment.caption}
                    </p>
                  </div>
                ))}
              </div>

              {/* Stack navigation controls panel */}
              <div className="flex items-center gap-4 z-40 relative">
                
                {/* Back button */}
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full bg-white text-black border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_#000] active:translate-y-[1px] cursor-pointer transition-all"
                  title="Foto Sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5 text-black" strokeWidth={3} />
                </button>

                {/* Dot Bullet Indicators */}
                <div className="flex gap-2">
                  {loveLetter.moments.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-3.5 h-3.5 rounded-full border-2 border-black transition-all cursor-pointer ${
                        idx === currentIndex
                          ? 'bg-[#e60023] scale-110 shadow-[2.5px_2.5px_0px_rgba(0,0,0,1)]'
                          : 'bg-[#ffc0db] shadow-[1px_1px_0px_rgba(0,0,0,1)]'
                      }`}
                      title={`Foto ke-${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Next button */}
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full bg-white text-black border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_#000] active:translate-y-[1px] cursor-pointer transition-all"
                  title="Foto Selanjutnya"
                >
                  <ChevronRight className="w-5 h-5 text-black" strokeWidth={3} />
                </button>

              </div>

              {/* Custom carousel progression loader bar */}
              <div className="w-full max-w-[240px] mt-4 h-3 bg-black border-2 border-black rounded-full overflow-hidden relative">
                <div
                  ref={progressLineRef}
                  className="h-full bg-gradient-to-r from-[#ffc0db] to-[#e60023] transition-all"
                  style={{ width: '0%' }}
                />
              </div>

            </div>

          </div>

          <div className="border-t-3 border-black pt-6 pb-2 px-4 flex flex-col items-center w-full">
            <TurtleFlower />
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6 border-t-3 border-black pt-6">
            <button
              onClick={() => setShowGalleryModal(true)}
              className="w-full sm:w-auto px-6 py-3 bg-[#e60023] text-white border-3 border-black rounded-full font-space font-bold text-sm tracking-wide shadow-[4px_4px_0px_#000] hover:translate-y-[-2.5px] hover:shadow-[6px_6px_0px_#000] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Lihat Semua Foto 📸</span>
            </button>
            <button
              onClick={onRestart}
              className="w-full sm:w-auto px-6 py-3 bg-white text-black border-3 border-black rounded-full font-space font-bold text-sm tracking-wide shadow-[4px_4px_0px_#000] hover:translate-y-[-2.5px] hover:shadow-[6px_6px_0px_#000] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              <span>Ulangi Kuis Cinta 💖</span>
            </button>
          </div>

        </div>

        {/* Bottom footer status strip */}
        <div className="bg-[#000000] h-6 flex items-center justify-between px-4 text-[10px] text-white font-mono tracking-wider">
          <span>Diabadikan dalam ingatan terindah</span>
          <span className="animate-pulse">● Selalu Bahagia Bersamamu</span>
        </div>
      </div>

      {/* Flower Particle Bursts Fixed Layer */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {flowerBursts.map((flower) => (
          <FlowerParticle key={flower.id} flower={flower} />
        ))}
      </div>

      {/* Love Confirmation Modal */}
      {showLoveModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white border-4 border-black rounded-2xl overflow-hidden shadow-[8px_8px_0px_#000] relative">
            
            {/* Header bar */}
            <div className="bg-[#ffc0db] border-b-4 border-black px-4 py-3 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-black bg-[#e60023] animate-ping absolute" />
                <span className="w-3.5 h-3.5 rounded-full border-2 border-black bg-[#e60023]" />
                <span className="w-3.5 h-3.5 rounded-full border-2 border-black bg-white" />
              </div>
              <span className="font-space font-black text-black text-xs sm:text-sm uppercase tracking-wider">
                🎁 PELUKAN TERKIRIM !
              </span>
              <button
                onClick={() => setShowLoveModal(false)}
                className="w-7 h-7 bg-white text-black border-2 border-black rounded-full flex items-center justify-center font-bold text-xs hover:bg-[#e60023] hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal content */}
            <div className="p-6 bg-[#fff7f9] flex flex-col items-center text-center gap-5">
              
              {/* Giant blooming flower animation wrapper */}
              <div className="relative w-28 h-28 flex items-center justify-center bg-white border-3 border-black rounded-full shadow-[4px_4px_0px_#000]">
                {/* Spin background ray */}
                <div className="absolute inset-0 border-4 border-dashed border-[#ffc0db] rounded-full animate-spin pointer-events-none" style={{ animationDuration: '10s' }} />
                
                {/* Giant pulsing flower */}
                <span className="text-5xl animate-bounce" style={{ animationDuration: '1.2s' }}>🌸</span>
                
                {/* Floating mini hearts */}
                <span className="absolute top-2 right-2 text-xl animate-pulse">✨</span>
                <span className="absolute bottom-2 left-2 text-xl animate-bounce" style={{ animationDelay: '0.4s' }}>💖</span>
              </div>

              {/* Title & Body message with gentle human-crafted language */}
              <div className="space-y-2">
                <h3 className="font-space font-black text-black text-lg sm:text-xl uppercase tracking-tight">
                  Awww... Hangat Banget! 🤗❤️
                </h3>
                <p className="font-sans font-bold text-xs sm:text-sm text-gray-800 leading-relaxed bg-yellow-50 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_#000]">
                  Cup! Pelukan paling hangat nan manis dan buket bunga cinta terindah udah berhasil terkirim ke hatimu ya sayang! 
                  <br /><br />
                  Semoga hadiah kecil hari ini bisa bikin kamu bahagia, senyum-senyum terus, dan inget kalau aku selalu ada buat kamu. Sayang banget sama kamu! 🥰✨
                </p>
              </div>

              <div className="w-full flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setShowLoveModal(false);
                    setShowGalleryModal(true);
                  }}
                  className="w-full py-3 bg-[#e60023] text-white border-3 border-black rounded-xl font-space font-extrabold text-sm tracking-wide shadow-[3px_3px_0px_#000] hover:translate-y-[-1.5px] hover:shadow-[4px_4px_0px_#000] active:translate-y-[0.5px] cursor-pointer transition-all flex items-center justify-center gap-1.5 uppercase"
                >
                  <span>Lihat Semua Foto Kolase 📸</span>
                </button>
                <button
                  onClick={() => setShowLoveModal(false)}
                  className="w-full py-2.5 bg-white text-black border-2 border-black rounded-xl font-space font-bold text-xs tracking-wide hover:bg-gray-100 cursor-pointer transition-all uppercase"
                >
                  <span>Tutup & Simpan Pesan ini 💖</span>
                </button>
              </div>
              
            </div>
            
          </div>
        </div>
      )}

      {/* Gallery Modal for All Media */}
      {showGalleryModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn overflow-hidden">
          <div className="w-full max-w-6xl max-h-full bg-[#fcedf2] border-4 border-black rounded-2xl overflow-hidden shadow-[8px_8px_0px_#000] relative flex flex-col">
            
            {/* Header bar */}
            <div className="bg-[#ffc0db] border-b-4 border-black px-4 py-3 flex items-center justify-between sticky top-0 z-20">
              <div className="flex gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-black bg-[#e60023] animate-ping absolute" />
                <span className="w-3.5 h-3.5 rounded-full border-2 border-black bg-[#e60023]" />
                <span className="w-3.5 h-3.5 rounded-full border-2 border-black bg-white" />
              </div>
              <span className="font-space font-black text-black text-xs sm:text-lg uppercase tracking-wider">
                📸 Kolase Momen Kita Bersama ✨
              </span>
              <button
                onClick={() => setShowGalleryModal(false)}
                className="w-8 h-8 bg-white text-black border-2 border-black rounded-full flex items-center justify-center font-bold text-sm hover:bg-[#e60023] hover:text-white transition-colors cursor-pointer shadow-[2px_2px_0px_#000]"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Gallery Content */}
            <div className="p-4 sm:p-8 overflow-y-auto w-full h-full custom-scrollbar">
              <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4 pb-12">
                {allMedia.map((filename, idx) => (
                  <div key={idx} className="break-inside-avoid relative group">
                    <div className="border-3 border-black bg-white p-2 rounded-xl shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#e60023] hover:-translate-y-1 transition-all duration-300">
                      {filename.endsWith('.mp4') ? (
                        <video 
                          src={`/foto/${encodeURIComponent(filename)}`} 
                          autoPlay 
                          loop 
                          muted 
                          playsInline 
                          className="w-full rounded-lg border-2 border-black object-cover" 
                        />
                      ) : (
                        <img 
                          src={`/foto/${encodeURIComponent(filename)}`} 
                          alt="Momen" 
                          className="w-full rounded-lg border-2 border-black object-cover" 
                          loading="lazy"
                        />
                      )}
                      <div className="absolute top-3 left-3 bg-[#ffc0db] text-black font-space font-bold text-[10px] px-2 py-0.5 border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                        #{idx + 1}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white border-t-4 border-black p-4 flex justify-center sticky bottom-0">
               <button
                  onClick={() => setShowGalleryModal(false)}
                  className="px-8 py-3 bg-yellow-300 text-black border-3 border-black rounded-full font-space font-extrabold tracking-wide shadow-[4px_4px_0px_#000] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000] active:translate-y-[1px] transition-all cursor-pointer"
                >
                  Tutup Galeri
                </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Custom Flower Particle Component
function FlowerParticle({ flower }: { key?: any; flower: any }) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elRef.current) return;
    
    gsap.fromTo(
      elRef.current,
      {
        x: flower.startX,
        y: flower.startY,
        scale: 0.1,
        rotation: 0,
        opacity: 1,
      },
      {
        x: flower.startX + flower.targetX,
        y: flower.startY + flower.targetY,
        scale: flower.scale,
        rotation: flower.rotation + (Math.random() > 0.5 ? 270 : -270),
        opacity: 0,
        duration: 1.6 + Math.random() * 0.8,
        ease: 'power2.out',
      }
    );
  }, [flower]);

  return (
    <div
      ref={elRef}
      className="absolute text-4xl sm:text-5xl select-none filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)] pointer-events-none"
      style={{
        left: 0,
        top: 0,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {flower.emoji}
    </div>
  );
}
