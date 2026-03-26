"use client";

import { usePathname } from "next/navigation";

export function Footer() {
    const pathname = usePathname();

    if (pathname === "/login") return null;

    return (
        <footer className="w-full border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                    <p className="text-center text-sm text-slate-500 dark:text-slate-400 md:text-left">
                        &copy; {new Date().getFullYear()} StudyHub. Open Access Student Community.
                    </p>
                    <div className="flex gap-4">
                        {/* Add social links or policy links here later */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
