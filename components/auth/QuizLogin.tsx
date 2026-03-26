"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import canvasConfetti from "canvas-confetti";
import Image from "next/image";

interface QuizLoginProps {
    onSuccess?: () => void;
}

export default function QuizLogin({ onSuccess }: QuizLoginProps) {
    const [selectedCharacter, setSelectedCharacter] = useState("");
    const [isShaking, setIsShaking] = useState(false);
    const [showWrong, setShowWrong] = useState(false);
    const [feedback, setFeedback] = useState("");
    const [audioAllowed, setAudioAllowed] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // 3D Tilt Logic
    const startTilt = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate rotation (max 15 degrees)
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    };

    const resetTilt = (e: React.MouseEvent<HTMLDivElement>) => {
        e.currentTarget.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    useEffect(() => {
        // Initialize audio
        audioRef.current = new Audio("/quiz/treachery.mp3");
        audioRef.current.loop = true;
        audioRef.current.volume = 0.4;

        // Attempt play
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                setAudioAllowed(true);
            }).catch(error => {
                console.log("Audio autoplay prevented:", error);
                setAudioAllowed(false);
            });
        }

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    const stopAudio = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            setAudioAllowed(false);
        }
    };

    const enableAudio = () => {
        if (audioRef.current) {
            audioRef.current.play().then(() => setAudioAllowed(true));
        }
    };

    const CHARACTERS = [
        { id: "vasto", name: "Vasto Lorde Ichigo", img: "/quiz/vasto.png" },
        { id: "aizen", name: "Sosuke Aizen", img: "/quiz/aizen.png" },
        { id: "urahara", name: "Kisuke Urahara", img: "/quiz/urahara.png" },
        { id: "kenpachi", name: "Kenpachi Zaraki", img: "/quiz/kenpachi.png" },
    ];

    const handleSelection = (charId: string) => {
        setSelectedCharacter(charId);
        setFeedback("");
    };

    const handleSubmit = () => {
        if (!selectedCharacter) return;

        // Aizen is the main villain in the first major arc (Arrancar/Fake Karakura Town)
        const isCorrect = selectedCharacter === "aizen";

        if (isCorrect) {
            stopAudio();
            canvasConfetti({
                particleCount: 150,
                spread: 100,
                colors: ['#8B5CF6', '#4C1D95', '#C4B5FD'], // Purple/Void colors
                origin: { y: 0.6 }
            });
            setFeedback("Correct! The master manipulator.");
            setTimeout(() => {
                if (onSuccess) onSuccess();
            }, 1000);
        } else {
            setIsShaking(true);
            setShowWrong(true);
            // Wait for the "shame" duration (2.5s) before proceeding
            setTimeout(() => {
                if (onSuccess) onSuccess();
            }, 2500);
        }
    };

    return (
        <div className="w-full max-w-2xl px-4">
            <AnimatePresence mode="wait">
                <motion.div
                    key="quiz"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1, x: isShaking ? [0, -10, 10, -10, 10, 0] : 0 }}
                    exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                    className="w-full bg-slate-900/90 backdrop-blur-xl border border-indigo-500/20 p-8 rounded-3xl shadow-2xl relative overflow-hidden"
                >

                    {/* Wrong Answer Overlay */}
                    <AnimatePresence>
                        {showWrong && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-950/95"
                            >
                                <div className="relative w-48 h-64 mb-4">
                                    <Image
                                        src="/quiz/yamamoto_wrong.png"
                                        alt="Yamamoto Disappointed"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-red-500 mb-2 text-center">"Yeah, you're a total newbie. Clearly."</h3>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Audio Toggle - Always Visible */}
                    <button
                        onClick={audioAllowed ? stopAudio : enableAudio}
                        className="absolute top-4 right-4 z-50 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white/70 hover:text-white transition-all border border-indigo-500/30 hover:border-indigo-500/60"
                        title={audioAllowed ? "Mute BGM" : "Play BGM"}
                    >
                        {audioAllowed ? "🔊" : "🔇"}
                    </button>
                    {/* Decorative background element */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -ml-16 -mb-16"></div>

                    <div className="relative mb-8 text-center">
                        <div className="mb-4 flex justify-center">
                            <Image
                                src="/quiz-master.png"
                                alt="Sensei"
                                width={120}
                                height={120}
                                className="rounded-full border-4 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.4)] animate-bounce-slow"
                            />
                        </div>
                        <h2 className="text-xl font-medium text-gray-400 mb-4">
                            Sensei's Soul Society Check
                        </h2>
                        <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 drop-shadow-sm animate-pulse">
                            Who is the Antagonist?
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        {CHARACTERS.map((char) => (
                            <motion.div
                                key={char.id}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSelection(char.id)}
                                onMouseMove={startTilt}
                                onMouseLeave={resetTilt}
                                style={{ transformStyle: "preserve-3d" }}
                                className={`
                                    cursor-pointer relative overflow-hidden rounded-xl border-2 transition-transform duration-200 ease-out
                                    ${selectedCharacter === char.id
                                        ? "border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)] z-10"
                                        : "border-transparent hover:border-indigo-500/50 opacity-80 hover:opacity-100 hover:shadow-xl hover:shadow-indigo-500/10"
                                    }
                                `}
                            >
                                <div className="aspect-square relative" style={{ transform: "translateZ(20px)" }}>
                                    <Image
                                        src={char.img}
                                        alt={char.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {/* Overlay gradient for text readability */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                    <p className="absolute bottom-2 left-0 right-0 text-center text-white text-sm font-semibold px-1" style={{ transform: "translateZ(30px)" }}>
                                        {char.name}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {feedback && !showWrong && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-center mb-4 ${feedback.includes("Correct") ? "text-green-400" : "text-yellow-400"}`}
                        >
                            {feedback}
                        </motion.p>
                    )}

                    <button
                        onClick={handleSubmit}
                        disabled={!selectedCharacter}
                        className={`
                            w-full font-bold py-4 rounded-xl shadow-lg transition-all transform
                            ${selectedCharacter
                                ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white hover:scale-[1.02] active:scale-[0.98] shadow-indigo-500/20"
                                : "bg-slate-800 text-gray-500 cursor-not-allowed"
                            }
                        `}
                    >
                        Reveal Truth
                    </button>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
