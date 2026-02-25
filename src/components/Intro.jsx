import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

export default function Intro({ onStart }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 relative">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-yellow-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-yellow-700/20 rounded-full blur-3xl" />
            </div>

            <motion.div
                className="relative z-10 w-full max-w-sm flex flex-col items-center text-center bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                    className="mb-6 p-4 bg-yellow-500/20 rounded-full border-2 border-yellow-500/50"
                >
                    <Crown className="w-12 h-12 text-yellow-500" />
                </motion.div>

                <h2 className="text-yellow-500 font-serif italic text-lg mb-2 tracking-widest">
                    21세기 황실 사교계
                </h2>

                <h1 className="text-3xl font-bold mb-6 leading-tight">
                    당신의 숨겨진<br />
                    계급을 확인하세요
                </h1>

                <p className="text-slate-300 text-sm mb-10 leading-relaxed font-light">
                    황실 연회에 당신을 초대합니다.<br />
                    12개의 질문에 답하고 당신에게 어울리는<br />
                    현대판 계급과 운명의 상대를 찾아보세요.
                </p>

                <motion.button
                    onClick={onStart}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 text-slate-900 font-bold rounded-xl shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] transition-all duration-300"
                >
                    초대장 수락하기
                </motion.button>
            </motion.div>
        </div>
    );
}
