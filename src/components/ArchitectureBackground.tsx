"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";

export function ArchitectureBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const nodes = [
    { id: "frontend-arch", label: "Frontend Architecture", x: 50, y: 50, color: "#8b5cf6" },
    { id: "customer-exp", label: "Customer Experience", x: 50, y: 15, color: "#06b6d4" },
    { id: "design", label: "Design System", x: 78, y: 25, color: "#3b82f6" },
    { id: "backend", label: "Backend Integration", x: 88, y: 50, color: "#ec4899" },
    { id: "monitoring", label: "Monitoring & Analytics", x: 78, y: 75, color: "#f59e0b" },
    { id: "devops", label: "DevOps & CI/CD", x: 50, y: 85, color: "#10b981" },
    { id: "security", label: "Security", x: 22, y: 75, color: "#ef4444" },
    { id: "code-quality", label: "Code Quality", x: 12, y: 50, color: "#a855f7" },
    { id: "stakeholder", label: "Stakeholder Communication", x: 22, y: 25, color: "#14b8a6" },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const connections = [
      { from: "frontend-arch", to: "customer-exp" },
      { from: "frontend-arch", to: "design" },
      { from: "frontend-arch", to: "backend" },
      { from: "frontend-arch", to: "monitoring" },
      { from: "frontend-arch", to: "devops" },
      { from: "frontend-arch", to: "security" },
      { from: "frontend-arch", to: "code-quality" },
      { from: "frontend-arch", to: "stakeholder" },
      { from: "customer-exp", to: "design" },
      { from: "customer-exp", to: "stakeholder" },
      { from: "design", to: "backend" },
      { from: "backend", to: "monitoring" },
      { from: "backend", to: "security" },
      { from: "monitoring", to: "devops" },
      { from: "devops", to: "security" },
      { from: "security", to: "code-quality" },
      { from: "code-quality", to: "stakeholder" },
    ];

    const updateSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    let animationId: number;
    let time = 0;

    const particles: Array<{ fromId: string; toId: string; progress: number; speed: number }> = [];

    connections.forEach((connection, i) => {
      particles.push({
        fromId: connection.from,
        toId: connection.to,
        progress: (i / connections.length) * 100,
        speed: 0.3 + Math.random() * 0.5,
      });
    });

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (width === 0 || height === 0) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      time += 0.01;

      connections.forEach((connection) => {
        const fromNode = nodes.find((n) => n.id === connection.from);
        const toNode = nodes.find((n) => n.id === connection.to);
        if (!fromNode || !toNode) return;

        const x1 = (fromNode.x / 100) * width;
        const y1 = (fromNode.y / 100) * height;
        const x2 = (toNode.x / 100) * width;
        const y2 = (toNode.y / 100) * height;

        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      particles.forEach((particle) => {
        const fromNode = nodes.find((n) => n.id === particle.fromId);
        const toNode = nodes.find((n) => n.id === particle.toId);
        if (!fromNode || !toNode) return;

        const x1 = (fromNode.x / 100) * width;
        const y1 = (fromNode.y / 100) * height;
        const x2 = (toNode.x / 100) * width;
        const y2 = (toNode.y / 100) * height;

        particle.progress += particle.speed;
        if (particle.progress > 100) particle.progress = 0;

        const progress = particle.progress / 100;
        const x = x1 + (x2 - x1) * progress;
        const y = y1 + (y2 - y1) * progress;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 25);
        gradient.addColorStop(0, toNode.color);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = toNode.color;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();

        const trailLength = 20;
        for (let i = 1; i < trailLength; i++) {
          const trailProgress = (particle.progress - i * 3) / 100;
          if (trailProgress < 0) continue;

          const tx = x1 + (x2 - x1) * trailProgress;
          const ty = y1 + (y2 - y1) * trailProgress;
          const opacity = 1 - i / trailLength;

          ctx.fillStyle = `${toNode.color}${Math.floor(opacity * 255).toString(16).padStart(2, "0")}`;
          ctx.beginPath();
          ctx.arc(tx, ty, 3 * opacity, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      nodes.forEach((node) => {
        const x = (node.x / 100) * width;
        const y = (node.y / 100) * height;
        const pulseSize = 5 + Math.sin(time * 2 + node.x) * 3;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 40);
        gradient.addColorStop(0, `${node.color}aa`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 40, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `${node.color}80`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, pulseSize + 12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#000";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.stroke();
      });

      animationId = requestAnimationFrame(animate);
    };

    setTimeout(() => animate(), 100);

    return () => {
      window.removeEventListener("resize", updateSize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.8 }}
      />
      <div className="absolute inset-0 pointer-events-none">
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: node.x / 100 }}
            className="absolute text-xs font-mono tracking-wider"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
              color: node.color,
              textShadow: `0 0 10px ${node.color}`,
            }}
          >
            <div className="relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                {node.label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
}
