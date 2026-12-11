import { useState, type ReactNode } from "react";

type Language = "en" | "ar";

const copy = {
  en: {
    nav: ["Services", "Offer", "Gallery", "Contact"],
    badge: "All makes. All models. One trusted garage.",
    title: "Precision care for",
    titleAccent: "every car.",
    intro: "Complete repair, bodywork, diagnostics and maintenance by experienced technicians in Doha’s Industrial Area.",
    call: "Call 7761 9945",
    whatsapp: "WhatsApp us",
    location: "Gate 205 · Street 16 · Sanayya",
    servicesTag: "What we do",
    servicesTitle: "Complete automotive care",
    servicesIntro: "From a quick checkup to a complete rebuild, we keep your car safe, reliable and ready for the road.",
    services: [
      ["Denting & Painting", "Panel repair, refinishing and professional paintwork."],
      ["Mechanical Repair", "Complete engine, suspension and general mechanical work."],
      ["AC & Electrical", "AC gas filling, cooling repair and electrical diagnostics."],
      ["Auto & Manual Gear", "Inspection, repair and service for all transmissions."],
      ["Computer Checkup", "Modern diagnostics to identify faults accurately."],
      ["Scrap Items Sale", "A wide selection of tested used car parts and components."],
    ],
    offerTag: "Limited offer",
    offerTitle: "Saloon car full checkup",
    offerText: "A practical care package covering essential checks to help you drive with confidence.",
    offerItems: ["AC gas filling", "Computer checkup", "Full car inspection"],
    package: "PACKAGE",
    book: "Book this package",
    galleryTag: "Inside the garage",
    galleryTitle: "Real work. Real results.",
    galleryText: "A look at our bodywork, mechanical repairs and extensive spare-parts inventory.",
    contactTag: "Visit or contact us",
    contactTitle: "Your local all-car specialist",
    contactText: "All cars complete repair and services available, including denting and painting. Speak with our team today.",
    address: "New London Garage\nGate 205, Street 16\nIndustrial Area, Doha, Qatar",
    phoneLabel: "Mobile & WhatsApp",
    emailLabel: "Email",
    addressLabel: "Workshop",
    directions: "Get directions",
    footerText: "Complete car repair, service & scrap items",
    rights: "New London Garage. All rights reserved.",
    developed: "Website by @Xenosys Qatar",
  },
  ar: {
    nav: ["الخدمات", "العرض", "المعرض", "اتصل بنا"],
    badge: "جميع أنواع وموديلات السيارات في كراج واحد موثوق",
    title: "عناية دقيقة",
    titleAccent: "لكل سيارة.",
    intro: "إصلاح شامل، سمكرة ودهان، فحص وصيانة على أيدي فنيين ذوي خبرة في المنطقة الصناعية بالدوحة.",
    call: "اتصل 7761 9945",
    whatsapp: "تواصل عبر واتساب",
    location: "بوابة 205 · شارع 16 · الصناعية",
    servicesTag: "خدماتنا",
    servicesTitle: "عناية متكاملة بالسيارات",
    servicesIntro: "من الفحص السريع إلى الإصلاح الكامل، نحافظ على سيارتك آمنة وموثوقة وجاهزة للطريق.",
    services: [
      ["السمكرة والدهان", "إصلاح الهيكل والطلاء الاحترافي للسيارات."],
      ["الإصلاح الميكانيكي", "إصلاح المحرك والتعليق وجميع الأعمال الميكانيكية."],
      ["التكييف والكهرباء", "تعبئة غاز المكيف وإصلاح التبريد وفحص الكهرباء."],
      ["الجير العادي والأوتوماتيك", "فحص وإصلاح وصيانة جميع نواقل الحركة."],
      ["فحص الكمبيوتر", "تشخيص حديث ودقيق لأعطال السيارة."],
      ["بيع قطع السكراب", "تشكيلة كبيرة من قطع غيار السيارات المستعملة."],
    ],
    offerTag: "عرض لفترة محدودة",
    offerTitle: "فحص شامل لسيارة الصالون",
    offerText: "باقة عملية تشمل الفحوصات الأساسية لتقود سيارتك بثقة.",
    offerItems: ["تعبئة غاز المكيف", "فحص الكمبيوتر", "فحص كامل للسيارة"],
    package: "الباقة",
    book: "احجز هذه الباقة",
    galleryTag: "من داخل الكراج",
    galleryTitle: "عمل حقيقي. نتائج حقيقية.",
    galleryText: "شاهد أعمال السمكرة والإصلاح الميكانيكي ومخزون قطع الغيار.",
    contactTag: "زورونا أو تواصلوا معنا",
    contactTitle: "المتخصص المحلي لجميع السيارات",
    contactText: "نوفر إصلاح وصيانة متكاملة لجميع السيارات، بما في ذلك السمكرة والدهان. تواصل مع فريقنا اليوم.",
    address: "كراج نيو لندن\nبوابة 205، شارع 16\nالمنطقة الصناعية، الدوحة، قطر",
    phoneLabel: "الجوال والواتساب",
    emailLabel: "البريد الإلكتروني",
    addressLabel: "الكراج",
    directions: "الحصول على الاتجاهات",
    footerText: "إصلاح وصيانة السيارات وبيع قطع السكراب",
    rights: "كراج نيو لندن. جميع الحقوق محفوظة.",
    developed: "تصميم الموقع بواسطة @Xenosys Qatar",
  },
};

