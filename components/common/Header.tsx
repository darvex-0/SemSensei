"use client";

import Link from "next/link";
import { Upload, LogOut } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import Image from "next/image";

import { usePathname } from "next/navigation";

export function Header() {
    const { user, logout } = useAuth();
    const pathname = usePathname();

    // Hide header on login page for immersive experience
    if (pathname === "/login") return null;

    return (
        <header className="sticky top-0 z-[999] w-full bg-white/95 backdrop-blur-md shadow-sm dark:bg-slate-950/95 border-b border-slate-200/20 dark:border-slate-800/50 transition-all duration-300">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
                    <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-indigo-100 dark:bg-indigo-900">
                        <Image
                            src="/sensei-yamamoto.png"
                            alt="SemSensei Logo"
                            fill
                            sizes="40px"
                            className="object-cover"
                        />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        SemSensei
                    </span>
                </Link>

                <div className="flex items-center gap-4">
                    <Link
                        href="/upload"
                        className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                    >
                        <Upload className="h-4 w-4" />
                        <span className="hidden sm:inline">Upload Material</span>
                    </Link>

                    {user && (
                        <button
                            onClick={logout}
                            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
                        >
                            <LogOut className="h-4 w-4" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
}
