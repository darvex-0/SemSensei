"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import QuizLogin from "@/components/auth/QuizLogin";
import { Sparkles, ArrowRight } from "lucide-react";
import SoulParticles from "@/components/ui/SoulParticles";

export default function LoginPage() {
    const { user, signInWithGoogle, loading } = useAuth();
    const router = useRouter();
    const [quizPassed, setQuizPassed] = useState(false);

    useEffect(() => {
        if (user) {
            router.push("/upload");
        }
    }, [user, router]);

    if (loading) return null;

    return (
        <div className="min-h-screen bg-slate-900 overflow-hidden relative">

            {/* STAGE 1: FULL SCREEN QUIZ */}
            {!quizPassed && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/95">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    {/* Add Particles here too for the quiz stage */}
                    <SoulParticles />
                    <QuizLogin onSuccess={() => setQuizPassed(true)} />
                </div>
            )}

            {/* STAGE 2: SPLIT SCREEN CONTENT (Hidden initially or revealed) */}
            {quizPassed && (
                <div className="flex h-full w-full animate-in fade-in duration-1000 relative bg-slate-900">
                    {/* Unified Background Effects for entire screen */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
                    <SoulParticles />
                    <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl filter animate-blob"></div>
                    <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl filter animate-blob animation-delay-2000"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-cyan-600/10 blur-3xl filter animate-blob animation-delay-4000"></div>

                    {/* Left: The Dojo / Mascot Showcase */}
                    <div className="relative hidden w-1/2 flex-col justify-center overflow-hidden p-12 lg:flex z-10">
                        <div className="relative mx-auto max-w-lg text-center animate-in slide-in-from-left duration-1000 delay-300 fill-mode-both">
                            <div className="relative mx-auto mb-8 h-80 w-80 animate-float">
                                <Image
                                    src="/sensei-yamamoto.png"
                                    alt="Yamamoto Sensei"
                                    fill
                                    className="object-contain drop-shadow-[0_20px_50px_rgba(255,255,255,0.2)]"
                                    priority
                                />
                            </div>
                            <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
                                "Knowledge is the <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Ultimate Weapon</span>."
                            </h2>
                            <p className="text-lg text-slate-300">
                                Join the dojo. Master your subjects. <br /> Become the Sensei of your own destiny.
                            </p>
                        </div>
                    </div>

                    {/* Right: Login Button */}
                    <div className="flex w-full flex-col justify-center p-8 lg:w-1/2 relative pt-24 lg:pt-0 z-10">
                        <div className="mx-auto w-full max-w-md animate-in slide-in-from-right duration-1000 delay-500 fill-mode-both">
                            <div className="bg-slate-900/80 backdrop-blur-xl border border-indigo-500/20 p-8 rounded-3xl shadow-2xl text-center">
                                <h2 className="text-3xl font-bold text-white mb-4">
                                    Welcome, Ninja.
                                </h2>
                                <p className="text-gray-400 mb-8">
                                    Your knowledge has been verified.
                                </p>
                                <button
                                    onClick={signInWithGoogle}
                                    className="w-full flex items-center justify-center gap-3 bg-white text-gray-900 font-bold py-4 px-6 rounded-xl hover:bg-gray-100 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                                >
                                    <Image
                                        src="https://www.google.com/favicon.ico"
                                        alt="Google"
                                        width={20}
                                        height={20}
                                    />
                                    <span>Enter the Dojo (Sign in)</span>
                                    <ArrowRight className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
