"use client";

import { FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { profile } from "@/lib/profile";

export default function Contact() {
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const name = String(formData.get("name") ?? "");
        const email = String(formData.get("email") ?? "");
        const message = String(formData.get("message") ?? "");

        const subject = encodeURIComponent(
            `Portfolio Contact from ${name}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        window.location.href =
            `mailto:${profile.email}?subject=${subject}&body=${body}`;
    };

    return (
        <section id="contact" className="mx-auto max-w-screen-xl px-6 py-24">
            <div className="mx-auto mb-16 max-w-3xl text-center">
                <Badge variant="secondary" className="rounded-full px-4 py-1">
                    Contact
                </Badge>

                <h2 className="mt-5 text-4xl font-bold tracking-tight lg:text-5xl">
                    Get In Touch
                </h2>

                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    Have a project, opportunity or just want to say hello?
                    Feel free to get in touch.
                </p>
            </div>

            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold">
                        Let's work together
                    </h3>

                    <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                        I am open to discussing frontend development,
                        web applications, interesting projects and
                        opportunities to learn and grow.
                    </p>

                    <div className="mt-8 space-y-4">
                        <a href={`mailto:${profile.email}`} className="group flex items-center gap-4">
                            <div className="flex size-11 items-center justify-center rounded-lg border bg-card transition-colors group-hover:border-primary/40 group-hover:bg-primary/5">
                                <Mail className="size-5 text-primary" />
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Email
                                </p>

                                <p className="font-medium">
                                    {profile.email}
                                </p>
                            </div>
                        </a>

                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                            <div className="flex size-11 items-center justify-center rounded-lg border bg-card transition-colors group-hover:border-primary/40 group-hover:bg-primary/5">
                                <FaGithub className="size-5"/>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    GitHub
                                </p>

                                <p className="font-medium">
                                    VuDucAnh238
                                </p>
                            </div>
                        </a>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="rounded-2xl border bg-card p-6 shadow-sm lg:p-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">
                                Name
                            </label>

                            <Input id="name" name="name" placeholder="Your name" required/>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">
                                Email
                            </label>

                            <Input id="email" name="email" type="email" placeholder="you@example.com" required/>
                        </div>
                    </div>

                    <div className="mt-6 space-y-2">
                        <label htmlFor="message" className="text-sm font-medium">
                            Message
                        </label>

                        <Textarea id="message" name="message" placeholder="Tell me about your project..." className="min-h-40 resize-none" required/>
                    </div>

                    <Button type="submit" className="mt-6 w-full sm:w-auto">
                        <Send className="size-4" />
                        Send Message
                    </Button>
                </form>
            </div>
        </section>
    );
}