const gallery = [
  ["workshop-01.png", "Professional vehicle painting"],
  ["workshop-02.png", "Complete bodywork preparation"],
  ["workshop-03.png", "Denting and refinishing"],
  ["workshop-04.png", "New London Garage"],
  ["workshop-05.png", "Used automotive components"],
  ["workshop-06.png", "Scrap parts inventory"],
  ["workshop-07.png", "Wide selection of car parts"],
  ["workshop-10.png", "Engine rebuild work"],
  ["workshop-12.png", "Engine and gearbox service"],
  ["workshop-13.png", "Mechanical engine repair"],
];

const serviceIcons = [
  <path d="M4 16v3h3l9-9-3-3-9 9Zm11-11 3 3 2-2-3-3-2 2Z" />,
  <path d="M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8M2 12h4m12 0h4M4.9 19.1l2.8-2.8m8.6-8.6 2.8-2.8M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" />,
  <path d="M8 3v5m8-5v5M6 8h12v5a6 6 0 0 1-12 0V8Zm6 11v3" />,
  <path d="m7 7 10 10M7 17 17 7M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />,
  <path d="M4 5h16v12H4V5Zm4 16h8m-4-4v4M8 9h2v4H8V9Zm6-2h2v6h-2V7Z" />,
  <path d="M4 7h16M6 7l1 13h10l1-13M9 7V4h6v3m-6 4v5m6-5v5" />,
];

