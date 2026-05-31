import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface HeroSceneProps {
  onNext: () => void;
  title: string;
  subtitle: string;
  buttonText: string;
}

export default function HeroScene({ onNext, title, subtitle, buttonText }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Elegant entrance animation for the Hero scene components
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { scale: 0.3, rotation: -12, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.6)' }
      );

      gsap.fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.4, ease: 'power2.out' }
      );

      gsap.fromTo(
        buttonRef.current,
        { scale: 0.5, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: 'back.out(2)' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleStart = () => {
    // Anim out before triggering next
    const tl = gsap.timeline({
      onComplete: onNext,
    });

    tl.to(buttonRef.current, { scale: 0.9, duration: 0.1 })
      .to(buttonRef.current, { scale: 1.2, opacity: 0, duration: 0.3, ease: 'power2.in' })
      .to(subtitleRef.current, { y: -30, opacity: 0, duration: 0.3 }, '-=0.2')
      .to(titleRef.current, { y: -100, scale: 0.8, rotate: -5, opacity: 0, duration: 0.4, ease: 'power2.in' }, '-=0.2');
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 text-center z-20 relative select-none"
    >
      {/* Title */}
      <h1
        ref={titleRef}
        className="retro-headline text-6xl sm:text-7xl md:text-8xl lg:text-9xl mb-8 tracking-tighter"
      >
        {title}
      </h1>

      {/* Subtitle / Tagline */}
      <p
        ref={subtitleRef}
        className="text-black font-space text-base sm:text-lg md:text-xl font-medium max-w-2xl mb-10 px-4 leading-relaxed filter drop-shadow-[0.5px_0.5px_0px_#fff]"
      >
        {subtitle}
      </p>

      {/* Custom Capsule Trigger Button */}
      <button
        ref={buttonRef}
        onClick={handleStart}
        className="neo-btn px-8 py-4 text-lg sm:text-xl flex items-center gap-3 cursor-pointer select-none active:translate-y-1"
        id="find-match-btn"
      >
        <span>{buttonText}</span>
        {/* Heart Icon container inside capsule button as shown in mock */}
        <div className="w-8 h-8 rounded-full bg-[#e60023] border-2 border-black flex items-center justify-center shadow-[1px_1px_0px_#000]">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white text-white">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      </button>
    </div>
  );
}
