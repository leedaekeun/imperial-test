import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

const SPARKLES = [
    { id: 1, x: '10%', y: '15%', size: 3, delay: 0 },
    { id: 2, x: '88%', y: '10%', size: 2, delay: 0.7 },
    { id: 3, x: '6%',  y: '72%', size: 2.5, delay: 1.3 },
    { id: 4, x: '92%', y: '65%', size: 2, delay: 0.4 },
    { id: 5, x: '50%', y: '5%',  size: 3, delay: 1.0 },
    { id: 6, x: '75%', y: '88%', size: 2, delay: 1.6 },
    { id: 7, x: '22%', y: '90%', size: 2, delay: 0.5 },
    { id: 8, x: '82%', y: '40%', size: 2.5, delay: 1.9 },
];

export default function Intro({ onStart }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden">
            {/* Background orbs */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-15%] right-[-10%] w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-15%] w-80 h-80 bg-amber-700/10 rounded-full blur-[80px]" />
                <div className="absolute top-[45%] left-[20%] w-56 h-56 bg-yellow-600/8 rounded-full blur-[70px]" />
            </div>

            {/* Sparkle particles */}
            {SPARKLES.map((s) => (
                <motion.div
                    key={s.id}
                    className="absolute rounded-full bg-yellow-300 z-0 pointer-events-none"
                    style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
                    animate={{ opacity: [0, 0.9, 0], scale: [0.5, 2, 0.5], y: [0, -18, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
                />
            ))}

            <motion.div
                className="relative z-10 w-full max-w-sm flex flex-col items-center text-center"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
            >
                {/* Supertitle */}
                <motion.p
                    className="font-display text-yellow-500/60 text-[10px] tracking-[0.5em] uppercase mb-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Imperial Invitation
                </motion.p>

                {/* Top divider */}
                <motion.div
                    className="flex items-center gap-2 w-44 mb-6"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.55, duration: 0.5 }}
                >
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-500/40" />
                    <span className="text-yellow-500/60 text-sm leading-none">✦</span>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-500/40" />
                </motion.div>

                {/* Main card */}
                <div className="w-full card-glass rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                    {/* Card top shimmer */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />

                    {/* Crown */}
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3, type: 'spring', stiffness: 160, damping: 18 }}
                        className="mb-5 mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-600/10 border border-yellow-500/30 flex items-center justify-center glow-gold"
                    >
                        <Crown className="w-9 h-9 text-yellow-400" />
                    </motion.div>

                    <motion.h2
                        className="text-yellow-400/90 font-serif italic text-sm mb-2 tracking-widest"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.65 }}
                    >
                        21세기 황실 사교계
                    </motion.h2>

                    <motion.h1
                        className="text-3xl font-bold mb-5 leading-tight text-white"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75 }}
                    >
                        당신의 숨겨진<br />
                        <span className="text-gradient-gold">계급</span>을 확인하세요
                    </motion.h1>

                    {/* Inner divider */}
                    <div className="flex items-center gap-2 w-full mb-5">
                        <div className="flex-1 h-px bg-white/10" />
                        <span className="text-white/20 text-xs leading-none">✦</span>
                        <div className="flex-1 h-px bg-white/10" />
                    </div>

                    <motion.p
                        className="text-slate-400 text-sm mb-8 leading-loose font-light"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.85 }}
                    >
                        황실 연회에 당신을 초대합니다.<br />
                        12개의 질문에 답하고 당신에게 어울리는<br />
                        현대판 계급과 운명의 상대를 찾아보세요.
                    </motion.p>

                    <motion.button
                        onClick={onStart}
                        whileHover={{ scale: 1.03, boxShadow: '0 0 36px rgba(234,179,8,0.5)' }}
                        whileTap={{ scale: 0.97 }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.95 }}
                        className="w-full py-4 bg-gradient-to-r from-amber-600 to-yellow-400 text-slate-900 font-bold rounded-xl glow-gold transition-all duration-300 text-base tracking-wide"
                    >
                        ✦ 초대장 수락하기 ✦
                    </motion.button>
                </div>

                {/* Bottom label */}
                <motion.p
                    className="mt-4 font-display text-yellow-500/30 text-[10px] tracking-[0.4em] uppercase"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}
                >
                    12 Questions · MBTI Type
                </motion.p>
            </motion.div>
        </div>
    );
}
