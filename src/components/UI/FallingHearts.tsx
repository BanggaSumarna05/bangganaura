import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function FallingHearts() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // We can define multiple colors of translucent romantic Y2K hearts
    const heartColors = ['#e60023', '#ffc0db', '#fad3e4', '#ffffff', '#ffd93d'];
    const totalHearts = 35; // optimal balance for performance and look
    const heartsArray: HTMLDivElement[] = [];

    const ctx = gsap.context(() => {
      for (let i = 0; i < totalHearts; i++) {
        const heartEl = document.createElement('div');
        heartEl.className = 'absolute pointer-events-none select-none z-0';
        
        // Random dimensions
        const size = gsap.utils.random(12, 28);
        heartEl.style.width = `${size}px`;
        heartEl.style.height = `${size}px`;
        
        // Pick a random romantic color
        const color = gsap.utils.random(heartColors);
        
        // Create clean vector heart SVG inside
        heartEl.innerHTML = `
          <svg viewBox="0 0 24 24" width="100%" height="100%" style="fill: ${color}; filter: drop-shadow(1.5px 1.5px 0px #000);">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        `;

        container.appendChild(heartEl);
        heartsArray.push(heartEl);

        // Randomize initial coordinates
        const initX = gsap.utils.random(0, window.innerWidth);
        const initY = gsap.utils.random(-150, -40); // spawn above viewport
        const initRotation = gsap.utils.random(-30, 30);
        const initOpacity = gsap.utils.random(0.3, 0.85);

        gsap.set(heartEl, {
          x: initX,
          y: initY,
          rotation: initRotation,
          opacity: initOpacity,
          scale: gsap.utils.random(0.6, 1.2),
        });

        // Infinite downward cascade timeline
        const duration = gsap.utils.random(6, 12);
        const delay = gsap.utils.random(0, 10);
        const swayAmount = gsap.utils.random(40, 100);

        // Falling movement
        gsap.to(heartEl, {
          y: window.innerHeight + 100,
          duration: duration,
          delay: delay,
          repeat: -1,
          ease: 'none',
          onRepeat: () => {
            // Re-spawn with updated horizontal positions each cycle
            gsap.set(heartEl, {
              x: gsap.utils.random(0, window.innerWidth),
              y: -50,
              opacity: gsap.utils.random(0.3, 0.85),
            });
          }
        });

        // Playful horizontal swaying movement
        gsap.to(heartEl, {
          x: `+=${swayAmount}`,
          duration: gsap.utils.random(3, 5),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Rotation wobble
        gsap.to(heartEl, {
          rotation: `+=${gsap.utils.random(45, 90)}`,
          duration: gsap.utils.random(4, 7),
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      }
    }, container);

    // Resize updates
    const handleResize = () => {
      heartsArray.forEach((heart) => {
        // clamp elements within boundaries if window shrinks
        const currentX = gsap.getProperty(heart, 'x') as number;
        if (currentX > window.innerWidth) {
          gsap.set(heart, { x: gsap.utils.random(0, window.innerWidth) });
        }
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert(); // revert animations instantly on unmount to make sure no leaks occur
      window.removeEventListener('resize', handleResize);
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-10"
      aria-hidden="true"
    />
  );
}
