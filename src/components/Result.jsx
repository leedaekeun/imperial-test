import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, Link, RotateCcw, Heart, Swords } from 'lucide-react';

const RESULTS_DATA = {
    ENTJ: {
        title: "철혈의 후계자, 1순위 황태자",
        description: "감정보다는 철저한 이득과 효율로 사교계를 통제하는 지배자입니다. 당신의 사전엔 오직 완벽뿐이며, 모두가 당신의 카리스마 아래 고개를 숙입니다.",
        bestMatch: "INTJ", // 수석 비서관
        worstMatch: "INFP", // 비운의 로맨티스트
        imageUrl: "/images/entj.webp"
    },
    INTJ: {
        title: "황실의 숨은 실세, 수석 비서관",
        description: "무대 뒤에서 체스를 두듯 인물들을 조종하는 냉철한 전략가입니다. 겉으로 드러나지 않지만, 사실상 황실의 모든 판은 당신의 계획대로 흘러가고 있습니다.",
        bestMatch: "ENTP",
        worstMatch: "ESFJ",
        imageUrl: "/images/intj.webp"
    },
    ENTP: {
        title: "사교계를 뒤집는 스캔들 메이커",
        description: "지루한 파티는 딱 질색! 룰을 깨는 것을 즐기며 팩트 폭력으로 귀족들의 뼈를 때리는 트러블메이커입니다. 미워할 수 없는 치명적인 매력의 소유자죠.",
        bestMatch: "INFJ",
        worstMatch: "ISFJ",
        imageUrl: "/images/entp.webp"
    },
    INTP: {
        title: "지하 서고의 괴짜 왕족, 은둔형 대군",
        description: "권력 투쟁엔 관심 없고 오직 자신의 관심사에만 빠져있는 천재입니다. 남들은 당신을 이해하지 못하지만, 위기 상황에서 가장 빛나는 해결책을 제시합니다.",
        bestMatch: "ENTJ",
        worstMatch: "ESFP",
        imageUrl: "/images/intp.webp"
    },
    ENFJ: {
        title: "모두의 우상, 다정한 국민 황태자비",
        description: "타고난 기품과 따뜻한 카리스마로 대중의 사랑을 독차지하는 아이콘입니다. 당신의 미소 한 번이면 얼어붙은 사교계의 분위기도 사르르 녹아내립니다.",
        bestMatch: "INFP",
        worstMatch: "ISTP",
        imageUrl: "/images/enfj.webp"
    },
    INFJ: {
        title: "비밀을 간직한 황실 전속 심리상담가",
        description: "겉으로는 조용하지만 사람의 속마음을 꿰뚫어 보는 통찰력을 가졌습니다. 황실 사람들의 가장 은밀한 비밀을 알고 있는 미스터리하고 위험한 인물입니다.",
        bestMatch: "ENFP",
        worstMatch: "ESTP",
        imageUrl: "/images/infj.webp"
    },
    ENFP: {
        title: "규칙 따윈 모르는 자유영혼, 재벌가 막내딸",
        description: "통통 튀는 매력으로 엄숙한 궁의 분위기를 밝히는 에너자이저! 황실 예절보다 오늘 밤의 재미가 더 중요합니다. 어디로 튈지 모르는 매력의 소유자입니다.",
        bestMatch: "INTJ",
        worstMatch: "ISTJ",
        imageUrl: "/images/enfp.webp"
    },
    INFP: {
        title: "정략결혼을 거부하는 비운의 로맨티스트",
        description: "화려한 새장 속에서 벗어나 진정한 운명적 사랑을 꿈꾸는 감성파 왕족입니다. 권력과 돈보다는 내면의 평화와 낭만을 쫓는 아름다운 영혼을 가졌습니다.",
        bestMatch: "ENFJ",
        worstMatch: "ESTJ",
        imageUrl: "/images/infp.webp"
    },
    ESTJ: {
        title: "피도 눈물도 없는 궁내청 장관",
        description: "칼같은 원칙주의로 황실의 기강을 잡는 군기반장입니다. 전통과 규율을 어기는 자는 절대 용서치 않으며, 철저한 관리로 황실의 품위를 유지합니다.",
        bestMatch: "ISTJ",
        worstMatch: "INFP",
        imageUrl: "/images/estj.webp"
    },
    ISTJ: {
        title: "피 한 방울 안 나올 황실 감사원장",
        description: "영수증에 1원이라도 오차가 생기면 곤란합니다. 묵묵히 자신의 소임을 다하는 완벽주의자로, 가장 신뢰할 수 있고 입이 무거운 황실의 핵심 인재입니다.",
        bestMatch: "ESTJ",
        worstMatch: "ENFP",
        imageUrl: "/images/istj.webp"
    },
    ESFJ: {
        title: "파티의 중심, 오지랖 넓은 사교계 제왕",
        description: "사교계의 모든 인맥과 정보가 당신을 거쳐 갑니다. 화려한 파티를 주최하고 사람들을 연결하는 것을 즐기며, 모두가 당신과 친해지고 싶어 합니다.",
        bestMatch: "ISFJ",
        worstMatch: "INTP",
        imageUrl: "/images/esfj.webp"
    },
    ISFJ: {
        title: "보이지 않는 곳의 수호자, 그림자 호위무사",
        description: "묵묵히 뒤에서 챙겨주고 헌신하는 따뜻한 충신입니다. 스포트라이트를 받진 않지만, 황실 사람들이 가장 의지하고 마음을 터놓는 든든한 버팀목입니다.",
        bestMatch: "ESFJ",
        worstMatch: "ENTP",
        imageUrl: "/images/isfj.webp"
    },
    ESTP: {
        title: "스릴을 즐기는 언론의 타겟, 폭주하는 황족",
        description: "스포츠카를 몰고 다니며 파파라치를 몰고 다니는 스피드광! 매일매일이 액션 영화 같습니다. 남들의 시선은 신경 쓰지 않고 오직 짜릿한 순간을 즐깁니다.",
        bestMatch: "ISTP",
        worstMatch: "INFJ",
        imageUrl: "/images/estp.webp"
    },
    ISTP: {
        title: "말보다 행동으로 증명하는 황실 비밀 요원",
        description: "감정 동요 없이 무심하고 시크하게 위기를 해결하는 실력자입니다. 귀찮은 일은 질색이지만, 막상 맡은 임무는 완벽하게 쳐내는 반전 매력이 있습니다.",
        bestMatch: "ESTP",
        worstMatch: "ENFJ",
        imageUrl: "/images/istp.webp"
    },
    ESFP: {
        title: "화려한 스포트라이트를 즐기는 황실의 아이돌",
        description: "타고난 끼와 패션 센스로 트렌드를 선도하는 사교계 최고의 셀럽입니다. 당신이 뜨는 곳이 곧 핫플레이스가 되며, 인생 자체를 즐거운 축제처럼 여깁니다.",
        bestMatch: "ISFP",
        worstMatch: "INTJ",
        imageUrl: "/images/esfp.webp"
    },
    ISFP: {
        title: "암투에 관심 없는 평화주의자, 온실 속 화초",
        description: "복잡한 권력 싸움은 딱 질색! 고양이와 햇살, 그리고 예술을 사랑하는 유유자적한 귀족입니다. 치열한 사교계에서 오아시스 같은 편안함을 줍니다.",
        bestMatch: "ESFP",
        worstMatch: "ENTJ",
        imageUrl: "/images/isfp.webp"
    }
};

