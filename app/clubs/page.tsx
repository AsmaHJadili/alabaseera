import Link from "next/link";
import { BookOpen, Camera, Award, Smile, ArrowLeft } from "lucide-react";

export default function CommitteesPage() {
  // بيانات اللجان الأربع المطلوبة
  const committees = [
    {
      id: 1,
      title: "اللجنة العلمية",
      desc: "تتولى الإشراف على إعداد المناهج الشرعية، وتنظيم الحلقات واللقاءات العلمية، ومتابعة التحصيل الأكاديمي لطلاب المسارات.",
      icon: <BookOpen className="w-6 h-6 text-emerald-700" />,
      badge: "أساس البرنامج",
      path: "/committees/scientific",
    },
    {
      id: 2,
      title: "اللجنة الإعلامية",
      desc: "مسؤولة عن توثيق الفعاليات، وإنتاج المحتوى المرئي والمسموع، وإدارة منصات التواصل الاجتماعي ونشر رسالة البرنامج.",
      icon: <Camera className="w-6 h-6 text-emerald-700" />,
      badge: "النافذة المرئية",
      path: "/committees/media",
    },
    {
      id: 3,
      title: "لجنة المواهب",
      desc: "تعمل على اكتشاف ورعاية الطاقات الإبداعية لدى الطلاب في الخطابة، الكتابة، الإلقاء، وغيرها من المهارات وتطويرها.",
      icon: <Award className="w-6 h-6 text-emerald-700" />,
      badge: "رعاية الإبداع",
      path: "/committees/talents",
    },
    {
      id: 4,
      title: "اللجنة الترفيهية والثقافية",
      desc: "تنظم الرحلات الميدانية، المسابقات الثقافية، والأنشطة اللامنهجية لخلق بيئة تواصل إيجابية ومحفزة.",
      icon: <Smile className="w-6 h-6 text-emerald-700" />,
      badge: "بيئة تفاعلية",
      path: "/committees/cultural",
    },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#2D3748]">
      
      {/* 1. قسم البطل (Hero Section) */}
      <section className="relative py-20 md:py-28 px-6 text-center bg-gradient-to-b from-emerald-800 to-emerald-900 text-white overflow-hidden shadow-sm">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-emerald-700/80 text-emerald-100 text-sm font-semibold px-4 py-1.5 rounded-full border border-emerald-600">
            هيكلية العمل المؤسسي
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mt-10">
            لجان برنامج على بصيرة
          </h1>
          <p className="text-lg md:text-xl text-emerald-50/90 max-w-2xl mx-auto leading-relaxed">
            فريق عمل متكامل ومنظم يتوزع على عدة لجان تخصصية لضمان نجاح البرامج وتحقيق الأهداف المرجوة.
          </p>
        </div>
      </section>

      {/* 2. شبكة بطاقات اللجان */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-14 space-y-3">
          <h2 className="text-3xl font-bold text-emerald-900">لجان البرنامج التخصصية</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            تعرف على اختصاصات ومهام كل لجنة من لجان البرنامج الأساسية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {committees.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-emerald-100/80 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between text-right group"
            >
              <div>
                {/* شارة التصنيف */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100">
                    {item.badge}
                  </span>
                  <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center group-hover:scale-110 transition duration-300 shadow-sm">
                    {item.icon}
                  </div>
                </div>

                {/* اسم اللجنة */}
                <h3 className="text-2xl font-bold text-emerald-900 mb-4 group-hover:text-emerald-700 transition">
                  {item.title}
                </h3>

                {/* وصف المهام */}
                <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                  {item.desc}
                </p>
              </div>

              {/* رابط التفاصيل */}
              <div className="pt-4 border-t border-gray-100">
                <Link
                  href={item.path}
                  className="inline-flex items-center gap-2 text-emerald-800 font-bold hover:text-emerald-950 transition duration-200"
                >
                  <span>مهام ومزيد تفاصيل اللجنة</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. قسم دعوة للانضمام والتطوع */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto w-full mb-12">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-10 rounded-2xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">هل ترغب في الانضمام لأحد فرق العمل؟</h2>
          <p className="text-emerald-100/90 mb-8 max-w-lg mx-auto">
            نرحب بمشاركاتكم وطاقاتكم التطوعية للعمل معنا ضمن اللجان المختلفة لإنجاح رسالة البرنامج.
          </p>
          <Link
            href="/clubs"
            className="inline-block bg-[#D4AF37] text-emerald-950 font-bold px-8 py-3.5 rounded-xl shadow hover:bg-[#c4a133] transition duration-300"
          >
            تواصل معنا للانضمام
          </Link>
        </div>
      </section>

    </main>
  );
}