"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, type PanInfo } from "framer-motion";
import Image from "next/image";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Great_Vibes } from "next/font/google";

const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"] });

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setIsMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return isMobile;
}

const images = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop",
    alt: "Black sneaker with red sole",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=800&auto=format&fit=crop",
    alt: "White minimalist sneaker",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=800&auto=format&fit=crop",
    alt: "Navy blue running shoe",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop",
    alt: "Red athletic sneaker",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=800&auto=format&fit=crop",
    alt: "Green hiking boot",
  },
];

export function VerticalImageStack() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const lastNavigationTime = useRef(0);
  const navigationCooldown = 400;
  const isMobile = useIsMobile();

  const navigate = useCallback((newDirection: number) => {
    const now = Date.now();
    if (now - lastNavigationTime.current < navigationCooldown) return;
    lastNavigationTime.current = now;

    setCurrentIndex((prev) => {
      if (newDirection > 0) {
        return prev === images.length - 1 ? 0 : prev + 1;
      }
      return prev === 0 ? images.length - 1 : prev - 1;
    });
  }, []);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.y < -threshold) {
      navigate(1);
    } else if (info.offset.y > threshold) {
      navigate(-1);
    }
  };

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 30) {
        if (e.deltaY > 0) {
          navigate(1);
        } else {
          navigate(-1);
        }
      }
    },
    [navigate],
  );

  useEffect(() => {
    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  const getCardStyle = (index: number) => {
    const total = images.length;
    let diff = index - currentIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const d1 = isMobile ? 120 : 160;
    const d2 = isMobile ? 210 : 280;
    const d3 = isMobile ? 300 : 400;

    if (diff === 0) {
      return { y: 0, scale: 1, opacity: 1, zIndex: 5, rotateX: 0 };
    } else if (diff === -1) {
      return { y: -d1, scale: 0.82, opacity: 0.6, zIndex: 4, rotateX: 8 };
    } else if (diff === -2) {
      return { y: -d2, scale: 0.7, opacity: 0.3, zIndex: 3, rotateX: 15 };
    } else if (diff === 1) {
      return { y: d1, scale: 0.82, opacity: 0.6, zIndex: 4, rotateX: -8 };
    } else if (diff === 2) {
      return { y: d2, scale: 0.7, opacity: 0.3, zIndex: 3, rotateX: -15 };
    } else {
      return { y: diff > 0 ? d3 : -d3, scale: 0.6, opacity: 0, zIndex: 0, rotateX: diff > 0 ? -20 : 20 };
    }
  };

  const isVisible = (index: number) => {
    const total = images.length;
    let diff = index - currentIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return Math.abs(diff) <= 2;
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full max-w-full items-center justify-center overflow-hidden bg-background">
      {/* Signature Cosmos - en haut, intégrée au thème sombre */}
      <motion.div
        className={`pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 pt-[clamp(1.5rem,6vw,3rem)] ${greatVibes.className}`}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <span
          className="relative inline-block whitespace-nowrap text-[clamp(2rem,8vw,3.5rem)] font-normal tracking-wide text-white drop-shadow-[0_0_24px_rgba(255,255,255,0.15)]"
          style={{
            textShadow: "0 0 40px rgba(255,255,255,0.14), 0 0 90px rgba(255,255,255,0.08)",
          }}
        >
          Cosmos
          {/* Flourish / paraphe sous le "s" - ligne fine vers la droite */}
          <span
            className="absolute left-[100%] top-[0.65em] h-px w-10 origin-left rounded-full bg-white/95"
            style={{
              transform: "translateX(4px) rotate(-3deg)",
              boxShadow: "0 0 8px rgba(255,255,255,0.4)",
            }}
            aria-hidden
          />
        </span>
      </motion.div>

      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[min(600px,80vmax)] w-[min(600px,80vmax)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/[0.04] blur-3xl" />
      </div>

      {/* Card Stack - responsive width/height */}
      <div
        className="relative flex h-[min(500px,78dvh)] w-[min(320px,88vw)] items-center justify-center"
        style={{ perspective: "1200px" }}
      >
        {images.map((image, index) => {
          if (!isVisible(index)) return null;
          const style = getCardStyle(index);
          const isCurrent = index === currentIndex;

          return (
            <motion.div
              key={image.id}
              className="absolute cursor-grab active:cursor-grabbing"
              animate={{
                y: style.y,
                scale: style.scale,
                opacity: style.opacity,
                rotateX: style.rotateX,
                zIndex: style.zIndex,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
                mass: 1,
              }}
              drag={isCurrent ? "y" : false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              style={{
                transformStyle: "preserve-3d",
                zIndex: style.zIndex,
              }}
            >
              <div
                className="relative h-[min(420px,72dvh)] w-[min(280px,78vw)] overflow-hidden rounded-3xl bg-card ring-1 ring-border/20"
                style={{
                  boxShadow: isCurrent
                    ? "0 25px 50px -12px hsl(var(--foreground) / 0.15), 0 0 0 1px hsl(var(--foreground) / 0.05)"
                    : "0 10px 30px -10px hsl(var(--foreground) / 0.1)",
                }}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-foreground/10 via-transparent to-transparent" />

                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover w-full h-full"
                  draggable={false}
                  priority={isCurrent}
                />

                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation dots */}
      <div className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-1.5 sm:right-8 sm:gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (index !== currentIndex) {
                setCurrentIndex(index);
              }
            }}
            className={`h-1.5 w-1.5 rounded-full transition-all duration-300 sm:h-2 sm:w-2 ${
              index === currentIndex ? "h-5 bg-foreground sm:h-6" : "bg-foreground/30 hover:bg-foreground/50"
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>

      {/* Instruction hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 sm:bottom-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="flex flex-col items-center gap-1.5 text-muted-foreground sm:gap-2">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronUp className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
          </motion.div>
          <span className="text-[10px] font-medium tracking-widest uppercase sm:text-xs">Scroll or drag</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
          </motion.div>
        </div>
      </motion.div>

      {/* Counter */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 sm:left-8">
        <div className="flex flex-col items-center">
          <span className="text-3xl font-light text-foreground tabular-nums sm:text-4xl">
            {String(currentIndex + 1).padStart(2, "0")}
          </span>
          <div className="my-1.5 h-px w-6 bg-foreground/20 sm:my-2 sm:w-8" />
          <span className="text-xs text-muted-foreground tabular-nums sm:text-sm">{String(images.length).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
}
