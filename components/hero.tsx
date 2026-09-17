"use client";
import Link from "next/link";
import { Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { profile } from "@/lib/profile";
import { stats } from "@/lib/stats";
import { cn } from "@/lib/utils";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "motion/react";
import FadeIn from "@/components/animations/fade-in";
import { FaGithub } from "react-icons/fa";
export default function Hero() {
    return (
        <section id="hero" className="relative overflow-hidden mx-auto flex min-h-[calc(100vh-4rem)] max-w-screen-xl items-center px-6 py-20">
            <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute right-20 bottom-20 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
            <div className="relative z-10 grid w-full items-center gap-12 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">

                <FadeIn>
                    <div className="flex flex-col justify-center">
                        <Badge variant="secondary" className="rounded-full px-4 py-1">
                            <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
                            Available for work
                        </Badge>

                        <h1 className="mt-6 text-5xl font-bold tracking-tight lg:text-7xl">
                            Hi, I'm{" "}
                            <span className="text-primary">
                                {profile.name}
                            </span>
                        </h1>

                        <motion.h2 initial={{
                                opacity: 0,
                                x: -20,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                            }} className="mt-6 text-3xl font-light tracking-tight text-muted-foreground lg:text-3xl">
                            I am into{" "}
                            <span className="text-primary text-sky-600">
                                <Typewriter
                                    words={[
                                        "Frontend Development",
                                        "UI/UX Design",
                                    ]}
                                    loop
                                    cursor
                                    cursorStyle="|"
                                    typeSpeed={70}
                                    deleteSpeed={40}
                                    delaySpeed={1800}
                                />
                            </span>
                        </motion.h2>

                        <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
                            {profile.description}
                        </p>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link href={profile.resume} download className={cn(buttonVariants(), "w-40")}>
                                <Download className="size-4" />
                                Download CV
                            </Link>

                            <Link href={profile.github} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>
                                <FaGithub className="size-5" />
                                GitHub
                            </Link>
                        </div>
                        <div className="mt-12 flex flex-wrap gap-10 border-t pt-8">
                            {stats.map((item) => (
                                <div key={item.label}>
                                    <p className="text-3xl font-bold">
                                        {item.value}
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <motion.div animate={{
                            y: [0, -10, 0],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                        }}>
                        <div className="flex justify-center">
                            <div className="relative">
                                <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl scale-110" />
                                <div className="relative h-80 w-80 overflow-hidden rounded-full border-4 border-primary/20 shadow-2xl ring-4 ring-background">
                                    <Image src="/images/avatar.png" alt={profile.name} fill priority className="object-cover transition-transform duration-500 hover:scale-105" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </FadeIn>
            </div>
        </section>
    );
}
