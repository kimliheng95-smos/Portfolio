import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  isCross: boolean;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
  width: number;
  hue: "cyan" | "gold" | "white";
  isComet: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  r: number;
  color: string;
}

export const NightSkyBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const starPalette = [
      "255, 255, 255",
      "226, 240, 255",
      "255, 232, 200",
      "186, 230, 253",
    ];

    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let sparks: Spark[] = [];

    const buildStars = () => {
      const isMobile = width < 640;
      const count = isMobile ? 85 : 155;
      stars = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r:
          idx % 17 === 0
            ? 1.7 + Math.random() * 0.9
            : 0.55 + Math.random() * 1.15,
        baseAlpha: 0.35 + Math.random() * 0.6,
        twinkleSpeed: 0.7 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        color: starPalette[idx % starPalette.length],
        isCross: idx % 23 === 0,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const spawnMeteor = (isComet = false) => {
      const fromLeft = Math.random() > 0.45;
      const startX = fromLeft
        ? Math.random() * width * 0.65
        : width * (0.35 + Math.random() * 0.65);
      const startY = Math.random() * height * 0.45 - 20;

      const angle = fromLeft
        ? (22 + Math.random() * 20) * (Math.PI / 180)
        : (138 + Math.random() * 20) * (Math.PI / 180);

      const speed = isComet
        ? 4.2 + Math.random() * 1.6
        : 9.5 + Math.random() * 6.5;

      const hues: Meteor["hue"][] = ["cyan", "gold", "white"];
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: isComet ? 175 + Math.random() * 55 : 85 + Math.random() * 65,
        life: 0,
        maxLife: isComet ? 150 : 52 + Math.random() * 22,
        width: isComet ? 2.8 : 1.5,
        hue: isComet ? "cyan" : hues[Math.floor(Math.random() * hues.length)],
        isComet,
      });
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let lastTime = performance.now();
    let meteorTimer = 0.6;
    let cometTimer = 3.5;

    const drawStaticFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle Milky Way / Cosmic Nebula glow
      const neb1 = ctx.createRadialGradient(
        width * 0.22,
        height * 0.2,
        10,
        width * 0.22,
        height * 0.2,
        Math.max(width, height) * 0.55
      );
      neb1.addColorStop(0, "rgba(29, 78, 216, 0.10)");
      neb1.addColorStop(0.5, "rgba(15, 23, 42, 0.04)");
      neb1.addColorStop(1, "rgba(9, 12, 20, 0)");
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, width, height);

      const neb2 = ctx.createRadialGradient(
        width * 0.8,
        height * 0.68,
        10,
        width * 0.8,
        height * 0.68,
        Math.max(width, height) * 0.5
      );
      neb2.addColorStop(0, "rgba(223, 127, 89, 0.06)");
      neb2.addColorStop(0.55, "rgba(56, 189, 248, 0.03)");
      neb2.addColorStop(1, "rgba(9, 12, 20, 0)");
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, width, height);

      // Twinkling stars
      for (const s of stars) {
        const twinkle = prefersReducedMotion
          ? 0.8
          : 0.45 + 0.55 * Math.sin(timeSec * s.twinkleSpeed + s.phase);
        const alpha = Math.min(1, s.baseAlpha * twinkle);
        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.isCross && alpha > 0.48) {
          const arm = s.r * 3.2;
          ctx.strokeStyle = `rgba(${s.color}, ${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }
    };

    if (prefersReducedMotion) {
      drawStaticFrame(0);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!document.hidden) {
        const timeSec = now / 1000;
        drawStaticFrame(timeSec);

        // Spawn regular shooting stars (អាចម៍ផ្កាយធ្លាក់)
        meteorTimer -= dt;
        if (meteorTimer <= 0) {
          spawnMeteor(false);
          meteorTimer = 1.6 + Math.random() * 2.4;
        }

        // Spawn bright celestial comet / ទេពច្យុត
        cometTimer -= dt;
        if (cometTimer <= 0) {
          spawnMeteor(true);
          cometTimer = 7.5 + Math.random() * 5.0;
        }

        // Update & draw meteors + comet
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          const stepScale = dt * 60;
          m.x += m.vx * stepScale;
          m.y += m.vy * stepScale;
          m.life += stepScale;

          const progress = m.life / m.maxLife;
          const fadeIn = Math.min(1, progress * 5);
          const fadeOut = Math.max(0, 1 - Math.max(0, progress - 0.55) / 0.45);
          const alpha = fadeIn * fadeOut;

          const speedMag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / speedMag) * m.len;
          const tailY = m.y - (m.vy / speedMag) * m.len;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          if (m.isComet) {
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            grad.addColorStop(0.18, `rgba(125, 211, 252, ${alpha * 0.92})`);
            grad.addColorStop(0.55, `rgba(223, 127, 89, ${alpha * 0.42})`);
            grad.addColorStop(1, "rgba(56, 189, 248, 0)");

            // Emit subtle stardust sparks along comet tail
            if (Math.random() < 0.7) {
              sparks.push({
                x: m.x + (Math.random() - 0.5) * 4,
                y: m.y + (Math.random() - 0.5) * 4,
                vx: -m.vx * 0.08 + (Math.random() - 0.5) * 0.6,
                vy: -m.vy * 0.08 + (Math.random() - 0.5) * 0.6,
                alpha: 0.75 * alpha,
                r: 0.8 + Math.random() * 1.4,
                color: Math.random() > 0.4 ? "186, 230, 253" : "253, 224, 175",
              });
            }
          } else if (m.hue === "gold") {
            grad.addColorStop(0, `rgba(255, 247, 230, ${alpha})`);
            grad.addColorStop(0.3, `rgba(230, 180, 101, ${alpha * 0.7})`);
            grad.addColorStop(1, "rgba(230, 180, 101, 0)");
          } else if (m.hue === "cyan") {
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            grad.addColorStop(0.3, `rgba(56, 189, 248, ${alpha * 0.75})`);
            grad.addColorStop(1, "rgba(56, 189, 248, 0)");
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            grad.addColorStop(0.4, `rgba(226, 232, 240, ${alpha * 0.55})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = m.width;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          // Glowing head core
          const headGlow = ctx.createRadialGradient(
            m.x,
            m.y,
            0,
            m.x,
            m.y,
            m.isComet ? 11 : 5
          );
          headGlow.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          headGlow.addColorStop(
            0.45,
            m.isComet
              ? `rgba(125, 211, 252, ${alpha * 0.75})`
              : `rgba(226, 240, 255, ${alpha * 0.45})`
          );
          headGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = headGlow;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.isComet ? 11 : 5, 0, Math.PI * 2);
          ctx.fill();

          if (m.life >= m.maxLife) {
            meteors.splice(i, 1);
          }
        }

        // Update & draw comet stardust sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          sp.x += sp.vx * dt * 60;
          sp.y += sp.vy * dt * 60;
          sp.alpha -= dt * 1.15;
          if (sp.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(${sp.color}, ${sp.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
