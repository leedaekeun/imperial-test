import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 relative">
            {/* Background decoration */}
            <div className="absolute top-[20%] left-[20%] w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl" />

            <div className="z-10 flex flex-col items-center">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="mb-8"
                >
                    <Loader2 className="w-16 h-16 text-yellow-500" />
                </motion.div>

                <motion.h2
                    className="text-2xl font-serif text-white mb-4 shadow-black drop-shadow-md"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    황실 기록 보관소에서<br />당신의 운명을 찾는 중...
                </motion.h2>

                <p className="text-yellow-600/80 text-sm italic">
                    잠시만 기다려 주십시오.
                </p>
            </div>
        </div>
    );
}
