"use client";

import { useState, useEffect, useRef } from "react";

export function useImagePreloader(imageUrls: string[]) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const loadingRef = useRef(false);

  useEffect(() => {
    // Avoid double loading in React StrictMode
    if (loadingRef.current) return;
    loadingRef.current = true;

    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];
    const total = imageUrls.length;

    if (total === 0) {
      setLoaded(true);
      return;
    }

    const loadImage = (url: string, index: number) => {
      const img = new Image();
      img.src = url;
      
      const onImageLoad = () => {
        loadedCount++;
        loadedImages[index] = img;
        setProgress(Math.round((loadedCount / total) * 100));
        
        if (loadedCount === total) {
          setImages(loadedImages);
          setLoaded(true);
        }
      };

      const onImageError = () => {
        // Fallback to prevent blocking the UI loader if a frame fails
        console.warn(`Failed to load frame: ${url}`);
        loadedCount++;
        loadedImages[index] = img; // store reference anyway to avoid index shifts
        setProgress(Math.round((loadedCount / total) * 100));
        
        if (loadedCount === total) {
          setImages(loadedImages);
          setLoaded(true);
        }
      };

      img.onload = onImageLoad;
      img.onerror = onImageError;
    };

    imageUrls.forEach((url, index) => {
      loadImage(url, index);
    });

  }, [imageUrls]);

  return { images, progress, loaded };
}
