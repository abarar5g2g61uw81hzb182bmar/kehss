"use client";

import { useRef, useEffect } from "react";

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent | DeviceOrientationEvent) => {
      let x = 0;
      let y = 0;
      if ("beta" in e && e.beta != null && e.gamma != null) {
        x = (e.gamma as number) / 18;
        y = ((e.beta as number) - 45) / 18;
      } else if ("clientX" in e) {
        const rect = el.getBoundingClientRect();
        x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
        y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
      }
      el.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
    };

    const onLeave = () => {
      el.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    };

    window.addEventListener("deviceorientation", onMove as EventListener);
    el.addEventListener("mousemove", onMove as EventListener);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("deviceorientation", onMove as EventListener);
      el.removeEventListener("mousemove", onMove as EventListener);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {/* Soft ambient glow */}
      <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-brand/15 blur-3xl pulse-soft" />

      <div
        ref={ref}
        className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-[22rem] lg:h-[22rem] transition-transform duration-200 ease-out will-change-transform float"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-3 rounded-[2rem] bg-brand-muted border border-brand/10"
          style={{ transform: "translateZ(-28px) rotate(-4deg)" }}
        />
        <div
          className="absolute inset-0 rounded-[2rem] bg-white border border-neutral-200/80 shadow-lift"
          style={{ transform: "translateZ(-8px)" }}
        />
        <div
          className="absolute inset-5 rounded-[1.5rem] bg-gradient-to-br from-brand to-brand-dark flex flex-col items-center justify-center text-center text-white shadow-brand"
          style={{ transform: "translateZ(20px)" }}
        >
          <span className="font-display font-bold text-5xl mb-1 leading-none">K</span>
          <p className="font-display font-bold text-2xl tracking-tight">KEHSS</p>
          <p className="text-white/60 text-xs mt-2 tracking-[0.15em] uppercase">Since 2001</p>
          <div className="mt-5 flex gap-1.5">
            {["Science", "Commerce", "Arts"].map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full text-[9px] font-semibold bg-white/15 text-white/90 tracking-wide"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
