import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function TurtleFlower() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(true);

  // 3D Perspective Animation Setup
  useEffect(() => {
    const container = containerRef.current;
    const wrapper = canvasWrapperRef.current;
    if (!container || !wrapper) return;

    // Set perspective on the parent to give depth
    gsap.set(container, { perspective: 1000 });
    gsap.set(wrapper, { transformStyle: "preserve-3d" });

    // Base floating animation
    const floatAnim = gsap.to(wrapper, {
      rotationX: 15,
      rotationY: -15,
      rotationZ: 2,
      y: -5,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });

    const handleMouseMove = (e: MouseEvent) => {
      floatAnim.pause();
      const rect = container.getBoundingClientRect();
      // Calculate from -1 to 1
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      // Max tilt degrees
      const tiltX = -y * 30; 
      const tiltY = x * 30;

      gsap.to(wrapper, {
        rotationX: tiltX,
        rotationY: tiltY,
        rotationZ: x * 5,
        duration: 0.6,
        ease: "power2.out",
        overwrite: "auto"
      });
    };

    const handleMouseLeave = () => {
      gsap.to(wrapper, {
        rotationX: 15,
        rotationY: -15,
        rotationZ: 2,
        duration: 1.5,
        ease: "elastic.out(1, 0.4)",
        onComplete: () => floatAnim.play()
      });
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      floatAnim.kill();
    };
  }, []);

  // Flower Drawing Setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Use fixed 800x800 internal resolution to perfectly match Python turtle.setup(800, 800)
    // CSS will handle scaling it down responsively
    const WIDTH = 800;
    const HEIGHT = 800;
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = WIDTH * dpr;
    canvas.height = HEIGHT * dpr;
    ctx.scale(dpr, dpr);

    // JS implementation of Python Turtle
    class Turtle {
      ctx: CanvasRenderingContext2D;
      x: number;
      y: number;
      heading: number;

      constructor(ctx: CanvasRenderingContext2D, startX: number, startY: number) {
        this.ctx = ctx;
        this.x = startX;
        this.y = startY;
        this.heading = 0; // 0 is pointing right
      }

      left(deg: number) {
        this.heading -= deg;
      }
      
      right(deg: number) {
        this.heading += deg;
      }

      forward(distance: number) {
        const h = this.heading * Math.PI / 180;
        const nx = this.x + distance * Math.cos(h);
        const ny = this.y + distance * Math.sin(h);
        this.ctx.beginPath();
        this.ctx.moveTo(this.x, this.y);
        this.ctx.lineTo(nx, ny);
        this.ctx.stroke();
        this.x = nx;
        this.y = ny;
      }

      circle(radius: number, extent: number) {
        const r = Math.abs(radius);
        if (r === 0) return;
        const isNegative = radius < 0;
        
        const h = this.heading * Math.PI / 180;
        const e = extent * Math.PI / 180;

        let cx, cy, startAngle, endAngle;

        if (!isNegative) {
          cx = this.x + r * Math.cos(h - Math.PI/2);
          cy = this.y + r * Math.sin(h - Math.PI/2);
          startAngle = h + Math.PI/2;
          endAngle = startAngle - e; 
        } else {
          cx = this.x + r * Math.cos(h + Math.PI/2);
          cy = this.y + r * Math.sin(h + Math.PI/2);
          startAngle = h - Math.PI/2;
          endAngle = startAngle + e;
        }

        this.ctx.beginPath();
        this.ctx.arc(cx, cy, r, startAngle, endAngle, !isNegative);
        this.ctx.stroke();

        this.x = cx + r * Math.cos(endAngle);
        this.y = cy + r * Math.sin(endAngle);
        this.heading += (isNegative ? extent : -extent);
      }
    }

    const t = new Turtle(ctx, WIDTH / 2, HEIGHT / 2);
    
    // Background color
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    function* drawFlower() {
      t.x = WIDTH / 2;
      t.y = HEIGHT;
      t.heading = -90; // Face UP

      // --- PHASE 1: GROWING STEM ---
      ctx.strokeStyle = '#2e7d32'; // Dark Green
      ctx.lineWidth = 14;

      for (let i = 0; i < 50; i++) {
        t.forward(5);
        t.right(0.3); // Slight curve to the right
        yield;
      }

      // Draw right leaf
      const stemX1 = t.x, stemY1 = t.y, stemH1 = t.heading;
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#4caf50'; // Light Green
      t.right(40);
      for (let i = 0; i < 20; i++) {
        t.circle(-60, 4.5);
        yield;
      }
      t.right(90);
      for (let i = 0; i < 20; i++) {
        t.circle(-60, 4.5);
        yield;
      }

      // Return to stem
      t.x = stemX1; t.y = stemY1; t.heading = stemH1;
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#2e7d32';

      for (let i = 0; i < 60; i++) {
        t.forward(4);
        t.left(0.4); // Curve to the left
        yield;
      }

      // Draw left leaf
      const stemX2 = t.x, stemY2 = t.y, stemH2 = t.heading;
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#4caf50';
      t.left(40);
      for (let i = 0; i < 20; i++) {
        t.circle(60, 4.5);
        yield;
      }
      t.left(90);
      for (let i = 0; i < 20; i++) {
        t.circle(60, 4.5);
        yield;
      }

      // Return to stem
      t.x = stemX2; t.y = stemY2; t.heading = stemH2;
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#2e7d32';

      for (let i = 0; i < 40; i++) {
        t.forward(4);
        t.right(0.1);
        yield;
      }

      // --- PHASE 2: BLOOMING FLOWER ---
      const topX = t.x, topY = t.y, topH = t.heading;
      // Palette of beautiful pink shades
      const colors = ['#c9184a', '#ff4d6d', '#ff758f', '#ff8fa3', '#ffb3c1'];
      
      // Draw outer layers first, moving inwards
      for (let layer = 4; layer >= 0; layer--) {
        const petals = 8 + layer * 3;
        ctx.lineWidth = 2 + layer;
        ctx.strokeStyle = colors[layer % colors.length];
        
        // Draw petals one by one for blooming effect
        for (let p = 0; p < petals; p++) {
          t.x = topX; t.y = topY;
          t.heading = topH + (p * 360 / petals) + (layer * 15);
          
          const r = 50 + layer * 20;
          t.circle(r, 60);
          t.left(120);
          t.circle(r, 60);
          
          yield;
        }
      }

      // Draw center pistil (serbuk sari)
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      for (let i = 0; i < 24; i++) {
        t.x = topX; t.y = topY;
        t.heading = i * 15;
        t.forward(20);
        
        // Draw tiny yellow dot at the end
        ctx.fillStyle = '#ffb703';
        ctx.beginPath();
        ctx.arc(t.x, t.y, 4, 0, Math.PI * 2);
        ctx.fill();
        
        yield;
      }
    }

    const animation = drawFlower();
    let animationFrameId: number;

    const drawFrame = () => {
      // Speed multiplier
      for (let step = 0; step < 4; step++) {
        const result = animation.next();
        if (result.done) {
          setIsDrawing(false);
          return;
        }
      }
      animationFrameId = requestAnimationFrame(drawFrame);
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full flex flex-col items-center justify-center p-4 bg-white border-3 border-black rounded-xl shadow-[4px_4px_0px_#000] relative overflow-hidden group min-h-[400px]">
      
      {/* Decorative Neo-Brutalist tags */}
      <div className="absolute top-3 left-3 bg-[#e60023] text-white text-[10px] font-space font-bold px-2 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000] z-20 uppercase">
        3D Interactive Flower 🌹
      </div>
      
      <div className="absolute top-3 right-3 flex gap-1 z-20">
        <span className="w-3 h-3 rounded-full border-2 border-black bg-yellow-300" />
        <span className="w-3 h-3 rounded-full border-2 border-black bg-[#ffc0db]" />
        <span className="w-3 h-3 rounded-full border-2 border-black bg-[#7ec8f8]" />
      </div>

      <div 
        ref={canvasWrapperRef}
        className="relative w-full max-w-[320px] sm:max-w-[400px] aspect-square mt-8 cursor-move"
      >
        {/* Layer 1: The shadow */}
        <div 
          className="absolute inset-0 bg-black rounded-lg border-2 border-black"
          style={{ transform: "translateZ(-30px)" }}
        />
        
        {/* Layer 2: The actual canvas drawing */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full rounded-lg border-2 border-black bg-[#1a1a1a]"
          style={{ transform: "translateZ(20px)" }}
        />
      </div>

      <div className="mt-12 font-space font-bold text-sm text-center tracking-wide z-20">
        {isDrawing ? (
          <span className="animate-pulse text-[#e60023]">Menggambar Bunga... 🎨 (Geser Layar!)</span>
        ) : (
          <span className="text-black bg-yellow-200 px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0px_#000]">Coba Sentuh & Geser! 🌹✨</span>
        )}
      </div>
    </div>
  );
}
