import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { OptionConfig } from '../../data/appData';

interface InteractiveSceneProps {
  key?: string;
  question: string;
  options: OptionConfig[];
  onSelect: (optionId: string) => void;
}

export default function InteractiveScene({ question, options, onSelect }: InteractiveSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLButtonElement>(null);
  const rightCardRef = useRef<HTMLButtonElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);

  // Track active option (either clicked or hovered over) so we can display its custom collage
  const [activeOptionId, setActiveOptionId] = useState<string>(options[0]?.id || '');

  const activeOption = options.find((opt) => opt.id === activeOptionId) || options[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for the container & card setup
      gsap.fromTo(
        windowRef.current,
        { y: 150, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.2)' }
      );

      // Playful cards floating entry
      gsap.fromTo(
        centerCardRef.current,
        { scale: 0, rotation: -20 },
        { scale: 1, rotation: -4, duration: 0.8, delay: 0.4, ease: 'elastic.out(1.1, 0.7)' }
      );

      gsap.fromTo(
        [leftCardRef.current, rightCardRef.current],
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.6, stagger: 0.15, ease: 'power2.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Whenever activeOptionId changes, run a gorgeous drop animation on the polaroids
  useEffect(() => {
    if (!collageRef.current) return;
    const polaroids = collageRef.current.querySelectorAll('.polaroid-item');
    if (polaroids.length === 0) return;

    gsap.fromTo(
      polaroids,
      { scale: 0.4, y: 40, opacity: 0, rotation: () => gsap.utils.random(-15, 15) },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.4)',
        rotation: (i) => (i === 0 ? -6 : i === 1 ? 5 : -2),
      }
    );
  }, [activeOptionId]);

  // Hover animations using GSAP for precise control of scale & tilt
  const handleHoverStart = (el: HTMLButtonElement | null, dir: 'left' | 'right', optionId: string) => {
    if (!el) return;
    setActiveOptionId(optionId);
    gsap.to(el, {
      scale: 1.05,
      rotation: dir === 'left' ? -2 : 2,
      borderColor: '#e60023',
      boxShadow: '10px 10px 0px 0px #000000',
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleHoverEnd = (el: HTMLButtonElement | null) => {
    if (!el) return;
    gsap.to(el, {
      scale: 1,
      rotation: 0,
      borderColor: '#000000',
      boxShadow: '6px 6px 0px 0px #000000',
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleChoice = (optionId: string, cardEl: HTMLButtonElement | null) => {
    if (!cardEl) return;
    setActiveOptionId(optionId);

    const otherCardEl = cardEl === leftCardRef.current ? rightCardRef.current : leftCardRef.current;

    // Sweet GSAP selection transition
    const tl = gsap.timeline({
      onComplete: () => onSelect(optionId),
    });

    // Animate chosen card jumping upfront and rotating straight, and other fading away
    tl.to(otherCardEl, {
      opacity: 0,
      scale: 0.8,
      y: 100,
      duration: 0.4,
      ease: 'power2.in',
    }, 0);

    tl.to(centerCardRef.current, {
      opacity: 0,
      scale: 0.5,
      rotation: -15,
      y: -100,
      duration: 0.4,
      ease: 'power2.in',
    }, 0);

    // Fade out the collage stage
    tl.to(collageRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.3,
    }, 0);

    tl.to(cardEl, {
      scale: 1.12,
      rotation: 0,
      y: -20,
      zIndex: 50,
      duration: 0.5,
      ease: 'back.out(1.5)',
    }, 0)
      .to(windowRef.current, {
        scale: 0.95,
        opacity: 0,
        y: -100,
        duration: 0.5,
        delay: 0.2,
        ease: 'power2.in',
      });
  };

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center min-h-[80vh] w-full px-2 py-6 z-20 relative select-none"
    >
      {/* Neo-Brutalism Window */}
      <div
        ref={windowRef}
        className="w-full max-w-5xl bg-[#fff7f9] border-4 border-black neo-shadow-lg rounded-2xl flex flex-col overflow-hidden"
      >
        {/* Title bar resembling classic desktop system frame */}
        <div className="bg-[#ffc0db] border-b-4 border-black px-4 py-3 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="w-4 h-4 rounded-full border-2 border-black bg-[#e60023]" />
            <span className="w-4 h-4 rounded-full border-2 border-black bg-white" />
            <span className="w-4 h-4 rounded-full border-2 border-black bg-[#7ec8f8]" />
          </div>
          <span className="text-black font-space font-bold uppercase text-xs tracking-wider">
            Matchmaking Console v1.0 • Kuis Spesial Pacar 🧸
          </span>
          <span className="w-4" />
        </div>

        {/* Content area: top cards */}
        <div className="p-4 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative">
          
          {/* Option A (Left Card) */}
          <button
            ref={leftCardRef}
            onClick={() => handleChoice(options[0].id, leftCardRef.current)}
            onMouseEnter={() => handleHoverStart(leftCardRef.current, 'left', options[0].id)}
            onMouseLeave={() => handleHoverEnd(leftCardRef.current)}
            className="w-full md:w-[32%] bg-white border-3 border-black p-5 rounded-xl text-left shadow-[6px_6px_0px_0px_#000000] cursor-pointer flex flex-col justify-between min-h-[190px] transition-shadow duration-150 active:translate-y-1"
          >
            <div>
              <div className="w-8 h-8 rounded-lg bg-[#7ec8f8] border-2 border-black mb-3 flex items-center justify-center text-sm font-space font-bold text-black shadow-[2px_2px_0px_#000]">
                A
              </div>
              <h3 className="font-space font-black text-lg md:text-xl text-black leading-snug mb-1.5">
                {options[0].title}
              </h3>
            </div>
            <p className="text-xs text-gray-700 font-sans tracking-wide leading-relaxed mt-1 font-medium">
              {options[0].description}
            </p>
          </button>

          {/* Central Question Card */}
          <div
            ref={centerCardRef}
            className="w-full max-w-[270px] md:w-[32%] bg-[#e60023] border-3 border-black rounded-2xl p-5 shadow-neo-lg text-center aspect-[5/6] flex flex-col justify-between relative origin-center"
            style={{ transform: 'rotate(-3deg)' }}
          >
            <div className="absolute top-2 left-2 text-white text-base">❤️</div>
            <div className="absolute top-2 right-2 text-white text-base">❤️</div>
            <div className="absolute bottom-2 left-2 text-white text-base">❤️</div>
            <div className="absolute bottom-2 right-2 text-white text-base">❤️</div>

            <div className="my-auto flex flex-col items-center justify-center p-1">
              <span className="text-[10px] text-white uppercase font-space font-black tracking-widest bg-black px-2 py-0.5 rounded-full mb-3">
                CINTA STATUS
              </span>
              <h2 className="text-white font-display italic text-lg sm:text-xl md:text-2xl font-black leading-tight drop-shadow-[2.5px_2.5px_0px_#000] tracking-tight">
                {question}
              </h2>
            </div>
          </div>

          {/* Option B (Right Card) */}
          <button
            ref={rightCardRef}
            onClick={() => handleChoice(options[1].id, rightCardRef.current)}
            onMouseEnter={() => handleHoverStart(rightCardRef.current, 'right', options[1].id)}
            onMouseLeave={() => handleHoverEnd(rightCardRef.current)}
            className="w-full md:w-[32%] bg-white border-3 border-black p-5 rounded-xl text-left shadow-[6px_6px_0px_0px_#000000] cursor-pointer flex flex-col justify-between min-h-[190px] transition-shadow duration-150 active:translate-y-1"
          >
            <div>
              <div className="w-8 h-8 rounded-lg bg-[#ffc0db] border-2 border-black mb-3 flex items-center justify-center text-sm font-space font-bold text-black shadow-[2px_2px_0px_#000]">
                B
              </div>
              <h3 className="font-space font-black text-lg md:text-xl text-black leading-snug mb-1.5">
                {options[1].title}
              </h3>
            </div>
            <p className="text-xs text-gray-700 font-sans tracking-wide leading-relaxed mt-1 font-medium">
              {options[1].description}
            </p>
          </button>
        </div>

        {/* Polaroid Collage Stage (Satisfies Indonesian: "Kalo pilih soal muncul foto kolase") */}
        <div className="bg-[#fad3e4]/30 border-t-3 border-black p-6 flex flex-col items-center justify-center min-h-[220px]">
          <div className="flex items-center gap-1.5 mb-3 bg-white px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0px_#000]">
            <span className="animate-spin text-sm">📸</span>
            <span className="font-space font-bold text-[10px] sm:text-xs text-black uppercase tracking-wider">
              Sorotan Memori Bersama ({activeOption?.title})
            </span>
          </div>

          {/* Interactive Stacked Polaroid photos list */}
          <div
            ref={collageRef}
            className="flex flex-wrap justify-center items-center gap-6 md:gap-10 w-full"
          >
            {activeOption?.collage?.map((photo, i) => (
              <div
                key={i}
                className="polaroid-item bg-white p-3 border-3 border-black rounded shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] origin-bottom transition-all duration-300 hover:scale-110 hover:z-30 cursor-crosshair pb-5"
                style={{
                  transform: `rotate(${photo.rotation}deg)`,
                  maxWidth: '170px',
                }}
              >
                {/* Photo aspect wrapper */}
                <div className="w-full aspect-square border-2 border-black overflow-hidden relative bg-neutral-200">
                  {photo.url.endsWith('.mp4') ? (
                    <video
                      src={photo.url}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover grayscale-[15%] contrast-[110%] select-none pointer-events-none"
                    />
                  ) : (
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-full object-cover grayscale-[15%] contrast-[110%] select-none pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  {/* Neon ribbon pin decorative */}
                  <div className="absolute top-1 left-1 bg-[#e60023] text-white text-[8px] font-space font-bold px-1 rounded border border-black shadow-[1px_1px_0px_rgb(0,0,0)]">
                    #LOVE
                  </div>
                </div>
                {/* Handwritten marker text caption */}
                <p className="font-space text-[11px] font-extrabold text-black text-center mt-3 tracking-tight truncate">
                  {photo.caption}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom loading bar wrapper for structural authenticity */}
        <div className="bg-[#000000] h-6 flex items-center justify-between px-4">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-[#ffc0db] rounded-full" />
            <span className="w-1.5 h-1.5 bg-[#7ec8f8] rounded-full" />
            <span className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
          <div className="text-[10px] text-white font-mono tracking-wider">
            POLAROID STREAM SYNCED WITH LOVECORP MEMORY CHIP
          </div>
        </div>
      </div>
    </div>
  );
}
