import React, { useRef, useEffect } from "react";

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className = "",
  style = {},
}) => {
  const magnetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;
    let lastEvent: { x: number; y: number } | null = null;

    const updateTransform = () => {
      rafId = null;
      const el = magnetRef.current;
      if (!el || !lastEvent) return;

      const { left, top, width, height } = el.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distX = Math.abs(centerX - lastEvent.x);
      const distY = Math.abs(centerY - lastEvent.y);

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        const dx = (lastEvent.x - centerX) / strength;
        const dy = (lastEvent.y - centerY) / strength;
        el.style.transition = activeTransition;
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      } else {
        el.style.transition = inactiveTransition;
        el.style.transform = "translate3d(0px, 0px, 0)";
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastEvent = { x: e.clientX, y: e.clientY };
      if (rafId === null) {
        rafId = requestAnimationFrame(updateTransform);
      }
    };

    const handleMouseLeave = () => {
      const el = magnetRef.current;
      if (!el) return;
      el.style.transition = inactiveTransition;
      el.style.transform = "translate3d(0px, 0px, 0)";
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div
      ref={magnetRef}
      className={className}
      style={{
        ...style,
        transform: "translate3d(0px, 0px, 0)",
        transition: inactiveTransition,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};
