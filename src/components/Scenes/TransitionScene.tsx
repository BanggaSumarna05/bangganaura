import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface TransitionSceneProps {
  onComplete: () => void;
  title: string;
  subtitle: string;
  duration?: number;
}

export default function TransitionScene({ onComplete, title, subtitle, duration = 3000 }: TransitionSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [progressText, setProgressText] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance bounce
      gsap.fromTo(
        windowRef.current,
        { scale: 0.8, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' }
      );

      // Smooth horizontal progress bar loading animation
      gsap.fromTo(
        progressBarRef.current,
        { width: '0%' },
        {
          width: '100%',
          duration: duration / 1000,
          ease: 'power1.inOut',
          onComplete: () => {
            // Outward animation before finalizing progress
            gsap.to(windowRef.current, {
              scale: 0.9,
              opacity: 0,
              y: -50,
              duration: 0.4,
              ease: 'power2.in',
              onComplete: onComplete,
            });
          }
        }
      );

      // Increment progress state matching duration
      const obj = { val: 0 };
      gsap.to(obj, {
        val: 100,
        duration: duration / 1000,
        ease: 'power1.inOut',
        onUpdate: () => {
          setProgressText(Math.floor(obj.val));
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete, duration]);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center min-h-[75vh] w-full px-4 z-20 relative select-none"
    >
      {/* Neo-brutalism Window Container */}
      <div
        ref={windowRef}
        className="w-full max-w-2xl bg-white border-4 border-black neo-shadow-lg rounded-2xl overflow-hidden text-center"
      >
        {/* Title Bar */}
        <div className="bg-[#7ec8f8] border-b-4 border-black px-4 py-3 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="w-4 h-4 rounded-full border-2 border-black bg-[#e60023]" />
            <span className="w-4 h-4 rounded-full border-2 border-black bg-white" />
            <span className="w-4 h-4 rounded-full border-2 border-black bg-yellow-400" />
          </div>
          <span className="text-black font-space font-bold uppercase text-xs tracking-wider">
            Lagi bersiap-siap... 💖
          </span>
          <span className="w-4" />
        </div>

        {/* Content Body */}
        <div className="p-8 md:p-12 flex flex-col items-center justify-center gap-6 min-h-[300px] bg-[#fff7f9]">
          
          {/* Animated Heart spinner */}
          <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
            {/* Spinning background outline circle */}
            <div className="absolute inset-0 border-4 border-dashed border-[#e60023] rounded-full animate-spin [animation-duration:8s]" />
            {/* Pulsating Heart */}
            <svg viewBox="0 0 24 24" className="w-10 h-10 fill-[#e60023] stroke-black stroke-2 animate-pulse">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          {/* Stroke display title 'WAIT a BIT...' */}
          <h2 className="retro-outline-text text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none">
            {title}
          </h2>

          <p className="text-sans text-sm sm:text-base font-semibold text-gray-700 max-w-md">
            {subtitle}
          </p>

          {/* Real interactive percent indicator */}
          <div className="font-space font-extrabold text-2xl text-black bg-[#ffc0db] px-4 py-1.5 rounded-xl border-3 border-black shadow-[3px_3px_0px_#000]">
            {progressText}%
          </div>
        </div>

        {/* Outer Progress Bar container */}
        <div className="h-8 bg-black border-t-4 border-black relative flex items-center overflow-hidden">
          {/* Actual moving progress block with active Y2K pink coloring */}
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#ffc0db] via-[#e60023] to-[#7ec8f8] border-r-4 border-black"
            style={{ width: '0%' }}
          />
          {/* Decorative progress grid */}
          <div className="absolute inset-x-0 inset-y-0 opacity-15 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
