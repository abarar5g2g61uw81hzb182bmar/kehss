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
        x = (e.gamma as number) / 20;
        y = ((e.beta as number) - 45) / 20;
      } else if ("clientX" in e) {
        const rect = el.getBoundingClientRect();
        x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
        y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      }
      el.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${-y}deg)`;
    };

    const onLeave = () => {
      el.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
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
    <div
      ref={ref}
      className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-[22rem] lg:h-[22rem] transition-transform duration-200 ease-out will-change-transform float"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className="absolute inset-2 rounded-[2rem] bg-red-50 border border-red-100"
        style={{ transform: "translateZ(-24px)" }}
      />
      <div
        className="absolute inset-0 rounded-[2rem] bg-white border border-neutral-200 shadow-lift"
        style={{ transform: "translateZ(-8px)" }}
      />
      <div
        className="absolute inset-5 rounded-[1.5rem] bg-gradient-to-br from-red-600 to-red-700 flex flex-col items-center justify-center text-center text-white shadow-lg"
        style={{ transform: "translateZ(16px)" }}
      >
        <span className="font-display text-4xl mb-1">K</span>
        <p className="font-display text-xl tracking-tight">KEHSS</p>
        <p className="text-white/70 text-xs mt-1.5">Since 2001</p>
        <div className="mt-4 flex gap-1.5">
          {["Science", "Commerce", "Arts"].map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-full text-[9px] font-medium bg-white/15 text-white/90"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
