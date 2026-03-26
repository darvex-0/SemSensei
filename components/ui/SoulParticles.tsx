"use client";

import { useEffect, useRef } from "react";

export default function SoulParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        class Particle {
            x: number;
            y: number;
            size: number;
            speedY: number;
            speedX: number;
            opacity: number;
            color: string;

            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = canvas!.height + Math.random() * 100;
                this.size = Math.random() * 4 + 1; // Varying sizes for depth perception
                this.speedY = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.5 + 0.1;

                // Bluish/Purplish colors for "Soul" theme
                const colors = [
                    "rgba(99, 102, 241,", // Indigo
                    "rgba(139, 92, 246,", // Purple
                    "rgba(6, 182, 212,"   // Cyan
                ];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }

            update() {
                this.y -= this.speedY; // Move up
                this.x += this.speedX; // Slight drift

                // Fade out as they go up
                if (this.y < canvas!.height * 0.2) {
                    this.opacity -= 0.005;
                }

                // Reset if off screen or invisible
                if (this.y < -10 || this.opacity <= 0) {
                    this.reset();
                }
            }

            draw() {
                if (!ctx) return;
                ctx.beginPath();
                ctx.fillStyle = `${this.color} ${this.opacity})`;
                // Draw squares for a more "digital/spirit particle" look (Reishi)
                ctx.rect(this.x, this.y, this.size, this.size);
                ctx.fill();
            }

            reset() {
                this.x = Math.random() * canvas!.width;
                this.y = canvas!.height + 10;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.speedY = Math.random() * 2 + 0.5;
            }
        }

        const init = () => {
            particles = [];
            const particleCount = Math.floor(window.innerWidth / 10); // Density based on screen width
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
                // Pre-warm the system so particles are all over screen initially
                particles[i].y = Math.random() * canvas.height;
            }
        };

        const animate = () => {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        init();
        animate();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-0"
            style={{ mixBlendMode: "screen" }}
        />
    );
}