const SCORE_DIMS = [
    { left: 'E', right: 'I', leftLabel: '외향', rightLabel: '내향' },
    { left: 'S', right: 'N', leftLabel: '현실', rightLabel: '직관' },
    { left: 'T', right: 'F', leftLabel: '사고', rightLabel: '감정' },
    { left: 'J', right: 'P', leftLabel: '계획', rightLabel: '즉흥' },
];

function Divider() {
    return (
        <div className="flex items-center gap-2 w-full my-5">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-yellow-500/30 text-xs leading-none">✦</span>
            <div className="flex-1 h-px bg-white/8" />
        </div>
    );
}

export default function Result({ scores, onRetest }) {
    const [toastMsg, setToastMsg] = useState('');

    const mbtiType = useMemo(() => {
        const eOrI = scores.E >= scores.I ? 'E' : 'I';
        const sOrN = scores.S >= scores.N ? 'S' : 'N';
        const tOrF = scores.T >= scores.F ? 'T' : 'F';
        const jOrP = scores.J >= scores.P ? 'J' : 'P';
        return eOrI + sOrN + tOrF + jOrP;
    }, [scores]);

    const resultData = RESULTS_DATA[mbtiType];

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: '21세기 황실 사교계 입성기',
                    text: `나의 황실 계급은 [${resultData.title}]입니다! 당신의 계급도 확인해보세요.`,
                    url: window.location.href,
                });
            } catch {
                // 공유 취소
            }
        } else {
            handleCopyLink();
        }
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setToastMsg('링크가 클립보드에 복사되었습니다.');
            setTimeout(() => setToastMsg(''), 2200);
        } catch {
            setToastMsg('링크 복사에 실패했습니다.');
            setTimeout(() => setToastMsg(''), 2200);
        }
    };

    return (
        <div className="flex flex-col min-h-[100dvh] p-4 sm:p-5 w-full relative overflow-y-auto scrollbar-hide">
            {/* Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-5%] right-[-10%] w-72 h-72 bg-yellow-500/8 rounded-full blur-[90px]" />
                <div className="absolute bottom-[10%] left-[-10%] w-56 h-56 bg-amber-700/8 rounded-full blur-[70px]" />
            </div>

            {/* Toast */}
            {toastMsg && (
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    className="fixed top-5 left-1/2 -translate-x-1/2 bg-slate-800 border border-white/10 text-white px-5 py-2.5 rounded-full text-sm shadow-xl z-50 whitespace-nowrap"
                >
                    {toastMsg}
                </motion.div>
            )}

            {/* Result Card */}
            <motion.div
                className="relative z-10 flex-1 w-full flex flex-col items-center card-glass rounded-3xl p-6 shadow-2xl mt-4 mb-4 overflow-hidden"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                {/* Card top shimmer */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent" />

                {/* MBTI Badge */}
                <div className="mb-3 px-5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30">
                    <span className="font-display text-yellow-400 font-bold tracking-[0.35em] text-sm">
                        {mbtiType}
                    </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold mb-5 text-center text-white drop-shadow-md break-keep leading-snug">
                    &ldquo;{resultData.title}&rdquo;
                </h1>

                {/* Character Image */}
                <div className="relative mb-6 flex-shrink-0">
                    <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-2 border-yellow-500/40 glow-gold relative">
                        {resultData.imageUrl ? (
                            <img
                                src={resultData.imageUrl}
                                alt={resultData.title}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-yellow-500/20 to-slate-800 flex items-center justify-center">
                                <span className="text-yellow-500/40 text-xs italic text-center px-4">Illustration Placeholder</span>
                            </div>
                        )}
                    </div>
                    {/* Decorative ring */}
                    <div className="absolute inset-[-6px] rounded-full border border-yellow-500/15 pointer-events-none" />
                </div>

                <p className="text-slate-300 text-center leading-loose text-sm sm:text-base font-light break-keep px-1">
                    {resultData.description}
                </p>

                <Divider />

                {/* Score Bars */}
                <div className="w-full px-1">
                    <p className="text-center text-xs text-slate-500 mb-3 tracking-widest uppercase font-display">My Score</p>
                    <div className="flex flex-col gap-2.5">
                        {SCORE_DIMS.map((dim) => {
                            const leftVal = scores[dim.left] ?? 0;
                            const rightVal = scores[dim.right] ?? 0;
                            const total = leftVal + rightVal || 1;
                            const leftPct = (leftVal / total) * 100;
                            const dominant = mbtiType.includes(dim.left) ? dim.left : dim.right;

                            return (
                                <div key={dim.left} className="flex items-center gap-2">
                                    <span className={`text-xs font-bold w-5 text-right font-display ${dominant === dim.left ? 'text-yellow-400' : 'text-slate-600'}`}>
                                        {dim.left}
                                    </span>
                                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-amber-600 to-yellow-400 rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${leftPct}%` }}
                                            transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
                                        />
                                    </div>
                                    <span className={`text-xs font-bold w-5 font-display ${dominant === dim.right ? 'text-yellow-400' : 'text-slate-600'}`}>
                                        {dim.right}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <Divider />

                {/* Compatibility */}
                <div className="w-full flex gap-3">
                    <div className="flex-1 bg-slate-900/60 rounded-2xl p-4 border border-green-500/10 flex flex-col items-center text-center gap-1">
                        <Heart className="w-4 h-4 text-green-400 mb-0.5" />
                        <span className="text-xs text-green-400 font-medium">최고의 궁합</span>
                        <span className="text-sm font-bold text-white break-keep leading-tight mt-0.5">
                            {RESULTS_DATA[resultData.bestMatch].title}
                        </span>
                        <span className="text-xs text-slate-500 uppercase font-display tracking-wider">
                            {resultData.bestMatch}
                        </span>
                    </div>
                    <div className="flex-1 bg-slate-900/60 rounded-2xl p-4 border border-red-500/10 flex flex-col items-center text-center gap-1">
                        <Swords className="w-4 h-4 text-red-400 mb-0.5" />
                        <span className="text-xs text-red-400 font-medium">최악의 궁합</span>
                        <span className="text-sm font-bold text-white break-keep leading-tight mt-0.5">
                            {RESULTS_DATA[resultData.worstMatch].title}
                        </span>
                        <span className="text-xs text-slate-500 uppercase font-display tracking-wider">
                            {resultData.worstMatch}
                        </span>
                    </div>
                </div>

                <Divider />

                {/* Actions */}
                <div className="w-full flex flex-col gap-3 mt-auto">
                    <div className="flex gap-3">
                        <motion.button
                            onClick={handleShare}
                            whileTap={{ scale: 0.96 }}
                            whileHover={{ scale: 1.02, boxShadow: '0 0 24px rgba(234,179,8,0.35)' }}
                            className="flex-1 flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-amber-600 to-yellow-400 text-slate-900 font-bold rounded-xl shadow-lg transition-all duration-200"
                        >
                            <Share2 className="w-4 h-4" />
                            <span>공유하기</span>
                        </motion.button>
                        <motion.button
                            onClick={handleCopyLink}
                            whileTap={{ scale: 0.96 }}
                            className="px-5 flex items-center justify-center bg-slate-800 text-white rounded-xl shadow-lg border border-white/10 hover:bg-slate-700 transition-colors"
                        >
                            <Link className="w-4 h-4" />
                        </motion.button>
                    </div>

                    <motion.button
                        onClick={onRetest}
                        whileTap={{ scale: 0.96 }}
                        className="w-full flex items-center justify-center gap-2 py-4 bg-transparent text-slate-400 font-medium rounded-xl border border-white/10 hover:bg-white/5 hover:text-white transition-all"
                    >
                        <RotateCcw className="w-4 h-4" />
                        <span>테스트 다시하기</span>
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
}
