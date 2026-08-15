import Link from "next/link";
import { Eye, Target, BookOpen, Shield, Lightbulb } from "lucide-react";

export default function About() {
  // أهداف البرنامج
  const goals = [
    { id: 1, title: "التأصيل العلمي", desc: "ترسيخ العلوم الشرعية وفق منهج راسخ وأصيل.", icon: <BookOpen className="w-6 h-6 text-emerald-700" /> },
    { id: 2, title: "البناء الفكري", desc: "تحصين العقول والشباب ضد التيارات والشبهات الفكرية.", icon: <Shield className="w-6 h-6 text-emerald-700" /> },
    { id: 3, title: "المهارات الدعوية", desc: "إعداد كوادر قادرة على تبليغ الدعوة بحكمة ومهارة.", icon: <Lightbulb className="w-6 h-6 text-emerald-700" /> },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#2D3748]">
      
      {/* 1. قسم البطل (Hero Section) - تدرج أخضر فاتح وناعم ومريح للعين */}
      <section className="relative py-20 md:py-28 px-6 text-center bg-gradient-to-b from-emerald-800 to-emerald-900 text-white overflow-hidden shadow-sm">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-emerald-700/80 text-emerald-100 text-sm font-semibold px-4 py-1.5 rounded-full border border-emerald-600">
            تعرف علينا عن قُرب
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mt-10">
            عن برنامج على بصيرة
          </h1>
          <p className="text-lg md:text-xl text-emerald-50/90 max-w-2xl mx-auto leading-relaxed">
            منصة دعوية وعلمية تسعى لنشر النور والعلم الشرعي الأصيل بأسلوب عصري يلامس القلوب والعقول.
          </p>
        </div>
      </section>

      {/* 2. ما هو البرنامج؟ - خلفية بيضاء نقية مع نصوص واضحة */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-right">
            <h2 className="text-3xl font-bold text-emerald-900">ما هو البرنامج؟</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              هو برنامج إسلامي دعوي متكامل، يجمع بين تأصيل طالب العلم شرعياً وبناء وفهمه الفكري، أُسس ليكون حاضنة لكل باحث عن الحقيقة والنور، مستنداً إلى أصول كتاب الله وسنة رسوله صلى الله عليه وسلم بفهم السلف الصالح.
            </p>
          </div>
          <div className="relative group overflow-hidden rounded-2xl shadow-md border border-emerald-100 bg-white">
            <img 
              src="/images/image1.jpg" 
              alt="عن البرنامج" 
              className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500 ease-in-out"
            />
            <div className="absolute inset-0 bg-emerald-950/5 group-hover:bg-transparent transition duration-300"></div>
          </div>
        </div>
      </section>

      {/* 3. القسم الثالث: الرؤية والرسالة - خلفية فاتحة ونقية مع إطارات ناعمة */}
      <section className="py-20 px-6 bg-emerald-50/40 border-y border-emerald-100/60">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* بطاقة الرؤية */}
          <div className="relative bg-white p-8 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-md transition duration-300 text-right overflow-hidden group">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#D4AF37]"></div>
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-6 text-emerald-800 group-hover:scale-110 transition duration-300">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-emerald-900 mb-3">رؤيتنا</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              الريادة في صناعة وعي إسلامي أصيل، وإعداد جيل من الدعاة وطلبة العلم المؤهلين لحمل الأمانة ونشر الهدى.
            </p>
          </div>

          {/* بطاقة الرسالة */}
          <div className="relative bg-white p-8 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-md transition duration-300 text-right overflow-hidden group">
            <div className="absolute top-0 right-0 w-2 h-full bg-emerald-700"></div>
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-6 text-emerald-800 group-hover:scale-110 transition duration-300">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-emerald-900 mb-3">رسالتنا</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              تقديم محتوى شرعي رصين ومرتكزات فكرية متينة بأساليب متطورة، تسهم في بناء الشخصية المسلمة المتوازنة والقادرة على التفاعل الإيجابي مع قضايا العصر.
            </p>
          </div>

        </div>
      </section>

      {/* 4. كيف بدأ البرنامج؟ */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-right">
        <h2 className="text-3xl font-bold text-emerald-900 mb-6 text-center">كيف بدأ البرنامج؟</h2>
        <div className="bg-white p-8 md:p-12 rounded-2xl border border-emerald-100 shadow-sm space-y-4">
          <p className="text-gray-600 text-lg leading-relaxed">
            انطلقت الفكرة استجابة للحاجة الملحة في الواقع المعاصر لوجود مظلة علمية ودعوية تجمع الشباب الباحث عن العلم النافع. بدأت المسيرة بمجموعة مباركة من اللقاءات والحلقات المصغرة، وتطورت شيئاً فشيئاً لتصبح منصة رقمية متكاملة تضم مسارات وبرامج متعددة تخدم آلاف المستفيدين.
          </p>
        </div>
      </section>

      {/* 5. أهداف البرنامج (Cards) - خلفية أخضر فاتح مريح بدلاً من الداكن الثقيل */}
      <section className="py-20 px-6 bg-emerald-50/70 border-y border-emerald-100/60">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-emerald-900 mb-3">أهداف البرنامج</h2>
          <p className="text-gray-600">نسعى لتحقيق غايات كبرى تنهض بالفرد والمجتمع</p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className="bg-white border border-emerald-100/80 p-8 rounded-2xl text-right shadow-sm hover:shadow-md transform hover:-translate-y-1 transition duration-300"
            >
              <div className="text-4xl mb-4 p-3 bg-emerald-50 w-fit rounded-xl shadow-sm">
                {goal.icon}
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-3">{goal.title}</h3>
              <p className="text-gray-600 leading-relaxed">{goal.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. لمن البرنامج؟ & منهجية البرنامج */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-2xl border border-emerald-100 shadow-sm text-right space-y-4">
          <h3 className="text-2xl font-bold text-emerald-900">لمن هذا البرنامج؟</h3>
          <ul className="space-y-3 text-gray-600 list-disc list-inside leading-relaxed">
            <li>لكل طالب علم شرعي يرغب في التأصيل والمنهجية.</li>
            <li>للشباب الراغبين في تحصين عقولهم ضد الشبهات.</li>
            <li>للمهتمين بالعمل الدعوي وتطوير مهاراتهم فيه.</li>
            <li>لكل باحث عن الحقيقة والنور والإيمان السليم.</li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-emerald-100 shadow-sm text-right space-y-4">
          <h3 className="text-2xl font-bold text-emerald-900">منهجية البرنامج</h3>
          <p className="text-gray-600 text-lg leading-relaxed">
            نعتمد في منهجيتنا على الوسطية والاعتدال، والربط المحكم بين النصوص الشرعية والواقع المعاصر، مع التركيز على التلقي عن أهله المعتبرين، وتوظيف الأدوات التقنية والحديثة لتسهيل إيصال المعلومة وتثبيتها.
          </p>
        </div>
      </section>

      {/* 7. CTA (دعوة للانضمام) - تدرج أخضر هادئ وواضح مع زر ذهبي بارز */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto w-full mb-12">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-10 rounded-2xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">هل أنت مستعد لبدء الرحلة معنا؟</h2>
          <p className="text-emerald-100/90 mb-8 max-w-lg mx-auto">
            انضم الآن إلى مساراتنا وبرامجنا الدعوية وابدأ أول خطواتك نحو العلم النافع.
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