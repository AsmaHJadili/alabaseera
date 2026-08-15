import Link from "next/link";
import { BookOpen, Compass, Globe, HeartHandshake } from "lucide-react";

export default function TracksPage() {
  // بيانات المسارات العلمية المطلوبة
  const tracks = [
    {
      id: 1,
      title: "مساق العقيدة",
      desc: "ترسيخ أركان الإيمان وتصحيح المفاهيم العقدية وفق منهج السلف الصالح، لتحصين قلب المسلم ويقينه.",
      icon: <BookOpen className="w-6 h-6 text-emerald-700" />,
      path: "/tracks/aqeedah",
    },
    {
      id: 2,
      title: "مساق الفقه",
      desc: "فهم الأحكام العملية المتعلقة بالعبادات والمعاملات بيسر ودقة، لتصحيح العبادة والتعامل اليومي.",
      icon: <Compass className="w-6 h-6 text-emerald-700" />,
      path: "/tracks/fiqh",
    },
    {
      id: 3,
      title: "مساق القضية الفلسطينية",
      desc: "ربط الناشئة والشباب بجذور قضيتهم المركزية، وفهم أبعادها التاريخية والشرعية والواقعية.",
      icon: <Globe className="w-6 h-6 text-emerald-700" />,
      path: "/tracks/palestine",
    },
    {
      id: 4,
      title: "مساق خلق المسلم",
      desc: "غرس الآداب النبوية والأخلاق الحميدة وتزكية النفوس، لتكتمل شخصية المسلم السوية والمؤثرة.",
      icon: <HeartHandshake className="w-6 h-6 text-emerald-700" />,
      path: "/tracks/ethics",
    },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#2D3748]">
      
      {/* 1. قسم البطل (Hero Section) */}
      <section className="relative py-20 md:py-28 px-6 text-center bg-gradient-to-b from-emerald-800 to-emerald-900 text-white overflow-hidden shadow-sm">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-emerald-700/80 text-emerald-100 text-sm font-semibold px-4 py-1.5 rounded-full border border-emerald-600">
            مناهج أصيلة وبناء وعي متكامل
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mt-10">
            المسارات العلمية
          </h1>
          <p className="text-lg md:text-xl text-emerald-50/90 max-w-2xl mx-auto leading-relaxed">
            استكشف مساقاتنا المصممة بعناية لبناء طالب العلم شرعياً وفكرياً ووجدانياً وفق منهجية واضحة وموثوقة.
          </p>
        </div>
      </section>

      {/* 2. شبكة البطاقات للمساقات */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-14 space-y-3">
          <h2 className="text-3xl font-bold text-emerald-900">المساقات التعليمية المتاحة</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            اختر المساق وابدأ رحلة التعلم المعرفي المنهجي خطوة بخطوة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tracks.map((track) => (
            <div
              key={track.id}
              className="bg-white border border-emerald-100/80 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between text-right group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center group-hover:scale-110 transition duration-300 shadow-sm">
                    {track.icon}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100">
                    مساق معتمد
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-emerald-900 mb-3">{track.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg mb-6">
                  {track.desc}
                </p>
              </div>

              <Link
                href={track.path}
                className="inline-flex items-center gap-2 text-emerald-800 font-bold hover:text-emerald-950 transition duration-200 mt-auto pt-4 border-t border-gray-100"
              >
                <span>تفاصيل المساق</span>
                <span>←</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. قسم دعوة للانضمام (CTA) */}
      {/* <section className="py-16 px-6 text-center max-w-4xl mx-auto w-full mb-12">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-10 rounded-2xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">هل ترغب بالانضمام لأحد المساقات؟</h2>
          <p className="text-emerald-100/90 mb-8 max-w-lg mx-auto">
            سجل معنا الآن لتبدأ رحلتك التعليمية المنظمة وتستفيد من كافة المحاضرات والمواد المتاحة.
          </p>
          <Link
            href="/clubs"
            className="inline-block bg-[#D4AF37] text-emerald-950 font-bold px-8 py-3.5 rounded-xl shadow hover:bg-[#c4a133] transition duration-300"
          >
            تواصل معنا للانضمام
          </Link>
        </div>
      </section> */}

    </main>
  );
}