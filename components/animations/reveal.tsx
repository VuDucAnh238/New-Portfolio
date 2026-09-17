"use client";

import { motion } from "motion/react";

interface RevealProps {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
}

export default function Reveal({
    children,
    delay = 0,
    duration = 0.6,
    className,
}: RevealProps) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 40,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.15,
            }}
            transition={{
                duration,
                delay,
                ease: "easeOut",
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}