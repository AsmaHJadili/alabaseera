import Link from "next/link";
import { Calendar, MapPin, ArrowLeft } from "lucide-react";

export default function ActivitiesPage() {
  // بيانات الفعاليات والأنشطة المصنفة
  const activities = [
    {
      id: 1,
      title: "لقاء تعليمي: شرح أحكام الطهارة",
      category: "لقاءات تعليمية",
      date: "الخميس، 20 أغسطس 2026",
      location: "القاعة الكبرى - منصة على بصيرة",
      desc: "لقاء علمي تفصيلي لشرح كتاب الطهارة من أبواب الفقه، مع الإجابة على أسئلة الحضور.",
      path: "/activities/1",
    },
    {
      id: 2,
      title: "نشاط لاصفي: مسابقة حافظ العصر",
      category: "الأنشطة",
      date: "السبت، 29 أغسطس 2026",
      location: "عبر بث مباشر (أونلاين)",
      desc: "مسابقة ثقافية تنافسية في حفظ المتون العلمية والأربعين النووية لجميع طلاب المسارات.",
      path: "/activities/2",
    },
    {
      id: 3,
      title: "اختبار تقييمي لمساق العقيدة",
      category: "الاختبارات",
      date: "من 1 إلى 3 سبتمبر 2026",
      location: "بوابة الاختبارات الإلكترونية",
      desc: "الاختبار النهائي النصف؛ لتقييم مدى استيعاب الطلاب لما تم دراسته في مساق العقيدة.",
      path: "/activities/3",
    },
    {
      id: 4,
      title: "فعالية خاصة: اللقاء السنوي للبرنامج",
      category: "الفعاليات الخاصة",
      date: "الجمعة، 15 سبتمبر 2026",
      location: "قاعة الاحتفالات الكبرى",
      desc: "احتفالية سنوية لتكريم الطلاب المتميزين والاحتفاء بختام الدورات والمسارات العلمية.",
      path: "/activities/4",
    },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#2D3748]">
      
      {/* 1. قسم البطل (Hero Section) */}
      <section className="relative py-20 md:py-28 px-6 text-center bg-gradient-to-b from-emerald-800 to-emerald-900 text-white overflow-hidden shadow-sm">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-emerald-700/80 text-emerald-100 text-sm font-semibold px-4 py-1.5 rounded-full border border-emerald-600">
            تابع مستجداتنا وبرامجنا الحية
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mt-10">
            الأنشطة والفعاليات
          </h1>
          <p className="text-lg md:text-xl text-emerald-50/90 max-w-2xl mx-auto leading-relaxed">
            جدول متكامل يضم لقاءاتنا التعليمية، الأنشطة المصاحبة، الاختبارات، والفعاليات الخاصة بالبرنامج.
          </p>
        </div>
      </section>

      {/* 2. شبكة بطاقات الأنشطة والفعاليات */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-14 space-y-3">
          <h2 className="text-3xl font-bold text-emerald-900">الفعاليات القادمة</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            تعرف على مواعيد وأماكن الأنشطة واللقاءات المختلفة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activities.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-emerald-100/80 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between text-right group"
            >
              <div>
                {/* التصنيف */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100">
                    {item.category}
                  </span>
                </div>

                {/* اسم النشاط */}
                <h3 className="text-2xl font-bold text-emerald-900 mb-4 group-hover:text-emerald-700 transition">
                  {item.title}
                </h3>

                {/* معلومات التاريخ والمكان */}
                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2 justify-start">
                    <span>{item.date}</span>
                    <Calendar className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div className="flex items-center gap-2 justify-start">
                    <span>{item.location}</span>
                    <MapPin className="w-4 h-4 text-emerald-700" />
                  </div>
                </div>

                {/* الوصف المختصر */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              {/* التفاصيل */}
              <div className="pt-4 border-t border-gray-100">
                <Link
                  href={item.path}
                  className="inline-flex items-center gap-2 text-emerald-800 font-bold hover:text-emerald-950 transition duration-200"
                >
                  <span>التفاصيل</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. قسم دعوة للتواصل */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto w-full mb-12">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-10 rounded-2xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">هل لديك استفسار حول أحد الأنشطة؟</h2>
          <p className="text-emerald-100/90 mb-8 max-w-lg mx-auto">
            فريق العمل جاهز للإجابة عن تساؤلاتكم ومساعدتكم في معرفة تفاصيل الفعاليات.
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