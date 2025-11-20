"use client";

import React, { useEffect, useRef } from "react";
import { Fluid } from "./fluid";

export default function BackgroundFluid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Initialize Fluid Simulation
    const fluid = new Fluid(canvas, {
      TRANSPARENT: true,

      // 🔥 Premium resolution for crisp fluid waves
      SIM_RESOLUTION: 192,
      DYE_RESOLUTION: 1024,
      CAPTURE_RESOLUTION: 1024,

      // 🌊 Smooth, long-lasting waves
      DENSITY_DISSIPATION: 0.97,
      VELOCITY_DISSIPATION: 0.985,

      // 💫 Energetic but controlled hackathon motion
      PRESSURE: 0.22,
      PRESSURE_ITERATIONS: 14,
      CURL: 22,

      // 🎯 Small ripples, premium feel
      SPLAT_RADIUS: 0.08,
      SPLAT_FORCE: 820,

      // Modern glossy look (disable diffuse shading)
      SHADING: true,

      // 🎨 Premium gradient (Blue → Purple)
      PRIMARY_COLOR: { r: 72, g: 94, b: 247 },    // Royal Tech Blue
      SECONDARY_COLOR: { r: 147, g: 51, b: 234 }, // Premium Purple
      COLOR_BLEND: 0.20,

      // Smooth glowing color transition
      COLOR_UPDATE_SPEED: 0.08,

      // Dark elegant background
      BACK_COLOR: { r: 5, g: 8, b: 20 },
    });

    // 🎛 Auto-generated soft splashes every few seconds
    const autoSplatInterval = setInterval(() => {
      const x = 0.15 + Math.random() * 0.7;
      const y = 0.15 + Math.random() * 0.7;

      // Gentle but dynamic movement
      const dx = (Math.random() - 0.5) * 0.25;
      const dy = (Math.random() - 0.5) * 0.25;

      fluid.splat(x, y, dx, dy);
    }, 900); // slower = more premium

    fluid.activate();

    // Cleanup
   return () => {
  clearInterval(autoSplatInterval);

  // Stop all animation frames immediately
  if (fluid?.animationId) {
    cancelAnimationFrame(fluid.animationId);
  }

  // Destroy fluid instance
  fluid.destroy();

  // Instantly clear canvas
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  // Extra: force WebGL context loss for instant wipe
  const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
  if (gl && gl.getExtension("WEBGL_lose_context")) {
    gl.getExtension("WEBGL_lose_context").loseContext();
  }
};

  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none opacity-80"
      style={{
        zIndex: 0,
        filter: "brightness(1.15) saturate(1.1)", // subtle premium pop
      }}
    />
  );
}
