import Link from "next/link";
import { GraduationCap, BookOpen } from "lucide-react";

export function ProgramSelector() {
    return (
        <div className="bg-slate-50 py-24 sm:py-32 dark:bg-slate-900">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2">

                    <Link href="/UG" className="group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl glass-card p-12 text-center transition-all hover:-translate-y-2 hover:shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                        <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 shadow-inner ring-4 ring-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-400 dark:ring-indigo-900/20">
                            <BookOpen className="h-10 w-10" />
                        </div>
                        <h3 className="relative text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            Under Graduate (UG)
                        </h3>
                        <p className="relative mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                            Bachelor's programs including BCA, BBA, BCOM, BSC, and Open Elective under various schemes.
                        </p>
                        <span className="relative mt-8 rounded-full bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-indigo-500">
                            Browse UG Courses
                        </span>
                    </Link>

                    <Link href="/PG" className="group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl glass-card p-12 text-center transition-all hover:-translate-y-2 hover:shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                        <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-pink-100 text-pink-600 shadow-inner ring-4 ring-pink-50 dark:bg-pink-900/30 dark:text-pink-400 dark:ring-pink-900/20">
                            <GraduationCap className="h-10 w-10" />
                        </div>
                        <h3 className="relative text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                            Post Graduate (PG)
                        </h3>
                        <p className="relative mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                            Master's programs including MCA, MCOM and advanced studies.
                        </p>
                        <span className="relative mt-8 rounded-full bg-pink-600 px-8 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-pink-500">
                            Browse PG Courses
                        </span>
                    </Link>

                </div>
            </div>
        </div>
    );
}
