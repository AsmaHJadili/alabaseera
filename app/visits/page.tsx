import Link from "next/link";
import { Camera, Target, Sparkles } from "lucide-react";

export default function VisitsPage() {
  // بيانات زيارات على بصيرة
  const visits = [
    {
      id: 1,
      title: "زيارة المركز الثقافي الإسلامي",
      image: "/images/image1.jpg",
      desc: "زيارة ميدانية هادفة لتعزيز التواصل العلمي والدعوي مع المؤسسات والمراكز التعليمية المجاورة.",
      goal: "مد جسور التعاون المشترك وتبادل الخبرات الدعوية والتربوية.",
      highlights: "حوار مفتوح مع نخبة من المشايخ، والاطلاع على أبرز البرامج والمكتبات التخصصية.",
      path: "/visits/1",
    },
    {
      id: 2,
      title: "الجولة العلمية الميدانية للطلاب",
      image: "/images/image1.jpg",
      desc: "رحلة علمية ترفيهية تجمع طلاب المسارات لتعزيز الروابط الأخوية وتطبيق جانب من المهارات المكتسبة.",
      goal: "ترسيخ روح الفريق الواحد وبناء بيئة إيمانية واجتماعية متكاملة.",
      highlights: "جلسات ذكر ومذاكرة علمية جماعية، ومسابقة ثقافية تفاعلية في الهواء الطلق.",
      path: "/visits/2",
    },
    {
      id: 3,
      title: "زيارة الرموز العلمية والدعوية",
      image: "/images/image1.jpg",
      desc: "لقاء خاص ومبارك لوفد البرنامج مع ثلة من العلماء الأجلاء للاستفادة من توجيهاتهم.",
      goal: "الاستزادة من العلم والخبرة والتتلمذ المباشر على أيدي العلماء الكبار.",
      highlights: "استماع مطول لنصائح تربوية وعلمية قيمة، وتقديم درع التكريم تقديراً لجهودهم.",
      path: "/visits/3",
    },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#2D3748]">
      
      {/* 1. قسم البطل (Hero Section) */}
      <section className="relative py-20 md:py-28 px-6 text-center bg-gradient-to-b from-emerald-800 to-emerald-900 text-white overflow-hidden shadow-sm">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-emerald-700/80 text-emerald-100 text-sm font-semibold px-4 py-1.5 rounded-full border border-emerald-600">
            توثيق ميداني وجولات مباركة
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mt-10">
            زيارات على بصيرة
          </h1>
          <p className="text-lg md:text-xl text-emerald-50/90 max-w-2xl mx-auto leading-relaxed">
            استعرض معنا أبرز الجولات والزيارات الميدانية التي تنظمها المنصة لتعزيز التواصل وبناء جسور العلم والدعوة.
          </p>
        </div>
      </section>

      {/* 2. شبكة بطاقات الزيارات */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-14 space-y-3">
          <h2 className="text-3xl font-bold text-emerald-900">سجل الزيارات والجولات</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            محطات ميدانية وثائقية تروي قصة البناء والتواصل المستمر.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visits.map((visit) => (
            <div
              key={visit.id}
              className="bg-white border border-emerald-100/80 rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex flex-col overflow-hidden text-right group"
            >
              {/* الصورة */}
              <div className="relative h-52 overflow-hidden bg-emerald-50">
                <img
                  src={visit.image}
                  alt={visit.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 to-transparent"></div>
              </div>

              {/* المحتوى */}
              <div className="p-6 flex flex-col flex-grow space-y-4">
                <h3 className="text-2xl font-bold text-emerald-900 group-hover:text-emerald-700 transition">
                  {visit.title}
                </h3>

                {/* وصف الزيارة */}
                <p className="text-gray-600 leading-relaxed text-sm">
                  {visit.desc}
                </p>

                {/* الهدف */}
                <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-100/60 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-900 font-semibold text-xs">
                    <Target className="w-4 h-4 text-emerald-700" />
                    <span>الهدف من الزيارة:</span>
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    {visit.goal}
                  </p>
                </div>

                {/* أبرز اللحظات */}
                <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-100/60 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-900 font-semibold text-xs">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>أبرز اللحظات:</span>
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    {visit.highlights}
                  </p>
                </div>

                {/* التفاصيل */}
                <div className="pt-4 mt-auto border-t border-gray-100">
                  <Link
                    href={visit.path}
                    className="inline-flex items-center gap-2 text-emerald-800 font-bold text-sm hover:text-emerald-950 transition duration-200"
                  >
                    <span>التفاصيل</span>
                    <span>←</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. قسم تواصل */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto w-full mb-12">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-10 rounded-2xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">ترغب في اقتراح وجهة لزياراتنا القادمة؟</h2>
          <p className="text-emerald-100/90 mb-8 max-w-lg mx-auto">
            نرحب دائماً باقتراحاتكم ومبادراتكم لتوسيع نطاق الجولات والزيارات العلمية والميدانية.
          </p>
          <Link
            href="/clubs"
            className="inline-block bg-[#D4AF37] text-emerald-950 font-bold px-8 py-3.5 rounded-xl shadow hover:bg-[#c4a133] transition duration-300"
          >
            تواصل معنا
          </Link>
        </div>
      </section>

    </main>
  );
}