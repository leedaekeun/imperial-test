import { motion, AnimatePresence } from 'framer-motion';

export const questions = [
    // --- [E vs I] 에너지 방향 ---
    {
        id: 1,
        question: "황실 주최 자선 파티에 도착했다. 수많은 정재계 인사들이 모여있는 연회장에서 나는?",
        answers: [
            { text: "물 만난 고기! 화려한 언변으로 사람들의 중심에 서서 대화를 주도한다.", type: "E" },
            { text: "벌써 기 빨려... 친한 소수와 조용한 구석에서 대화를 나누거나 샴페인만 홀짝인다.", type: "I" }
        ]
    },
    {
        id: 2,
        question: "치열한 사교계 일정 후 주어지는 나만의 소중한 휴일. 나의 스트레스 해소법은?",
        answers: [
            { text: "스트레스는 텐션으로 풀어야지! 프라이빗 클럽에서 핫한 사람들과 파티를 즐긴다.", type: "E" },
            { text: "제발 날 찾지 마. 아무도 없는 별장에서 폰을 끄고 하루 종일 밀린 넷플릭스를 본다.", type: "I" }
        ]
    },
    {
        id: 3,
        question: "갑자기 터진 스캔들로 내 이름이 실시간 검색어 1위에 올랐다! 밀려오는 기자들의 연락에 나는?",
        answers: [
            { text: "어차피 이렇게 된 거 즐기자. SNS 라이브를 켜서 직접 해명하고 화제성을 역이용한다.", type: "E" },
            { text: "당장 내 이름 내려... 모든 연락을 차단하고 사람들의 관심이 사그라들 때까지 숨죽인다.", type: "I" }
        ]
    },

    // --- [S vs N] 인식 방식 ---
    {
        id: 4,
        question: "황제 폐하께서 나에게 황실 소유의 거대한 무인도를 하사하셨다. 가장 먼저 드는 생각은?",
        answers: [
            { text: "땅값이 얼마나 오를까? 리조트를 지을지, 자원으로 개발할지 현실적인 수익부터 계산한다.", type: "S" },
            { text: "나만의 왕국이다! 어떤 컨셉의 파라다이스로 꾸밀지 웅장하고 독특한 상상의 나래를 펼친다.", type: "N" }
        ]
    },
    {
        id: 5,
        question: "사교계에 떠도는 나와 대군의 열애설 지라시(루머)를 발견했다! 나의 반응은?",
        answers: [
            { text: "누가, 언제, 어디서 봤다는 건데? 구체적인 증거와 팩트, 출처부터 깐깐하게 따진다.", type: "S" },
            { text: "이 타이밍에 이런 기사가? 다른 사건을 덮으려는 배후 세력의 큰 그림이 있는지 의심한다.", type: "N" }
        ]
    },
    {
        id: 6,
        question: "황실 비밀 금고에서 국보급 보물이 사라졌다! 범인을 찾기 위해 내가 할 행동은?",
        answers: [
            { text: "CCTV와 출입 명부부터 가져와. 현장의 확실한 증거와 알리바이를 기반으로 추리한다.", type: "S" },
            { text: "단순한 도난이 아니야. 보물이 사라짐으로써 이득을 볼 세력의 심리와 동기를 유추한다.", type: "N" }
        ]
    },

    // --- [T vs F] 판단 방식 ---
    {
        id: 7,
        question: "절친한 귀족 친구가 치명적인 실수를 저질러 황실에서 쫓겨날 위기에 처했다.",
        answers: [
            { text: "냉정하게 상황을 분석하고, 피해를 최소화할 법적/논리적 방어 논리를 짜준다.", type: "T" },
            { text: "얼마나 무서웠을까... 일단 덜덜 떠는 친구의 두 손을 꼭 잡고 불안한 마음부터 진정시켜 준다.", type: "F" }
        ]
    },
    {
        id: 8,
        question: "앙숙인 대신이 파티에서 나의 드레스 코드를 공개적으로 비판하며 깎아내렸다.",
        answers: [
            { text: "뭐가 문제인지 조목조목 따져볼까? 내 선택의 정당성을 논리적으로 반박해 말문을 막는다.", type: "T" },
            { text: "나한테 왜 저러지? 내가 만만한가? 사람들 앞에서 공개 망신을 준 태도에 깊은 상처를 받는다.", type: "F" }
        ]
    },
    {
        id: 9,
        question: "나를 보필할 새로운 개인 보좌관을 채용해야 한다. 가장 끌리는 지원자는?",
        answers: [
            { text: "성격은 좀 까칠해도, 일 하나는 기가 막히게 완벽하고 빠르게 처리하는 '스펙 만렙' 능력자.", type: "T" },
            { text: "업무는 조금 서툴러도, 언제나 내 편이 되어주고 멘탈을 케어해주는 '공감 요정' 조력자.", type: "F" }
        ]
    },

    // --- [J vs P] 생활 양식 ---
    {
        id: 10,
        question: "내일은 타국 왕실 인사들의 방문이 있는 중요한 국빈 영접 날이다.",
        answers: [
            { text: "분 단위로 움직인다. 짜놓은 시나리오대로 동선 체크와 리허설까지 마쳐야 안심이 된다.", type: "J" },
            { text: "실전은 기세지! 대략적인 흐름만 파악해두고, 당일 현장 분위기에 맞춰 여유롭게 대처한다.", type: "P" }
        ]
    },
    {
        id: 11,
        question: "통금 시간이 엄격한 황실. 하지만 오늘 밤, 도심에서 10년에 한 번 열리는 비밀 파티가 있다!",
        answers: [
            { text: "들키지 않기 위해 경비 교대 시간과 탈출 루트를 며칠 전부터 완벽하게 계획해 두고 움직인다.", type: "J" },
            { text: "일단 담장부터 넘고 보자! 어떻게든 되겠지라는 마인드로 일단 잠옷 바람에 뛰쳐나간다.", type: "P" }
        ]
    },
    {
        id: 12,
        question: "갑작스럽게 황실 전용기를 타고 해외 순방을 떠나게 되었다! 짐을 싸야 하는데...",
        answers: [
            { text: "날씨, TPO, 만약의 사태까지 고려해 체크리스트를 작성하고 캐리어에 각 잡고 테트리스 한다.", type: "J" },
            { text: "여권이랑 블랙카드만 있으면 되지 뭐! 출발 1시간 전에 눈에 보이는 옷들을 대충 쑤셔 넣는다.", type: "P" }
        ]
    }
];

