"use client";

import { useEffect, useRef } from "react";

type Particle = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
};

export default function CanvasBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        let animationFrame: number;

        const mouse = {
            x: -1000,
            y: -1000,
            active: false,
        };

        const particles: Particle[] = [];

        const colors = [
            "rgba(6, 182, 212, ",  
            "rgba(59, 130, 246, ",  
            "rgba(139, 92, 246, ",  
        ];

        const resizeCanvas = () => {
            const parent = canvas.parentElement;

            if (!parent) return;

            const rect = parent.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;

            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;

            canvas.style.width = `${rect.width}px`;
            canvas.style.height = `${rect.height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const createParticles = () => {
            particles.length = 0;

            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            const count = Math.min( 150, Math.floor((width * height) / 7000));

            for (let i = 0; i < count; i++) {
                const randomColorBase = colors[Math.floor(Math.random() * colors.length)];
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    size: Math.random() * 2.2 + 1.2,
                    color: randomColorBase,
                });
            }
        };

        const handleMouseMove = (event: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
            mouse.active = true;
        };

        const handleMouseLeave = () => {
            mouse.active = false;
            mouse.x = -1000;
            mouse.y = -1000;
        };

        const draw = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;

            ctx.clearRect(0, 0, width, height);

            for (const particle of particles) {
                
                if (mouse.active) {
                    const dx = particle.x - mouse.x;
                    const dy = particle.y - mouse.y;

                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const interactionRadius = 200;

                    if (distance > 0 && distance < interactionRadius) {
                        const force = (interactionRadius - distance) / interactionRadius;
                        particle.vx += (dx / distance) * force * 0.09;
                        particle.vy += (dy / distance) * force * 0.09;
                    }
                }

                const maxSpeed = 1.8;

                particle.vx = Math.max( -maxSpeed, Math.min(maxSpeed, particle.vx));
                particle.vy = Math.max( -maxSpeed, Math.min(maxSpeed, particle.vy));

                particle.x += particle.vx;
                particle.y += particle.vy;

                if (particle.x <= 0 || particle.x >= width) {
                    particle.vx *= -1;
                }

                if (particle.y <= 0 || particle.y >= height) {
                    particle.vy *= -1;
                }

                ctx.beginPath();

                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

                ctx.fillStyle = `${particle.color}0.88)`;

                ctx.fill();
            }

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const a = particles[i];
                    const b = particles[j];

                    const dx = a.x - b.x;
                    const dy = a.y - b.y;

                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 140) {
                        const opacity =(1 - distance / 140) * 0.65;

                        ctx.beginPath();

                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);

                        ctx.strokeStyle = `${a.color}${opacity})`;

                        ctx.lineWidth = 1.5;

                        ctx.stroke();
                    }
                }
            }

            animationFrame = requestAnimationFrame(draw);
        };

        resizeCanvas();
        createParticles();
        draw();

        const handleResize = () => {
            resizeCanvas();
            createParticles();
        };

        window.addEventListener(
            "resize",
            handleResize
        );

        window.addEventListener(
            "mousemove",
            handleMouseMove
        );

        window.addEventListener(
            "mouseleave",
            handleMouseLeave
        );

        return () => {
            cancelAnimationFrame(animationFrame);

            window.removeEventListener(
                "resize",
                handleResize
            );

            window.removeEventListener(
                "mousemove",
                handleMouseMove
            );

            window.removeEventListener(
                "mouseleave",
                handleMouseLeave
            );
        };
    }, []);

    return (
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-0 h-full w-full"/>
    );
}
