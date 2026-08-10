"use client";

import { useState, useEffect, useRef } from "react";

/**
 * Loads `eagerCount` frames immediately (enough for the first bit of scroll),
 * then streams the rest in the background so the page never blocks on the
 * full sequence. `images` grows in place as frames arrive; ScrollCanvas
 * already holds the last-drawn frame when the target index isn't ready yet.
 */
export function useImagePreloader(imageUrls: string[], eagerCount = 12) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [ready, setReady] = useState(false);
  const loadingRef = useRef(false);

  useEffect(() => {
    // Avoid double loading in React StrictMode
    if (loadingRef.current) return;
    loadingRef.current = true;

    if (imageUrls.length === 0) {
      Promise.resolve().then(() => setReady(true));
      return;
    }

    const loaded: HTMLImageElement[] = new Array(imageUrls.length);
    let cancelled = false;

    const loadOne = (url: string, index: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        const settle = () => {
          loaded[index] = img;
          resolve();
        };
        img.onload = settle;
        img.onerror = () => {
          console.warn(`Failed to load frame: ${url}`);
          settle();
        };
        img.src = url;
      });

    const eagerUrls = imageUrls.slice(0, eagerCount);
    const backgroundUrls = imageUrls.slice(eagerCount);

    Promise.all(eagerUrls.map((url, i) => loadOne(url, i))).then(() => {
      if (cancelled) return;
      // Keep the array at full length (later slots undefined until loaded)
      // so scroll-progress -> frame-index math stays stable as frames stream in.
      setImages(loaded.slice());
      setReady(true);

      // Stream the remaining frames in sequence, low priority, off the
      // critical path — no loading gate, just fill in as they arrive.
      const loadRest = async () => {
        for (let i = 0; i < backgroundUrls.length; i++) {
          if (cancelled) return;
          await loadOne(backgroundUrls[i], eagerCount + i);
          if (cancelled) return;
          setImages(loaded.slice());
        }
      };

      if ("requestIdleCallback" in window) {
        requestIdleCallback(() => loadRest());
      } else {
        setTimeout(loadRest, 200);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [imageUrls, eagerCount]);

  return { images, ready };
}
