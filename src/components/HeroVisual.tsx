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

      el.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg)`;
    };

    const onLeave = () => {
      el.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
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
      className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 transition-transform duration-200 ease-out will-change-transform"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className="absolute inset-3 rounded-[1.75rem] glass opacity-40"
        style={{ transform: "translateZ(-30px)" }}
      />
      <div
        className="absolute inset-0 rounded-[1.75rem] glass-strong"
        style={{ transform: "translateZ(-10px)" }}
      />
      <div
        className="absolute inset-5 rounded-[1.25rem] glass-strong flex flex-col items-center justify-center text-center"
        style={{ transform: "translateZ(20px)" }}
      >
        <div className="w-12 h-12 rounded-2xl bg-brand/20 border border-brand/30 flex items-center justify-center mb-4">
          <span className="font-display text-2xl text-brand">K</span>
        </div>
        <p className="font-display text-2xl tracking-tight">KEHSS</p>
        <p className="text-white/30 text-xs mt-1.5 tracking-wide">Est. 2001</p>
        <div className="mt-5 flex gap-1.5">
          {["Sci", "Com", "Arts"].map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/[0.06] text-white/50 border border-white/[0.06]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}