function Icon({ children, className = "h-6 w-6" }: { children: ReactNode; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];
  const isArabic = language === "ar";

  return (
    <div className="min-h-screen bg-[#f3f1ec] text-[#171918]" dir={isArabic ? "rtl" : "ltr"}>
      <div className="bg-[#ef5b2a] px-5 py-2.5 text-center text-xs font-extrabold uppercase tracking-[0.18em] text-white"><span dir="ltr">CR 201799</span></div>

      <header className="absolute left-0 right-0 top-9 z-30 border-b border-white/15 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="New London Garage home">
            <span className="grid h-11 w-11 place-items-center bg-[#ef5b2a] text-xl font-black italic">NL</span>
            <span><strong className="block text-base font-black uppercase leading-none tracking-wide">New London</strong><span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.25em] text-white/65">Garage & Scrap</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-bold lg:flex">
            {t.nav.map((item, i) => <a key={item} href={["#services", "#offer", "#gallery", "#contact"][i]} className="transition-colors hover:text-[#ff7748]">{item}</a>)}
          </nav>
          <button type="button" onClick={() => setLanguage(isArabic ? "en" : "ar")} className="rounded-full border border-white/30 px-4 py-2 text-xs font-black transition hover:border-white hover:bg-white hover:text-black" aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}>
            {isArabic ? "ENGLISH" : "العربية"}
          </button>
        </div>
      </header>

      <main>
        <section className="relative flex min-h-[760px] items-end overflow-hidden bg-[#121413] text-white lg:min-h-[820px] lg:items-center">
          <img src="/images/workshop-03.png" alt="Car being professionally repaired at New London Garage" className="absolute inset-0 h-full w-full object-cover object-center opacity-65" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,14,13,.95)_0%,rgba(12,14,13,.7)_45%,rgba(12,14,13,.2)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(12,14,13,.8)_0%,transparent_55%)]" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-40 lg:px-8 lg:py-36">
            <div className="max-w-3xl">
              <p className="mb-6 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#ff7446]"><span className="h-px w-9 bg-[#ef5b2a]" />{t.badge}</p>
              <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-[84px]">{t.title}<br /><span className="text-[#ef5b2a]">{t.titleAccent}</span></h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg">{t.intro}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="tel:+97477619945" className="inline-flex items-center justify-center gap-2 bg-[#ef5b2a] px-7 py-4 text-sm font-black uppercase tracking-wide transition hover:bg-[#ff7143]" dir="ltr">
                  <Icon className="h-5 w-5"><path d="M6.6 3H4.2C3.5 3 3 3.5 3 4.2 3 13.5 10.5 21 19.8 21c.7 0 1.2-.5 1.2-1.2v-2.4l-5.2-1.2-1.2 2a15.8 15.8 0 0 1-8.8-8.8l2-1.2L6.6 3Z" /></Icon>{t.call}
                </a>
                <a href="https://wa.me/97477619945" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center border border-white/35 bg-white/5 px-7 py-4 text-sm font-black uppercase tracking-wide backdrop-blur transition hover:bg-white hover:text-black">{t.whatsapp}</a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 border-t border-white/15 bg-black/25 py-4 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 text-xs font-bold uppercase tracking-[0.16em] text-white/70 lg:px-8">
              <Icon className="h-5 w-5 text-[#ef5b2a]"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></Icon>{t.location}
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div><p className="eyebrow">{t.servicesTag}</p><h2 className="section-title">{t.servicesTitle}</h2><p className="mt-6 max-w-md text-base leading-7 text-black/55">{t.servicesIntro}</p></div>
            <div className="grid border-l border-t border-black/10 sm:grid-cols-2">
              {t.services.map(([title, description], i) => (
                <article key={title} className="group border-b border-r border-black/10 bg-[#f3f1ec] p-7 transition hover:bg-white lg:p-8">
                  <span className="mb-8 grid h-11 w-11 place-items-center bg-[#181a19] text-[#ef5b2a] transition group-hover:bg-[#ef5b2a] group-hover:text-white"><Icon>{serviceIcons[i]}</Icon></span>
                  <h3 className="text-lg font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-black/50">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="offer" className="bg-[#181a19] py-20 text-white lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_1.05fr] lg:px-8">
            <div className="relative min-h-[430px] overflow-hidden">
              <img src="/images/workshop-02.png" alt="Saloon car prepared for full body service" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-5 left-5 bg-[#ef5b2a] px-5 py-4 text-sm font-black uppercase tracking-widest" dir="ltr">All Cars Welcome</div>
            </div>
            <div className="flex flex-col justify-center border border-white/15 p-7 sm:p-10 lg:p-14">
              <p className="eyebrow">{t.offerTag}</p>
              <div className="mt-4 flex items-end gap-4 border-b border-white/15 pb-7">
                <div><span className="block text-xs font-black uppercase tracking-[.2em] text-white/45">{t.package}</span><strong className="text-6xl font-black tracking-[-.07em] text-[#ef5b2a]" dir="ltr"><span className="text-2xl">QR</span> 99</strong></div>
              </div>
              <h2 className="mt-8 text-3xl font-black tracking-[-.035em] sm:text-4xl">{t.offerTitle}</h2>
              <p className="mt-4 max-w-xl leading-7 text-white/55">{t.offerText}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-3">{t.offerItems.map((item) => <li key={item} className="flex gap-2 text-sm font-bold"><span className="text-[#ef5b2a]">✓</span>{item}</li>)}</ul>
              <a href="https://wa.me/97477619945?text=I%20would%20like%20to%20book%20the%20QR%2099%20package" target="_blank" rel="noreferrer" className="mt-9 inline-flex w-fit bg-white px-7 py-4 text-sm font-black uppercase tracking-wide text-black transition hover:bg-[#ef5b2a] hover:text-white">{t.book}</a>
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-white py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div><p className="eyebrow">{t.galleryTag}</p><h2 className="section-title">{t.galleryTitle}</h2></div>
              <p className="max-w-md text-sm leading-6 text-black/50">{t.galleryText}</p>
            </div>
            <div className="columns-2 gap-2 md:columns-3 lg:columns-4">
              {gallery.map(([image, alt]) => (
                <figure key={image} className="group relative mb-2 break-inside-avoid overflow-hidden bg-[#171918]">
                  <img src={`/images/${image}`} alt={alt} loading="lazy" className="block h-auto w-full transition duration-700 group-hover:scale-[1.02]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#ef5b2a] text-white">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
            <div className="px-5 py-20 lg:px-8 lg:py-28">
              <p className="text-xs font-black uppercase tracking-[.22em] text-black/55">{t.contactTag}</p><h2 className="mt-4 max-w-xl text-4xl font-black tracking-[-.05em] sm:text-5xl">{t.contactTitle}</h2><p className="mt-6 max-w-xl leading-7 text-white/80">{t.contactText}</p>
              <a href="https://maps.google.com/?q=Gate+205+Street+16+Industrial+Area+Doha+Qatar" target="_blank" rel="noreferrer" className="mt-8 inline-flex bg-[#171918] px-7 py-4 text-sm font-black uppercase tracking-wide transition hover:bg-white hover:text-black">{t.directions}</a>
            </div>
            <div className="grid bg-[#171918] p-6 sm:grid-cols-2 sm:p-10 lg:p-14">
              <div className="border-b border-white/10 p-5 sm:border-r"><span className="contact-label">{t.phoneLabel}</span><a href="tel:+97477619945" className="mt-3 block text-xl font-black hover:text-[#ef5b2a]" dir="ltr">+974 7761 9945</a></div>
              <div className="border-b border-white/10 p-5"><span className="contact-label">{t.emailLabel}</span><a href="mailto:mdsagorchyqa@gmail.com" className="mt-3 block break-all text-sm font-bold hover:text-[#ef5b2a]">mdsagorchyqa@gmail.com</a></div>
              <div className="p-5 sm:col-span-2"><span className="contact-label">{t.addressLabel}</span><address className="mt-3 whitespace-pre-line text-lg font-bold not-italic leading-8">{t.address}</address></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0f1110] px-5 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div><strong className="text-lg font-black uppercase tracking-wide">New London Garage</strong><p className="mt-2 text-xs text-white/40">{t.footerText}</p><p className="mt-5 text-[11px] text-white/30">© {new Date().getFullYear()} {t.rights}</p></div>
          <a href="https://www.xenosysweb.com/" target="_blank" rel="noreferrer" className="text-xs font-bold text-white/50 transition hover:text-[#ef5b2a]">{t.developed}<span className="mx-2 text-white/20">·</span><span dir="ltr">+974 70643918</span></a>
        </div>
      </footer>

      <a
        href="https://wa.me/97477619945"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with New London Garage on WhatsApp"
        className="fixed bottom-20 left-4 z-50 flex h-14 items-center gap-3 rounded-full bg-[#25D366] px-4 text-white shadow-[0_12px_35px_rgba(0,0,0,.3)] transition hover:-translate-y-1 hover:bg-[#20bd5a] sm:bottom-6 sm:left-6"
      >
        <img src="/images/whatsapp.svg" alt="" className="h-7 w-7 brightness-0 invert" />
        <span className="hidden text-sm font-extrabold sm:block" dir="ltr">WhatsApp 7761 9945</span>
      </a>

      <div className="fixed bottom-4 left-4 right-4 z-40 flex overflow-hidden shadow-2xl sm:hidden">
        <a href="tel:+97477619945" className="flex flex-1 items-center justify-center bg-[#171918] px-4 py-4 text-xs font-black uppercase tracking-wide text-white">{t.call}</a>
        <a href="https://wa.me/97477619945" className="flex flex-1 items-center justify-center bg-[#ef5b2a] px-4 py-4 text-xs font-black uppercase tracking-wide text-white">{t.whatsapp}</a>
      </div>
    </div>
  );
}
