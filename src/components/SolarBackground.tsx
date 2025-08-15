"use client";

import React, { useEffect, useRef } from "react";

const ELEGANT_PINKS = [
  [250, 210, 225], // pastel rose
  [245, 190, 210], // soft blush
  [235, 160, 195], // elegant lavender pink
  [255, 200, 220], // baby pink
  [255, 170, 210], // soft pink
];

const SolarBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId: number;

    const particles: Array<{
      x: number;
      y: number;
      dx: number;
      dy: number;
      size: number;
      baseSize: number;
      opacity: number;
      baseOpacity: number;
      color: number[];
      twinkleSpeed: number;
    }> = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      createParticles();
    };

    const createParticles = () => {
      particles.length = 0;
      for (let i = 0; i < 150; i++) {
        const color =
          ELEGANT_PINKS[Math.floor(Math.random() * ELEGANT_PINKS.length)];
        const size = Math.random() * 1.8 + 1.1;
        const baseOpacity = Math.random() * 0.4 + 0.2;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          dx: (Math.random() - 0.5) * 0.3, // smoother motion
          dy: (Math.random() - 0.5) * 0.3,
          size,
          baseSize: size,
          opacity: baseOpacity,
          baseOpacity,
          color,
          twinkleSpeed: Math.random() * 0.015 + 0.002,
        });
      }
    };

    const drawGradient = () => {
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        width * 0.1,
        width / 2,
        height / 2,
        width * 0.9
      );
      gradient.addColorStop(0, "#1a001e"); // rich deep purple
      gradient.addColorStop(1, "#05000f"); // elegant dark backdrop
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    const animate = () => {
      drawGradient();

      particles.forEach((particle, i) => {
        particle.x += particle.dx;
        particle.y += particle.dy;

        if (particle.x < 0 || particle.x > width) particle.dx *= -1;
        if (particle.y < 0 || particle.y > height) particle.dy *= -1;

        particle.opacity =
          particle.baseOpacity +
          Math.sin(Date.now() * particle.twinkleSpeed + i) * 0.15;

        // Outer glow
        ctx.save();
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particle.color[0]},${particle.color[1]},${
          particle.color[2]
        },${particle.opacity * 0.15})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = `rgba(${particle.color[0]},${particle.color[1]},${particle.color[2]},0.5)`;
        ctx.fill();
        ctx.restore();

        // Core dot
        ctx.save();
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particle.color[0]},${particle.color[1]},${particle.color[2]},${particle.opacity})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `rgba(${particle.color[0]},${particle.color[1]},${particle.color[2]},0.7)`;
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

export default SolarBackground;
