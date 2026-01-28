import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Heart, Users, Calendar, Activity, HelpCircle, ChevronRight, Mail, Phone, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gray-50">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl text-teal-600">ALTRUROOTS</div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#mission" className="hover:text-teal-600 transition">私たちについて</a>
            <a href="#benefits" className="hover:text-teal-600 transition">働くメリット</a>
            <a href="#staff" className="hover:text-teal-600 transition">スタッフの声</a>
            <a href="#faq" className="hover:text-teal-600 transition">よくある質問</a>
            <Link href="#" className="bg-teal-600 text-white px-5 py-2.5 rounded-full hover:bg-teal-700 transition">
              エントリー
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Placeholder for Hero background or abstract shapes */}
          <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-teal-50 to-transparent rounded-bl-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide">
              RECRUITING 2026
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
              その人らしい暮らしを、<br />
              <span className="text-teal-600">医療でそっと支える。</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              私たちは患者さん一人ひとりの「自分の場所」で過ごしたいという思いを大切にします。
              地域で安心して生活できる在宅医療の基盤を一緒に作りませんか？
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="#entry" className="flex items-center gap-2 bg-teal-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-teal-700 transition transform hover:-translate-y-0.5">
                採用にエントリーする <ArrowRight size={20} />
              </Link>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-gray-200">
            {/* Placeholder Image */}
            <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-200">
              <span className="text-xl">Hero Image Placeholder</span>
            </div>
            {/* <Image src="/hero.jpg" alt="Team" fill className="object-cover" /> */}
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section id="mission" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            一人ひとりの意思を尊重し、<br />
            <span className="relative inline-block mt-2">
              「生きる力」を支える
              <span className="absolute bottom-1 left-0 w-full h-3 bg-teal-200/50 -z-10"></span>
            </span>
          </h2>
          <p className="text-lg text-gray-600 leading-loose">
            障害や病気を抱えていても、住み慣れた地域や自分の家で暮らしたい。<br />
            そんな当たり前の願いを叶えるために、私たちは医療・介護の枠を超えてサポートします。<br />
            スタッフ一人ひとりの「思い」や「志」も尊重し、<br />
            やりがいを持って働ける環境づくりにも力を入れています。
          </p>
        </div>
      </section>

      {/* 3 Benefits / Features */}
      <section id="benefits" className="py-20 bg-teal-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-teal-600 font-bold tracking-wider uppercase text-sm">Our Culture</span>
            <h2 className="text-3xl font-bold mt-2 text-gray-900">ALTRUROOTSで働く3つの魅力</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Heart size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">幅広い世代を支える</h3>
              <p className="text-gray-600 leading-relaxed">
                赤ちゃんからご高齢の方まで、幅広い世代の患者様への訪問診療を行っています。多様なケースに関わることで、医療者としての視野が広がります。
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Activity size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">業務DXと効率化</h3>
              <p className="text-gray-600 leading-relaxed">
                ITツールを積極的に導入し、事務作業を効率化。「患者様と向き合う時間」を最大化するための仕組みづくりを現場から提案できます。
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">ワークライフバランス</h3>
              <p className="text-gray-600 leading-relaxed">
                残業はほぼありません。オンコール体制の整備や、チームでの情報共有により、プライベートも大切にしながら働ける環境です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-teal-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-teal-800">
            <div className="p-4">
              <div className="text-4xl md:text-5xl font-bold mb-2">15<span className="text-2xl ml-1">名</span></div>
              <div className="text-teal-200 text-sm">スタッフ数</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-5xl font-bold mb-2">80<span className="text-2xl ml-1">%</span></div>
              <div className="text-teal-200 text-sm">子育て中のスタッフ</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-5xl font-bold mb-2">10<span className="text-2xl ml-1">h</span></div>
              <div className="text-teal-200 text-sm">月平均残業時間</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-5xl font-bold mb-2">100<span className="text-2xl ml-1">%</span></div>
              <div className="text-teal-200 text-sm">有給取得率</div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Interviews (Placeholder Logic) */}
      <section id="staff" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-teal-600 font-bold tracking-wider uppercase text-sm">Interviews</span>
              <h2 className="text-3xl font-bold mt-2 text-gray-900">スタッフの声</h2>
            </div>
            <Link href="#" className="hidden md:flex items-center gap-1 text-teal-600 font-semibold hover:gap-2 transition-all">
              すべてのインタビューを見る <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 bg-gray-200">
                  {/* Placeholder */}
                  <div className="absolute inset-0 bg-gray-300 flex items-center justify-center text-gray-500">Staff Image</div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-bold text-teal-600 uppercase tracking-widest">Nurse</div>
                  <h3 className="text-lg font-bold group-hover:text-teal-600 transition">「患者様の人生そのものに寄り添う看護がしたかった」</h3>
                  <p className="text-sm text-gray-500">2023年入社 / 看護師</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Environment / Welfare */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative rounded-3xl overflow-hidden h-[400px] shadow-lg bg-white">
            {/* Placeholder */}
            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400">Environment Image</div>
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              ライフステージが変わっても、<br />
              <span className="text-teal-600">安心して働き続けられる仕組み。</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              子育てや介護など、ライフステージの変化に合わせて働き方を柔軟に変えられる制度を整えています。
              時短勤務や週休3日制の相談も可能。キャリアを諦めることなく、長く活躍できる環境です。
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-teal-500 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">週休2日（土日祝休み）※シフトによる</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-teal-500 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">時短勤務制度・産育休取得実績あり</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-teal-500 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">資格取得支援制度・研修費補助</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">よくある質問</h2>
          </div>
          <div className="space-y-6">
            {[
              { q: "訪問診療の経験がなくても大丈夫ですか？", a: "はい、大丈夫です。入社後は先輩スタッフが同行し、丁寧に指導しますのでご安心ください。" },
              { q: "オンコールはどのくらいの頻度ですか？", a: "職種や雇用形態によりますが、希望を考慮して決定します。オンコールなしの働き方も可能です。" },
              { q: "車での移動はありますか？", a: "はい、基本的には社用車での移動となります。運転免許（AT限定可）が必須となります。" },
            ].map((faq, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl p-6 hover:border-teal-200 transition bg-gray-50/50">
                <h3 className="font-bold text-lg mb-3 flex items-start gap-3">
                  <HelpCircle className="text-teal-500 mt-1 flex-shrink-0" size={20} />
                  {faq.q}
                </h3>
                <p className="text-gray-600 pl-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <footer className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="bg-teal-700 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden mb-20">
            <div className="relative z-10 space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold">私たちと一緒に働きませんか？</h2>
              <p className="text-teal-100 text-lg max-w-2xl mx-auto">
                見学やカジュアル面談も随時受け付けています。<br />
                まずはお気軽にお問い合わせください。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="#" className="bg-white text-teal-800 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition">
                  募集要項を見る
                </Link>
                <Link href="#" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition">
                  お問い合わせ・見学申込
                </Link>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-12 border-t border-gray-800 pt-16">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="font-bold text-2xl text-teal-500">ALTRUROOTS</div>
              <p className="text-gray-400 leading-loose">
                医療法人社団 ALTRUROOTS<br />
                〒000-0000<br />
                東京都XX区XX 1-2-3<br />
              </p>
              <div className="flex gap-4 text-gray-400">
                <span className="hover:text-white cursor-pointer"><Mail size={20} /></span>
                <span className="hover:text-white cursor-pointer"><Phone size={20} /></span>
                <span className="hover:text-white cursor-pointer"><MapPin size={20} /></span>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6">Menu</h4>
              <ul className="space-y-4 text-gray-400">
                <li><Link href="#mission" className="hover:text-white transition">私たちについて</Link></li>
                <li><Link href="#benefits" className="hover:text-white transition">働くメリット</Link></li>
                <li><Link href="#staff" className="hover:text-white transition">スタッフの声</Link></li>
                <li><Link href="#faq" className="hover:text-white transition">よくある質問</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-gray-400">
                <li><Link href="#" className="hover:text-white transition">プライバシーポリシー</Link></li>
                <li><Link href="#" className="hover:text-white transition">サイトマップ</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-16 text-center text-gray-600 text-sm">
            © {new Date().getFullYear()} ALTRUROOTS All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
