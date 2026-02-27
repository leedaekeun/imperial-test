import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[15%] left-[15%] w-72 h-72 bg-yellow-500/10 rounded-full blur-[90px]" />
                <div className="absolute bottom-[15%] right-[10%] w-56 h-56 bg-amber-700/10 rounded-full blur-[70px]" />
            </div>

            <div className="z-10 flex flex-col items-center">
                {/* Crown animation */}
                <div className="relative mb-10 flex items-center justify-center">
                    {/* Outer pulse ring */}
                    <motion.div
                        className="absolute w-36 h-36 rounded-full border border-yellow-500/15"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    {/* Middle dashed ring */}
                    <motion.div
                        className="absolute w-24 h-24 rounded-full border border-yellow-500/30"
                        style={{ borderStyle: 'dashed' }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    />
                    {/* Inner glow circle */}
                    <div className="w-18 h-18 w-[72px] h-[72px] rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-600/10 border border-yellow-500/40 flex items-center justify-center glow-gold">
                        <motion.div
                            animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.08, 1, 1.08, 1] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <Crown className="w-9 h-9 text-yellow-400" />
                        </motion.div>
                    </div>
                </div>

                {/* Text */}
                <motion.h2
                    className="text-xl font-serif text-white mb-4 text-center leading-relaxed"
                    animate={{ opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    황실 기록 보관소에서<br />당신의 운명을 찾는 중
                </motion.h2>

                {/* Animated dots */}
                <div className="flex gap-2 mb-4">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-1.5 h-1.5 bg-yellow-500/60 rounded-full"
                            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
                            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.22 }}
                        />
                    ))}
                </div>

                <p className="text-yellow-600/60 text-xs italic tracking-widest">
                    잠시만 기다려 주십시오.
                </p>
            </div>
        </div>
    );
}
