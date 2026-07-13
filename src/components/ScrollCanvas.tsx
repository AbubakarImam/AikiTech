"use client";

import React, { useRef, useEffect } from "react";

interface ScrollCanvasProps {
  images: HTMLImageElement[];
  containerRef: React.RefObject<HTMLElement | null>;
}

export function ScrollCanvas({ images, containerRef }: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameIdRef = useRef<number | null>(null);
  const lastIndexRef = useRef<number>(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const drawFrame = (progress: number) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const frameCount = images.length;
      const rawIndex = Math.floor(progress * (frameCount - 1));
      const activeIndex = Math.max(0, Math.min(frameCount - 1, rawIndex));
      
      const img = images[activeIndex];
      if (!img) return;

      // Avoid drawing the same frame repeatedly
      if (lastIndexRef.current === activeIndex && canvas.width > 0) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
      const width = rect.width;
      const height = rect.height;

      // Adjust dimensions for High-DPI screens
      const targetWidth = Math.floor(width * dpr);
      const targetHeight = Math.floor(height * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const ratio = Math.min(width / iw, height / ih);
      
      const nw = iw * ratio;
      const nh = ih * ratio;
      
      const cx = (width - nw) / 2;
      const cy = (height - nh) / 2;

      ctx.drawImage(img, cx, cy, nw, nh);
      ctx.restore();

      lastIndexRef.current = activeIndex;
    };

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 800;
      
      const totalScrollable = rect.height - viewportHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));

      if (animationFrameIdRef.current !== null) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      animationFrameIdRef.current = requestAnimationFrame(() => drawFrame(progress));
    };

    // Attach passive scroll listener for high performance
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    
    // Draw initial frame
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrameIdRef.current !== null) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [images, containerRef]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full block max-w-full max-h-full"
      />
    </div>
  );
}
