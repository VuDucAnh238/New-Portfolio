import { Button, buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/nav-links";
import Link from "next/link";
import { Download, Menu } from "lucide-react";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import ThemeToggle from "./theme-toggle";
import { FaGithub } from "react-icons/fa";
export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    Vu Duc Anh
                </Link>

                <nav className="hidden items-center gap-2 md:flex">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
                            {link.title}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 md:flex">
                    <ThemeToggle />
                    <Link href={profile.github} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>
                        <FaGithub className="size-5" />
                        Github
                    </Link>

                    <Link href={profile.resume} download className={cn(buttonVariants(), "w-40")}>
                        <Download className="size-4" />
                        Download CV
                    </Link>
                </div>

                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger>
                            <Menu className="size-5" />
                        </SheetTrigger>

                        <SheetContent side="right">
                            <SheetHeader>
                                <SheetTitle>Duc Anh</SheetTitle>
                            </SheetHeader>

                            <div className="mt-8 flex flex-col space-y-2 px-4">
                                {navLinks.map((link) => (
                                    <SheetClose key={link.href} render={<Link href={link.href} className="rounded-md px-3 py-2 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground"/>}>
                                        {link.title}
                                    </SheetClose>
                                ))}

                                <div className="mt-6 flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">
                                        Theme
                                    </span>

                                    <ThemeToggle />
                                </div>

                                <div className="mt-4 flex flex-col gap-3">
                                    <a href={profile.resume} download className={buttonVariants()}>
                                        Download CV
                                    </a>

                                    <Link href={profile.github} target="_blank" rel="noopener noreferrer" className={buttonVariants({variant: "outline",})}>
                                        GitHub
                                    </Link>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}