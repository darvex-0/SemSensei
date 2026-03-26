"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

export function Breadcrumbs() {
    const pathname = usePathname();
    const segments = pathname.split("/").filter((segment) => segment !== "");

    if (segments.length === 0) return null;

    return (
        <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6 overflow-x-auto whitespace-nowrap pb-2">
            <Link
                href="/"
                className="flex items-center hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
                <Home className="h-4 w-4" />
            </Link>

            {segments.map((segment, index) => {
                const href = `/${segments.slice(0, index + 1).join("/")}`;
                const isLast = index === segments.length - 1;

                // Format segment for display (remove hyphens, capitalize)
                const label = segment
                    .replace(/sem-(\d+)/, "Semester $1")
                    .split("-")
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ");

                return (
                    <Fragment key={href}>
                        <ChevronRight className="mx-2 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                        <Link
                            href={isLast ? "#" : href}
                            className={cn(
                                "hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors",
                                isLast && "font-medium text-slate-900 dark:text-slate-100 pointer-events-none"
                            )}
                        >
                            {label}
                        </Link>
                    </Fragment>
                );
            })}
        </nav>
    );
}
