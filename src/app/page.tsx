"use client";

import Link from "next/link";
import { motion, useInView, useAnimation } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Users,
  Zap,
  ChevronRight,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Baby,
  Clock,
  Sparkles,
  GraduationCap,
  Home,
  Leaf,
  HandHeart,
  Menu,
  X,
  Briefcase,
  Activity
} from "lucide-react";

// ============================================
// カスタムカラーパレット（参考サイト準拠）
// ============================================
// Primary: 深いグリーン #2D5A4A (落ち着いた医療系)
// Accent: ソフトグリーン #5B9A89
// Light: 明るいミント #E8F4F0
// Text: ダークグレー #333333

// ============================================
// アニメーションバリアント
// ============================================
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

// ============================================
// カウントアップアニメーションフック
// ============================================
function useCountUp(end: number, duration: number = 2000, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!startOnView || !isInView) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, isInView, startOnView]);

  return { count, ref };
}

// ============================================
// セクションラッパー（スクロールアニメーション用）
// ============================================
function AnimatedSection({ children, className = "", delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 60 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay } }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ============================================
// FAQアコーディオン
// ============================================
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-[#5B9A89]/20 overflow-hidden"
      initial={false}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-medium text-[#2D5A4A] group-hover:text-[#5B9A89] transition-colors pr-4">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-[#5B9A89]" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-gray-600 leading-relaxed pl-0">
          {answer}
        </p>
      </motion.div>
    </motion.div>
  );
}

