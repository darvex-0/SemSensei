import { Search } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <div className="relative overflow-hidden py-24 sm:py-32">
            {/* Background Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob dark:opacity-30"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000 dark:opacity-30"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000 dark:opacity-30"></div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mb-8 flex justify-center">
                        <div className="relative h-48 w-48 animate-float">
                            <Image
                                src="/sensei-yamamoto.png"
                                alt="Ninja Sensei"
                                fill
                                className="object-contain drop-shadow-2xl"
                                priority
                            />
                        </div>
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-7xl">
                        <span className="text-gradient">SemSensei</span>
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
                        Master your studies with <span className="font-semibold text-indigo-600 dark:text-indigo-400">Open Access</span> notes, question banks, and previous year papers. Your academic mentor is here.
                    </p>

                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <div className="relative w-full max-w-lg group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-x blur"></div>
                            <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-full p-1">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                    <Search className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full border-0 bg-transparent py-4 pl-12 text-slate-900 placeholder:text-slate-400 focus:ring-0 dark:text-white sm:text-sm sm:leading-6 focus:outline-none"
                                    placeholder="Ask Sensei for subjects, courses, or topics..."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
