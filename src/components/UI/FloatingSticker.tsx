import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface FloatingStickerProps {
  key?: string;
  type: 'smiley' | 'sunflower' | 'star' | 'cloud' | 'heart' | 'flower-pink';
  positionClass: string;
  scale?: number;
  rotation?: number;
}

export default function FloatingSticker({ type, positionClass, scale = 1, rotation = 0 }: FloatingStickerProps) {
  const stickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stickerRef.current;
    if (!el) return;

    // Create a GSAP context to safely handle animations and cleanups
    const ctx = gsap.context(() => {
      // Setup floating, rotating, and soft scaling values to feel alive
      const randomY = gsap.utils.random(15, 30);
      const randomX = gsap.utils.random(10, 20);
      const randomRot = gsap.utils.random(8, 15);
      const randomDur = gsap.utils.random(3, 5);

      // Simple infinite floating movement
      gsap.to(el, {
        y: `+=${randomY}`,
        x: `-=${randomX}`,
        rotation: `+=${randomRot}`,
        duration: randomDur,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);

    return () => {
      ctx.revert(); // clean up animation immediately on unmount
    };
  }, []);

  const renderVectorSticker = () => {
    switch (type) {
      case 'smiley':
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none drop-shadow-[3px_3px_0px_rgba(0,0,0,1)]">
            {/* Outline */}
            <circle cx="50" cy="50" r="46" fill="#facc15" stroke="#000000" strokeWidth="4" />
            {/* Eyes */}
            <ellipse cx="36" cy="40" rx="4" ry="7" fill="#000000" />
            <ellipse cx="64" cy="40" rx="4" ry="7" fill="#000000" />
            {/* Smiling Mouth */}
            <path d="M 30,58 A 20,20 0 0,0 70,58" fill="none" stroke="#000000" strokeWidth="5.5" strokeLinecap="round" />
          </svg>
        );

      case 'sunflower':
        return (
          <svg viewBox="0 0 120 120" className="w-20 h-20 select-none pointer-events-none drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            <g transform="translate(60,60)">
              {/* Petals */}
              {[...Array(12)].map((_, i) => (
                <path
                  key={i}
                  d="M -10,-10 C -15,-40 15,-40 10,-10 Z"
                  fill="#ffc0db" // pink petals
                  stroke="#000000"
                  strokeWidth="3.5"
                  transform={`rotate(${i * 30})`}
                />
              ))}
              {/* Center */}
              <circle cx="0" cy="0" r="24" fill="#facc15" stroke="#000000" strokeWidth="3.5" />
              {/* Face inside sunflower */}
              <circle cx="-8" cy="-4" r="2.5" fill="#000000" />
              <circle cx="8" cy="-4" r="2.5" fill="#000000" />
              <path d="M -10,6 A 10,10 0 0,0 10,6" fill="none" stroke="#000000" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </svg>
        );

      case 'flower-pink':
        return (
          <svg viewBox="0 0 100 100" className="w-16 h-16 select-none pointer-events-none drop-shadow-[3px_3px_0px_rgba(0,0,0,1)]">
            <g transform="translate(50,50)">
              {/* Petals */}
              {[...Array(8)].map((_, i) => (
                <circle
                  key={i}
                  cx="0"
                  cy="-22"
                  r="15"
                  fill="#ffc0db" // Y2K iconic pink flower
                  stroke="#000000"
                  strokeWidth="3.5"
                  transform={`rotate(${i * 45})`}
                />
              ))}
              {/* Center yellow face */}
              <circle cx="0" cy="0" r="16" fill="#fef08a" stroke="#000000" strokeWidth="3.5" />
              <circle cx="-5" cy="-2" r="2" fill="#000000" />
              <circle cx="5" cy="-2" r="2" fill="#000000" />
              <path d="M -6,5 Q 0,10 6,5" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </svg>
        );

      case 'star':
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 select-none pointer-events-none drop-shadow-[3px_3px_0px_rgba(0,0,0,1)]">
            {/* Custom puffy Y2K star with thick lines */}
            <path
              d="M 50,4 C 50,35 35,50 4,50 C 35,50 50,65 50,96 C 50,65 65,50 96,50 C 65,50 50,35 50,4 Z"
              fill="#ffffff"
              stroke="#000000"
              strokeWidth="4"
              strokeLinejoin="miter"
            />
          </svg>
        );

      case 'cloud':
        return (
          <svg viewBox="0 0 120 80" className="w-24 h-16 select-none pointer-events-none drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            {/* Cute chunky fluffy Y2K Cloud with thick black outline */}
            <path
              d="M 25,55 
                 C 10,55 5,40 20,30 
                 C 15,10 45,5 55,20 
                 C 65,5 95,10 95,30 
                 C 110,30 115,45 100,55 
                 C 110,70 80,72 70,60 
                 C 60,72 30,70 25,55 Z"
              fill="#ffffff"
              stroke="#000000"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
        );

      case 'heart':
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 select-none pointer-events-none drop-shadow-[3px_3px_0px_rgba(0,0,0,1)]">
            <path
              d="M 50,30 
                 C 35,5 5,15 15,45 
                 C 25,65 45,80 50,90 
                 C 55,80 75,65 85,45 
                 C 95,15 65,5 50,30 Z"
              fill="#e60023" // deep Y2K cherry red
              stroke="#000000"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={stickerRef}
      className={`absolute ${positionClass} z-10 pointer-events-none select-none transition-transform`}
      style={{
        transform: `scale(${scale}) rotate(${rotation}deg)`,
      }}
    >
      {renderVectorSticker()}
    </div>
  );
}