// ============================================
// メインコンポーネント
// ============================================
export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-800 overflow-x-hidden" style={{ fontFamily: "'Noto Sans JP', -apple-system, BlinkMacSystemFont, sans-serif" }}>

      {/* ============================================ */}
      {/* ナビゲーションバー */}
      {/* ============================================ */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-[#2D5A4A]" />
            <span className="font-bold text-2xl text-[#2D5A4A] tracking-tight">ALTRUROOTS</span>
          </Link>

          {/* デスクトップメニュー */}
          <div className="hidden lg:flex items-center gap-10">
            <a href="#services" className="text-sm font-medium text-gray-600 hover:text-[#2D5A4A] transition-colors">サービス紹介</a>
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-[#2D5A4A] transition-colors">私たちについて</a>
            <a href="#benefits" className="text-sm font-medium text-gray-600 hover:text-[#2D5A4A] transition-colors">働く魅力</a>
            <a href="#data" className="text-sm font-medium text-gray-600 hover:text-[#2D5A4A] transition-colors">数字で見る</a>
            <a href="#staff" className="text-sm font-medium text-gray-600 hover:text-[#2D5A4A] transition-colors">スタッフの声</a>
            <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-[#2D5A4A] transition-colors">よくある質問</a>
            <Link
              href="#entry"
              className="bg-[#2D5A4A] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#1e3d32] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              エントリー
            </Link>
          </div>

          {/* モバイルメニューボタン */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* モバイルメニュー */}
        <motion.div
          initial={false}
          animate={{ height: isMenuOpen ? "auto" : 0, opacity: isMenuOpen ? 1 : 0 }}
          className="lg:hidden overflow-hidden bg-white border-t"
        >
          <div className="px-6 py-4 space-y-4">
            <a href="#services" className="block py-2 text-gray-600">サービス紹介</a>
            <a href="#about" className="block py-2 text-gray-600">私たちについて</a>
            <a href="#benefits" className="block py-2 text-gray-600">働く魅力</a>
            <a href="#data" className="block py-2 text-gray-600">数字で見る</a>
            <a href="#staff" className="block py-2 text-gray-600">スタッフの声</a>
            <a href="#faq" className="block py-2 text-gray-600">よくある質問</a>
            <Link href="#entry" className="block bg-[#2D5A4A] text-white text-center px-6 py-3 rounded-full font-bold">
              エントリー
            </Link>
          </div>
        </motion.div>
      </motion.nav>

      {/* ============================================ */}
      {/* ヒーローセクション */}
      {/* ============================================ */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* 背景グラデーション */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#E8F4F0] via-white to-[#F0F8F5]" />

        {/* 装飾的な円形 */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.15 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-[#5B9A89]"
        />
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#2D5A4A]"
        />

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-[#2D5A4A]/10 text-[#2D5A4A] px-5 py-2 rounded-full text-sm font-bold">
              <Sparkles className="w-4 h-4" />
              RECRUITING 2026
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#2D5A4A]">
              その人らしい暮らしを、<br />
              <span className="relative inline-block">
                医療でそっと支える。
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="absolute bottom-2 left-0 h-3 bg-[#5B9A89]/30 -z-10"
                />
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg text-gray-600 leading-relaxed max-w-xl">
              私たちは患者さんをはじめ、医師やスタッフも、訪問診療を通じて、すべての人が「自分の場所」でその人らしく過ごせることを目指しています。
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
              <Link
                href="#entry"
                className="group flex items-center gap-3 bg-[#2D5A4A] text-white px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                採用にエントリーする
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#about"
                className="flex items-center gap-2 bg-white text-[#2D5A4A] px-8 py-4 rounded-full font-bold border-2 border-[#2D5A4A] hover:bg-[#E8F4F0] transition-all"
              >
                詳しく見る
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#5B9A89] to-[#2D5A4A]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="flex justify-center gap-4 mb-6">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                    >
                      <Baby className="w-16 h-16 opacity-90" />
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                    >
                      <Users className="w-16 h-16 opacity-90" />
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                    >
                      <Heart className="w-16 h-16 opacity-90" />
                    </motion.div>
                  </div>
                  <p className="text-2xl font-bold mb-2">赤ちゃんから高齢者まで</p>
                  <p className="text-lg opacity-80">すべての世代に寄り添う在宅医療</p>
                </div>
              </div>
            </div>

            {/* フローティングカード */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute -right-4 top-8 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#E8F4F0] rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#2D5A4A]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">月平均残業</p>
                  <p className="text-xl font-bold text-[#2D5A4A]">10時間以下</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute -left-4 bottom-8 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#E8F4F0] rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-[#2D5A4A]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">育児中スタッフ</p>
                  <p className="text-xl font-bold text-[#2D5A4A]">80%</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* スクロールインジケーター */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-[#5B9A89]"
          >
            <span className="text-xs font-medium">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* ============================================ */}
      {/* サービス紹介セクション */}
      {/* ============================================ */}
      <section id="services" className="py-32 bg-gradient-to-b from-white to-[#F0F8F5] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <span className="inline-block text-[#5B9A89] font-bold tracking-widest text-sm mb-4">OUR SERVICES</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D5A4A] leading-tight">
              私たちが提供する<br />
              <span className="text-[#5B9A89]">事業サービス</span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              在宅医療を軸に、企業の健康支援から個別リハビリまで、<br className="hidden md:block" />
              幅広いニーズにお応えする専門サービスをご提供しています。
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* 産業保健コンサルティング */}
            <AnimatedSection delay={0.1}>
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 h-full flex flex-col"
              >
                <div className="h-2 w-full bg-gradient-to-r from-[#2D5A4A] to-[#5B9A89]" />
                <div className="p-10 flex flex-col flex-1">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2D5A4A] to-[#5B9A89] flex items-center justify-center mb-8">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-2">
                    <span className="text-xs font-bold tracking-widest text-[#5B9A89]">OCCUPATIONAL HEALTH</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#2D5A4A] mb-4">産業保健コンサルティング</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    従業員が心身ともに健康でいきいきと働けるよう、産業医・保健師と連携した専門的なサポートをご提供します。法定ストレスチェックの実施から個別面談、職場環境の改善提案まで、貴社の産業保健活動を包括的にサポートします。
                  </p>
                  <div className="space-y-3 flex-1">
                    {[
                      "ストレスチェック実施・分析支援",
                      "健康経営推進・計画立案",
                      "メンタルヘルス対策・職場復帰支援",
                      "産業医・保健師との連携サポート",
                      "長時間労働者への面接指導",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#5B9A89] flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <a href="#entry" className="group inline-flex items-center gap-2 text-[#2D5A4A] font-bold hover:text-[#5B9A89] transition-colors">
                      詳しく相談する
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* 自費リハビリ */}
            <AnimatedSection delay={0.2}>
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 h-full flex flex-col"
              >
                <div className="h-2 w-full bg-gradient-to-r from-[#5B9A89] to-[#7AB8A8]" />
                <div className="p-10 flex flex-col flex-1">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5B9A89] to-[#7AB8A8] flex items-center justify-center mb-8">
                    <Activity className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-2">
                    <span className="text-xs font-bold tracking-widest text-[#5B9A89]">PRIVATE REHABILITATION</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#2D5A4A] mb-4">自費リハビリ</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    保険診療では時間・回数に制限のあるリハビリを、自費で受けられるサービスです。一人ひとりの目標や状態に合わせ、専門の理学療法士・作業療法士が個別にプログラムを作成。在宅でのリハビリから集中的なトレーニングまで対応しています。
                  </p>
                  <div className="space-y-3 flex-1">
                    {[
                      "個別リハビリプログラムの作成・実施",
                      "在宅・訪問リハビリ対応",
                      "術後・退院後の集中リハビリ",
                      "日常生活動作（ADL）の改善支援",
                      "目標に合わせた継続サポート",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#5B9A89] flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <a href="#entry" className="group inline-flex items-center gap-2 text-[#2D5A4A] font-bold hover:text-[#5B9A89] transition-colors">
                      詳しく相談する
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>

          {/* お問い合わせCTA */}
          <AnimatedSection delay={0.3} className="mt-16">
            <div className="bg-gradient-to-r from-[#E8F4F0] to-[#F0F8F5] rounded-3xl p-10 text-center">
              <p className="text-lg text-gray-600 mb-6">
                サービスについてのご相談・お見積りはお気軽にどうぞ
              </p>
              <a
                href="#entry"
                className="inline-flex items-center gap-3 bg-[#2D5A4A] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-[#1e3d32] transition-all transform hover:-translate-y-0.5"
              >
                <Mail className="w-5 h-5" />
                お問い合わせはこちら
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================ */}
      {/* ミッション・ビジョンセクション */}
      {/* ============================================ */}
      <section id="about" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <span className="inline-block text-[#5B9A89] font-bold tracking-widest text-sm mb-4">OUR MISSION</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D5A4A] leading-tight">
              一人ひとりの生活に寄り添い、<br />
              その人らしい人生をサポート
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Home,
                title: "地域で安心して生活できる在宅医療基盤の提供",
                desc: "赤ちゃんからお年寄りまで、すべての世代が安心して生活できる在宅医療環境を整えます。",
                color: "from-[#5B9A89] to-[#2D5A4A]"
              },
              {
                icon: Baby,
                title: "障害や病気を抱える子どもたちの生きる力の支援",
                desc: "障害を持つ子どもたちが自分らしく生きる力を育むための支援を行います。",
                color: "from-[#7AB8A8] to-[#5B9A89]"
              },
              {
                icon: HandHeart,
                title: "一人ひとりの意思を尊重した人生サポート",
                desc: "人生の各ステージでの健康と幸せを支え、尊厳のある最期を迎えられるようサポートします。",
                color: "from-[#5B9A89] to-[#4A8678]"
              },
              {
                icon: Sparkles,
                title: "やりがいと喜びをもって働ける職場づくり",
                desc: "スタッフ一人ひとりの願いや志を大切にし、自己実現と成長を支援します。",
                color: "from-[#2D5A4A] to-[#1e3d32]"
              },
            ].map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg h-full"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#2D5A4A] mb-4 leading-snug">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 3つの魅力セクション */}
      {/* ============================================ */}
      <section id="benefits" className="py-32 bg-gradient-to-b from-[#E8F4F0] to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-20">
            <span className="inline-block text-[#5B9A89] font-bold tracking-widest text-sm mb-4">WHY JOIN US</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D5A4A]">
              ALTRUROOTSで働く<br />
              <span className="text-[#5B9A89]">3つのいいところ</span>
            </h2>
          </AnimatedSection>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                icon: Heart,
                title: "幅広い世代を訪問診療で支える仕事",
                desc: "人生のさまざまなステージに関わることで、視野も経験も深まります。患者さんの半分は18歳未満のお子さん。病気や障がいをもつお子さんの日常と発達を支え、ご家族と一緒に成長を見守る、やりがいある仕事です。",
                gradient: "from-pink-500 to-rose-500"
              },
              {
                num: "02",
                icon: Zap,
                title: "業務DXで働き方の工夫を現場から提案できる",
                desc: "月1回の会議では、スタッフの「こうしたい」が出発点。ITツールの導入や業務フローの見直しで、仕事の質と効率をともに高めています。「精神論」ではなく「仕組み」で解決するのがスタイル。",
                gradient: "from-violet-500 to-purple-500"
              },
              {
                num: "03",
                icon: Clock,
                title: "残業ほぼなし。仕事とプライベートの両立",
                desc: "DXによる効率化が残業の少なさを実現。「記念日休暇」や「社食」「育児支援制度」など、スタッフに寄り添う独自の福利厚生制度が整っています。",
                gradient: "from-emerald-500 to-teal-500"
              },
            ].map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.15}>
                <motion.div
                  whileHover={{ y: -12 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-white rounded-3xl overflow-hidden shadow-xl h-full"
                >
                  <div className={`h-3 w-full bg-gradient-to-r ${item.gradient}`} />
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <span className={`text-5xl font-black bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                        {item.num}
                      </span>
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                        <item.icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-[#2D5A4A] mb-4 leading-snug">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 数字で見るセクション */}
      {/* ============================================ */}
      <section id="data" className="py-32 bg-[#2D5A4A] text-white relative overflow-hidden">
        {/* 装飾的な背景要素 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#7AB8A8] font-bold tracking-widest text-sm mb-4">NUMBER OF ALTRUROOTS</span>
            <h2 className="text-3xl md:text-4xl font-bold">数字でみるALTRUROOTS</h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: 15, suffix: "名", label: "スタッフ数" },
              { value: 80, suffix: "%", label: "育児中のスタッフ" },
              { value: 10, suffix: "h", label: "月平均残業時間" },
              { value: 100, suffix: "%", label: "有給取得率" },
            ].map((stat, idx) => {
              const { count, ref } = useCountUp(stat.value, 2000);
              return (
                <AnimatedSection key={idx} delay={idx * 0.1}>
                  <div ref={ref} className="text-center p-6">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="inline-block"
                    >
                      <span className="text-5xl lg:text-6xl font-black">{count}</span>
                      <span className="text-2xl font-bold ml-1">{stat.suffix}</span>
                    </motion.div>
                    <p className="text-[#7AB8A8] mt-3 font-medium">{stat.label}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 福利厚生セクション */}
      {/* ============================================ */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-[#5B9A89] to-[#2D5A4A] shadow-2xl">
                  <div className="absolute inset-0 flex items-center justify-center text-white text-center p-8">
                    <div>
                      <div className="flex justify-center mb-6">
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 4, repeat: Infinity }}
                        >
                          <Home className="w-24 h-24 opacity-80" />
                        </motion.div>
                      </div>
                      <p className="text-2xl font-bold">週休二日、オンコールなし</p>
                      <p className="mt-2 opacity-80">プライベートとの両立を実現</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="space-y-8">
                <div>
                  <span className="inline-block text-[#5B9A89] font-bold tracking-widest text-sm mb-4">WELFARE</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#2D5A4A] leading-tight">
                    ライフステージが変わっても、<br />
                    <span className="text-[#5B9A89]">安心して働き続けられる仕組み</span>
                  </h2>
                </div>

                <div className="space-y-6">
                  {[
                    { icon: Clock, title: "子育てや介護をしながら、時短勤務", desc: "育児または介護による短時間勤務が可能です。子育て中のスタッフも多いため、希望には柔軟に対応しています。" },
                    { icon: GraduationCap, title: "スキルアップ・キャリアアップ支援", desc: "書籍購入や教育受講、資格取得はクリニックで費用の負担や業務の調整を行っています。" },
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 8 }}
                      className="flex gap-5 p-6 rounded-2xl bg-[#E8F4F0]/50 border border-[#5B9A89]/10"
                    >
                      <div className="w-14 h-14 rounded-xl bg-[#2D5A4A] flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#2D5A4A] mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  {["週休2日", "記念日休暇", "社食あり", "育児支援", "研修費補助"].map((tag, idx) => (
                    <span key={idx} className="px-4 py-2 bg-[#E8F4F0] text-[#2D5A4A] rounded-full text-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* スタッフインタビューセクション */}
      {/* ============================================ */}
      <section id="staff" className="py-32 bg-gradient-to-b from-white to-[#E8F4F0]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="inline-block text-[#5B9A89] font-bold tracking-widest text-sm mb-4">STAFF INTERVIEW</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D5A4A]">スタッフの声</h2>
            </div>
            <Link href="#" className="group flex items-center gap-2 text-[#2D5A4A] font-bold hover:text-[#5B9A89] transition-colors">
              すべてのインタビューを見る
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { role: "看護師", subRole: "内勤・往診同行業務", quote: "「患者様の人生そのものに寄り添う看護がしたかった。ここではそれが実現できています」", year: "2023年入社", gradient: "from-pink-400 to-rose-500" },
              { role: "アシスタント兼ドライバー", subRole: "訪問診療サポート", quote: "「医療チームの一員として患者様を支えられる喜びを感じています。未経験でも成長できる環境です」", year: "2022年入社", gradient: "from-blue-400 to-indigo-500" },
              { role: "医療事務", subRole: "クリニック運営サポート", quote: "「事務職でも患者様のために貢献できる実感があります。DXで業務改善にも参加できます」", year: "2021年入社", gradient: "from-emerald-400 to-teal-500" },
            ].map((staff, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.15}>
                <motion.div
                  whileHover={{ y: -12 }}
                  className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-lg"
                >
                  <div className={`aspect-[3/4] bg-gradient-to-br ${staff.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Users className="w-32 h-32 text-white/30" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                      <p className="text-white text-sm font-medium opacity-80">{staff.subRole}</p>
                      <p className="text-white text-xl font-bold">{staff.role}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 leading-relaxed mb-4 text-sm">{staff.quote}</p>
                    <p className="text-xs text-gray-400">{staff.year}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FAQセクション */}
      {/* ============================================ */}
      <section id="faq" className="py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#5B9A89] font-bold tracking-widest text-sm mb-4">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D5A4A]">よくある質問</h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-8">
              {[
                { q: "訪問診療の経験がなくても応募できますか？", a: "はい、可能です。入社後は先輩スタッフが丁寧に指導しますのでご安心ください。未経験から活躍しているスタッフも多数います。研修制度も充実しています。" },
                { q: "オンコールはありますか？", a: "基本的にオンコールはありません。職種や雇用形態によって異なりますが、希望を考慮して決定します。ワークライフバランスを重視した体制を整えています。" },
                { q: "車の運転は必須ですか？", a: "はい、訪問診療のため社用車での移動があります。運転免許（AT限定可）が必要です。運転に不安がある方は、同行期間を長めに設定することも可能です。" },
                { q: "子育て中でも働けますか？", a: "もちろんです。スタッフの約80%が子育て中です。時短勤務制度や急な休みへの柔軟な対応など、子育てと両立しやすい環境を整えています。" },
                { q: "見学や相談は可能ですか？", a: "往診現場の事前見学も可能です。応募の前に、お気軽にご相談ください。実際の雰囲気を感じていただいた上でご検討いただければと思います。" },
              ].map((faq, idx) => (
                <FAQItem key={idx} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================ */}
      {/* CTAセクション */}
      {/* ============================================ */}
      <section id="entry" className="py-32 bg-gradient-to-br from-[#2D5A4A] to-[#1e3d32] text-white relative overflow-hidden">
        {/* 装飾 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-white blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <AnimatedSection>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="space-y-10"
            >
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                私たちと一緒に、<br />
                地域医療を支えませんか？
              </h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
                見学やカジュアル面談も随時受け付けています。<br />
                まずはお気軽にお問い合わせください。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link
                  href="#"
                  className="group inline-flex items-center justify-center gap-3 bg-white text-[#2D5A4A] px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                >
                  募集要項を見る
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="#"
                  className="inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
                >
                  <Mail className="w-5 h-5" />
                  お問い合わせ
                </Link>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================ */}
      {/* フッター */}
      {/* ============================================ */}
      <footer className="bg-[#1a1a1a] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2 space-y-6">
              <Link href="/" className="flex items-center gap-2">
                <Leaf className="w-8 h-8 text-[#5B9A89]" />
                <span className="font-bold text-2xl">ALTRUROOTS</span>
              </Link>
              <p className="text-gray-400 leading-relaxed">
                医療法人社団 ALTRUROOTS<br />
                〒000-0000<br />
                東京都XX区XX 1-2-3
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5B9A89] transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5B9A89] transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5B9A89] transition-colors">
                  <MapPin className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-lg">Menu</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors">サービス紹介</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">私たちについて</a></li>
                <li><a href="#benefits" className="hover:text-white transition-colors">働く魅力</a></li>
                <li><a href="#data" className="hover:text-white transition-colors">数字で見る</a></li>
                <li><a href="#staff" className="hover:text-white transition-colors">スタッフの声</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">よくある質問</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-lg">Legal</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">プライバシーポリシー</a></li>
                <li><a href="#" className="hover:text-white transition-colors">特定商取引法に基づく表記</a></li>
                <li><a href="#" className="hover:text-white transition-colors">サイトマップ</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} ALTRUROOTS All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
