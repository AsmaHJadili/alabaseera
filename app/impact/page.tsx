import Link from "next/link";
import { MapPin, Calendar, Users, BookOpen, Quote, Award } from "lucide-react";

export default function ImpactPage() {
  // إحصائيات الأثر الرئيسية
  const impactStats = [
    {
      id: 1,
      title: "3 مناطق",
      desc: "انتشار جغرافي وتغطية شاملة لتلبية احتياجات الطلاب في مختلف المحافظات.",
      icon: <MapPin className="w-8 h-8 text-emerald-700" />,
    },
    {
      id: 2,
      title: "3 فصول",
      desc: "دورات دراسية منظمة وموزعة بعناية لضمان استمرارية التحصيل العلمي.",
      icon: <BookOpen className="w-8 h-8 text-emerald-700" />,
    },
    {
      id: 3,
      title: "1500 طالب وطالبة",
      desc: "قاعدة واسعة من المستفيدين الساعين لبناء الوعي والعلم الشرعي الأصيل.",
      icon: <Users className="w-8 h-8 text-emerald-700" />,
    },
    {
      id: 4,
      title: "80 لقاءً",
      desc: "جلسات علمية وتربوية تفاعلية غطت مختلف المسارات والبرامج.",
      icon: <Calendar className="w-8 h-8 text-emerald-700" />,
    },
  ];

  // شهادات ومخرجات البرنامج
  const testimonials = [
    {
      id: 1,
      name: "أحمد عبد الله",
      role: "طالب في مساق العقيدة",
      text: "برنامج 'على بصيرة' كان بمثابة الملاذ العلمي الآمن الذي رتب أفكاري وصحح الكثير من المفاهيم لدي، وجعلني أكثر وعياً وفهماً.",
    },
    {
      id: 2,
      name: "فاطمة محمد",
      role: "طالبة في مساق القضية الفلسطينية",
      text: "اللقاءات والمحتوى المقدم أضاف لي عمقاً كبيراً في ربط العلوم الشرعية بالواقع المعاصر، وأوصي كل باحث عن الحق بالانضمام إليه.",
    },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#2D3748]">
      
      {/* 1. قسم البطل (Hero Section) */}
      <section className="relative py-20 md:py-28 px-6 text-center bg-gradient-to-b from-emerald-800 to-emerald-900 text-white overflow-hidden shadow-sm">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-emerald-700/80 text-emerald-100 text-sm font-semibold px-4 py-1.5 rounded-full border border-emerald-600">
            ثمار الجهود وبصمات النجاح
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mt-10">
            أثر برنامج على بصيرة
          </h1>
          <p className="text-lg md:text-xl text-emerald-50/90 max-w-2xl mx-auto leading-relaxed">
            نستعرض معكم بالأرقام والشواهد حصاد مسيرتنا العلمية والدعوية في بناء الوعي وترسيخ الأصول.
          </p>
        </div>
      </section>

      {/* 2. قسم الإحصائيات الأربع الكبرى */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-14 space-y-3">
          <h2 className="text-3xl font-bold text-emerald-900">أثرنا بالأرقام</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            مؤشرات واضحة تعكس حجم الإنجاز والانتشار بفضل الله ثم بجهود الشركاء والطلاب.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impactStats.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-emerald-100/80 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 text-right flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-3xl font-bold text-emerald-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. قسم شهادات المشاركين والمستفيدين */}
      <section className="py-20 px-6 bg-emerald-50/40 border-y border-emerald-100/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <h2 className="text-3xl font-bold text-emerald-900">شهادات من أثر البرنامج</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              نماذج حية من انطباعات وصدى البرنامج لدى الطلاب والمستفيدين.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-white border border-emerald-100/80 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 text-right flex flex-col justify-between relative group"
              >
                <div className="absolute top-6 left-6 text-emerald-200">
                  <Quote className="w-10 h-10" />
                </div>
                <p className="text-gray-700 leading-relaxed text-lg mb-6 relative z-10">
                  {test.text}
                </p>
                <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
                    <Award className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-900">{test.name}</h4>
                    <span className="text-xs text-gray-500">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. قسم دعوة للانضمام */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto w-full my-12">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-10 rounded-2xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">كن جزءاً من قصة نجاحنا القادمة</h2>
          <p className="text-emerald-100/90 mb-8 max-w-lg mx-auto">
            انضم إلى مساراتنا وبرامجنا لتترك أثراً وتساهم في بناء الوعي الراسخ.
          </p>
          <Link
            href="/visits"
            className="inline-block bg-[#D4AF37] text-emerald-950 font-bold px-8 py-3.5 rounded-xl shadow hover:bg-[#c4a133] transition duration-300"
          >
            استكشف المسارات الآن
          </Link>
        </div>
      </section>

    </main>
  );
}