const ANSWER_LABELS = ['A', 'B'];

export default function Question({ questionIndex, onAnswer }) {
    const currentQuestion = questions[questionIndex];
    const progressPercentage = ((questionIndex + 1) / questions.length) * 100;

    return (
        <div className="flex flex-col min-h-screen p-5 relative">
            {/* Background */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-72 h-72 bg-yellow-500/8 rounded-full blur-[80px]" />
                <div className="absolute bottom-[5%] left-[-10%] w-56 h-56 bg-amber-700/8 rounded-full blur-[60px]" />
            </div>

            {/* Header */}
            <div className="z-10 pt-10 w-full max-w-sm mx-auto mb-6">
                <div className="flex justify-between items-baseline mb-3">
                    <span className="font-display text-yellow-400/80 text-xs tracking-[0.3em] uppercase">
                        Q.{String(questionIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="text-slate-500 text-xs">
                        {questionIndex + 1} / {questions.length}
                    </span>
                </div>

                {/* Progress bar */}
                <div className="relative h-1.5 w-full bg-slate-800/80 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-amber-600 via-yellow-500 to-yellow-300 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercentage}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                </div>
            </div>

            {/* Question Card */}
            <div className="flex-1 z-10 w-full max-w-sm mx-auto flex flex-col justify-center gap-4">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={questionIndex}
                        className="card-glass rounded-3xl p-6 flex items-center justify-center text-center relative overflow-hidden min-h-[180px]"
                        initial={{ opacity: 0, y: 18, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -18, scale: 0.97 }}
                        transition={{ duration: 0.35 }}
                    >
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />
                        <h2 className="text-base md:text-lg font-serif leading-loose drop-shadow-md break-keep">
                            {currentQuestion.question}
                        </h2>
                    </motion.div>
                </AnimatePresence>

                {/* Answer Buttons */}
                <div className="flex flex-col gap-3 pb-8">
                    {currentQuestion.answers.map((answer, index) => (
                        <motion.button
                            key={`${questionIndex}-${index}`}
                            onClick={() => onAnswer(answer.type)}
                            whileHover={{
                                scale: 1.02,
                                borderColor: 'rgba(234,179,8,0.45)',
                                boxShadow: '0 0 22px rgba(234,179,8,0.12)',
                            }}
                            whileTap={{ scale: 0.97 }}
                            initial={{ opacity: 0, x: index === 0 ? -16 : 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.08 + index * 0.1 }}
                            className="w-full text-left p-4 bg-slate-900/70 border border-white/10 rounded-2xl transition-colors duration-200 shadow-lg flex gap-4 items-start group"
                        >
                            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold flex items-center justify-center group-hover:bg-yellow-500/20 transition-colors font-display mt-0.5">
                                {ANSWER_LABELS[index]}
                            </span>
                            <span className="text-sm md:text-base leading-relaxed break-keep text-slate-300 group-hover:text-white transition-colors">
                                {answer.text}
                            </span>
                        </motion.button>
                    ))}
                </div>
            </div>
        </div>
    );
}
