import Link from "next/link";
import {
    ArrowRight,
    Mail,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { navLinks } from "@/lib/nav-links";
import { profile } from "@/lib/profile";

export default function Footer() {
    return (
        <footer className="border-t bg-background text-foreground">
            <div className="mx-auto max-w-screen-xl px-6 py-14">
                <div className="grid gap-12 md:grid-cols-3">

                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Duc Anh's Portfolio
                        </h2>

                        <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
                            Thank you for visiting my personal portfolio
                            website. Connect with me and explore my work,
                            skills and projects.
                        </p>

                        <p className="mt-8 text-base text-muted-foreground">
                            Keep Learning. Keep Building.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Quick Links
                        </h2>

                        <nav className="mt-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link key={link.href} href={link.href} className="group flex items-center gap-2 text-base text-muted-foreground transition-colors hover:text-foreground">
                                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />

                                    <span>
                                        {link.title}
                                    </span>
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Contact Info
                        </h2>

                        <div className="mt-6 space-y-5">

                            <a href={`mailto:${profile.email}`} className="group flex items-center gap-4 text-muted-foreground transition-colors hover:text-foreground">
                                <div className="flex size-6 shrink-0 items-center justify-center">
                                    <Mail className="size-5" />
                                </div>

                                <span>
                                    {profile.email}
                                </span>
                            </a>

                            <Link href={profile.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-muted-foreground transition-colors hover:text-foreground">
                                <div className="flex size-6 shrink-0 items-center justify-center">
                                    <FaGithub className="size-5" />
                                </div>

                                <span>
                                    GitHub
                                </span>
                            </Link>
                        </div>

                        
                    </div>
                </div>

                <div className="mt-12 border-t border-border pt-6">
                    <div className="flex flex-col items-center justify-center gap-4 text-center text-sm text-muted-foreground md:flex-row">
                        <p>
                            © 2026 {profile.name}. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}