
"use client";

import HeroSlider from "@/components/HeroSlider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { programs, school } from "@/data/school";

export default function HomePage() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const hi = language === "hi";
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const content = {
    navPrograms: hi ? "हमारे कार्यक्रम" : "Our Programs",
    navLearning: hi ? "सीखने का तरीका" : "Our Approach",
    navAbout: hi ? "हमारे बारे में" : "About Us",
    navContact: hi ? "संपर्क करें" : "Contact",
    heroTag: hi ? "छोटे कदम, उज्ज्वल भविष्य" : "Little Steps, Bright Futures",

    heroTitle: hi
      ? "खेलें, सीखें और आत्मविश्वास के साथ आगे बढ़ें।"
      : "Little steps today. A brighter tomorrow.",

    heroText: hi
      ? "छोटे बच्चों के लिए खेल, खोज और शुरुआती सीखने पर आधारित एक स्वागतपूर्ण वातावरण।"
      : "A welcoming space for little learners to explore, play and begin their learning journey.",

    enquire: hi
      ? "प्रवेश के लिए पूछताछ करें"
      : "Enquire About Admission",

    explore: hi ? "कार्यक्रम देखें" : "Explore Programs",

    programsTitle: hi
      ? "हमारे सीखने के कार्यक्रम"
      : "A program for every little step",

    programsText: hi
      ? "प्रस्तावित कक्षाओं के बारे में जानें।"
      : "Explore the programs planned for our school.",

    approachTitle: hi
      ? "सीखना जो खेल से शुरू हो"
      : "Learning begins with curiosity",

    approachText: hi
      ? "हमारा उद्देश्य बच्चों को खोजने, सवाल पूछने, रचनात्मक बनने और दूसरों के साथ सीखने के अवसर देना है।"
      : "Our planned approach focuses on opportunities for children to explore, ask questions, create and learn with others.",

    aboutTitle: hi
      ? "एक नई शुरुआत"
      : "A new beginning for little learners",

    aboutText: hi
      ? "हम गुलजारबाग, पटना, में एक प्ले स्कूल शुरू करने की योजना बना रहे हैं। स्कूल की जानकारी और प्रवेश संबंधी अपडेट के लिए हमसे संपर्क करें।"
      : "We are planning to open a play school in Agam Kuan, Patna. Contact us for updates about the school and admission plans.",

    contactTitle: hi
      ? "हमसे संपर्क करें"
      : "Let's start a conversation",

    contactText: hi
      ? "स्कूल और प्रवेश के बारे में जानकारी के लिए पूछताछ करें।"
      : "Get in touch to enquire about the school and planned admissions.",

    footer: hi
      ? "छोटे कदम, सीखने की बड़ी शुरुआत।"
      : "Little steps. Big beginnings.",
  };
  const programVisuals = [
  {
    icon: "🧸",
    bg: "bg-[#F9E8D9]",
    accent: "bg-[#F2CBAF]",
    label: hi ? "खेलें और खोजें" : "Play & Discover",
  },
  {
    icon: "📚",
    bg: "bg-[#E8EDDA]",
    accent: "bg-[#CCD9B8]",
    label: hi ? "भाषा और रचनात्मकता" : "Language & Creativity",
  },
  {
    icon: "🔢",
    bg: "bg-[#E5EDF7]",
    accent: "bg-[#C9D9EF]",
    label: hi ? "सीखें और समझें" : "Learn & Explore",
  },
  {
    icon: "🎨",
    bg: "bg-[#F8E7EB]",
    accent: "bg-[#EFCBD5]",
    label: hi ? "आत्मविश्वास से आगे बढ़ें" : "Grow with Confidence",
  },
];
  return (
    <main className="min-h-screen bg-[#FAF8F1] text-[#243D32]">
      {/* Reusable Navigation Bar */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
      />
      
{/* Premium Admission Announcement */}
<div className="relative overflow-hidden bg-gradient-to-r from-[#B91C1C] via-[#E11D48] to-[#B91C1C] px-4 py-3 shadow-lg">

  <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-3 md:justify-between">

    {/* Announcement */}
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl">
        📢
      </span>

      <div>
        <p className="text-sm font-extrabold tracking-wider text-white md:text-lg">
          {hi ? "प्रवेश शुरू!" : "ADMISSIONS OPEN!"}
        </p>
        <p className="text-xs text-white/90 md:text-sm">
          {hi
            ? "अपने बच्चे के उज्ज्वल भविष्य की शुरुआत करें।"
            : "Give your child a bright beginning!"}
        </p>
      </div>
    </div>

    {/* Apply Now Link */}
    <a
  href="/registration"
  className="inline-flex items-center gap-2 rounded-full bg-[#FFD700] px-6 py-3 text-sm font-extrabold text-[#243D32] shadow-lg transition hover:-translate-y-1 hover:bg-[#FFE66D]"
>
  {hi ? "अभी पंजीकरण करें" : "Register Now"}
  <span>→</span>
</a>

  </div>
</div>

      {/* Hero Section */}
      <section
        id="home"
        className="relative scroll-mt-24 overflow-hidden"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-5">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-[#FFC000] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#435C38]">
              {content.heroTag}
            </p>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {content.heroTitle}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-black md:text-lg">
              {content.heroText}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-[#315A43] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#244632]"
              >
                {content.enquire}
              </a>

              <a
                href="#programs"
                className="rounded-full border border-[#D8DCCF] px-6 py-4 text-sm font-semibold transition hover:bg-white"
              >
                {content.explore}
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-[#F4C95D]" />
            <HeroSlider />
          </div>
        </div>
      </section>
      
	  {/* About Us Section */}
	  <section
	    id="about"
	    className="scroll-mt-24 bg-[#FAF8F1] py-16 md:py-24"
	  >
	    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16">
	  
	  	{/* Left: School Image */}
	  	<div className="relative">
	  	  <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-3xl bg-[#E9EDD9]" />
	  
	  	  <div className="relative overflow-hidden rounded-[2rem] shadow-lg">
	  		<img
	  		  src="/images/school-about.png"
	  		  alt="A welcoming learning environment for young children"
	  		  className="h-[320px] w-full object-cover sm:h-[420px]"
	  		  loading="lazy"
	  		/>
	  	  </div>
	  
	  	  <div className="absolute -right-3 -top-4 rounded-2xl bg-white px-5 py-4 shadow-md sm:right-4">
	  		<p className="text-sm font-bold text-[#315A43]">
	  		  {hi ? "खेलें • सीखें • बढ़ें" : "Play • Learn • Grow"}
	  		</p>
	  	  </div>
	  	</div>
	  
	  	{/* Right: About Us Content */}
	  	<div>
	  	  <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#82944F]">
	  		{hi ? "हमारे बारे में" : "ABOUT US"}
	  	  </p>
	  
	  	  <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#243D32] md:text-4xl">
	  		{hi
	  		  ? "नन्हे कदमों के लिए सीखने की एक नई शुरुआत"
	  		  : "A joyful beginning for every little learner"}
	  	  </h2>
	  
	  	  <p className="mt-6 text-base leading-8 text-black">
	  		{hi
	  		  ? "हम गुलजारबाग, पटना, में एक प्ले स्कूल शुरू करने की योजना बना रहे हैं, जहाँ बच्चों को खेल, खोज, कहानियों और रचनात्मक गतिविधियों के माध्यम से सीखने के अवसर मिलें।"
	  		  : "We are planning to establish a play school in Gulzarbagh, Patna, where little learners can explore the world through play, stories, discovery and creative activities."}
	  	  </p>
	  
	  	  <p className="mt-4 text-base leading-8 text-black">
	  		{hi
	  		  ? "हमारा उद्देश्य बच्चों के लिए एक स्वागतपूर्ण वातावरण तैयार करना है, जहाँ वे सवाल पूछ सकें, अपनी कल्पनाशक्ति का उपयोग कर सकें और आत्मविश्वास के साथ आगे बढ़ें।"
	  		  : "Our aim is to create a welcoming environment where children can ask questions, express their creativity, discover new interests and grow in confidence."}
	  	  </p>
	  
	  	  <div className="mt-8 flex flex-wrap gap-3">
	  		<a
	  		  href="#approach"
	  		  className="inline-flex rounded-full bg-[#315A43] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#244632]"
	  		>
	  		  {hi ? "हमारा दृष्टिकोण जानें" : "Discover Our Approach"}
	  		</a>
	  
	  		<a
	  		  href="#contact"
	  		  className="inline-flex rounded-full border border-[#D8DCCF] px-6 py-3.5 text-sm font-semibold text-[#315A43] transition hover:bg-white"
	  		>
	  		  {hi ? "हमसे संपर्क करें" : "Contact Us"}
	  		</a>
	  	  </div>
	  	</div>
	  
	    </div>
	  </section>

      
      {/* Programs Section */}
      <section
        id="programs"
        className="scroll-mt-24 bg-[#FAF8F1] py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-5">
      
          {/* Section Heading */}
          <div className="mx-auto max-w-2xl text-center">
      
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#82944F]">
              {hi ? "हमारे सीखने के कार्यक्रम" : "OUR PROGRAMS"}
            </p>
      
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#243D32] md:text-5xl">
              {content.programsTitle}
            </h2>
      
            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#647066]">
              {content.programsText}
            </p>
      
            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#F2C95D]" />
      
          </div>
      
          {/* Program Cards */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      
            {programs.map((program, index) => {
              const visual = programVisuals[index];
      
              return (
                <article
                  key={program.id}
                  className="group overflow-hidden rounded-[2rem] border border-[#EAEADF] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
      
                  {/* Illustration Area */}
                  <div
                    className={`relative flex h-48 items-center justify-center ${visual.bg} overflow-hidden`}
                  >
      
                    {/* Decorative circles */}
                    <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full ${visual.accent} opacity-60`} />
      
                    <div className={`absolute -bottom-12 -left-8 h-36 w-36 rounded-full ${visual.accent} opacity-50`} />
      
                    {/* Program Icon */}
                    <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full bg-white/80 text-6xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      {visual.icon}
                    </div>
      
                    {/* Program Number */}
                    <span className="absolute right-5 top-5 text-sm font-bold tracking-widest text-[#315A43]/50">
                      0{index + 1}
                    </span>
      
                  </div>
      
                  {/* Card Content */}
                  <div className="p-6">
      
                    {/* Age Badge */}
                    {(hi ? program.ageHindi : program.age) && (
                      <span className="inline-flex rounded-full bg-[#E9EDD9] px-3 py-1.5 text-xs font-bold text-[#435C38]">
                        {hi ? program.ageHindi : program.age}
                      </span>
                    )}
      
                    {/* Program Name */}
						{/*<h3 className="mt-4 text-2xl font-bold text-[#243D32]">
                      {hi ? program.hi : program.en}
						</h3>*/}
      
                    {/* Program Subtitle */}
                    {(hi ? program.titleHindi : program.title) && (
                      <p className="mt-2 text-sm font-semibold text-[#82944F]">
                        {hi ? program.titleHindi : program.title}
                      </p>
                    )}
      
                    {/* Description */}
                    <p className="mt-4 min-h-[84px] text-sm leading-7 text-[#647066]">
                      {hi
                        ? program.descriptionHindi
                        : program.description}
                    </p>
      
                    {/* Learning Highlight */}
                    <div className="mt-5 border-t border-[#EEEFE8] pt-4">
                      <p className="flex items-center gap-2 text-xs font-bold text-[#315A43]">
                        <span className="text-base"></span>
                        {visual.label}
                      </p>
                    </div>
      
                  </div>
      
                </article>
              );
            })}
      
          </div>
      
          {/* Bottom Message */}
          <div className="mt-12 text-center">
            <p className="text-base font-semibold text-[#647066]">
              {hi
                ? "हर बच्चा खास है, हर छोटा कदम महत्वपूर्ण है।"
                : "Every child is unique. Every little step matters."}
            </p>
          </div>
      
        </div>
      </section>


      {/* Our Approach Section */}
      <section
        id="approach"
        className="scroll-mt-24 py-16 md:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 md:items-center">
          <div className="rounded-[2rem] bg-[#E9EDD9] p-8 md:p-12">
            <p className="text-5xl" aria-hidden="true">
              ✳
            </p>

            <p className="mt-6 text-2xl font-bold">
              {hi ? "खेल से खोज तक" : "From play to discovery"}
            </p>

            <p className="mt-3 leading-7 text-[#52634F]">
              {hi
                ? "गतिविधियों, कहानियों, रचनात्मकता और बातचीत के लिए अवसर।"
                : "Opportunities for activities, stories, creativity and conversation."}
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#82944F]">
              {hi ? "हमारा दृष्टिकोण" : "OUR APPROACH"}
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              {content.approachTitle}
            </h2>

            <p className="mt-5 leading-8 text-[#647066]">
              {content.approachText}
            </p>
          </div>
        </div>
      </section>

     {/* Skills Section */}
<section
  id="skills"
  className="scroll-mt-24 bg-white py-16 md:py-20"
>
  <div className="mx-auto max-w-7xl px-5">
    <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#82944F]">
      {hi ? "कौशल क्षेत्र" : "SKILL AREAS"}
    </p>

    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
      {hi ? "बच्चों के विकास के लिए" : "For Every Child’s Growth"}
    </h2>

    <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {/* Thinking & Curiosity */}
      <div className="rounded-3xl bg-orange-100 p-6 shadow-md">
        <h3 className="text-xl font-bold text-[#243D32]">
          {hi ? "सोच और जिज्ञासा" : "Thinking & Curiosity"}
        </h3>
        <p className="mt-3 text-sm text-[#647066]">
          {hi
            ? "समस्या हल करने, खोजने और तर्क करने की क्षमता।"
            : "Problem-solving, exploration, and reasoning."}
        </p>
      </div>

      {/* Communication & Literacy */}
      <div className="rounded-3xl bg-blue-100 p-6 shadow-md">
        <h3 className="text-xl font-bold text-[#243D32]">
          {hi ? "संवाद और साक्षरता" : "Communication & Literacy"}
        </h3>
        <p className="mt-3 text-sm text-[#647066]">
          {hi
            ? "बोलने, सुनने और पढ़ने की क्षमता।"
            : "Speaking, listening, and early literacy."}
        </p>
      </div>

      {/* Daily Living Skills */}
      <div className="rounded-3xl bg-green-100 p-6 shadow-md">
        <h3 className="text-xl font-bold text-[#243D32]">
          {hi ? "दैनिक जीवन कौशल" : "Daily Living Skills"}
        </h3>
        <p className="mt-3 text-sm text-[#647066]">
          {hi
            ? "स्वतंत्रता, आत्मनिर्भरता और व्यावहारिक सीख।"
            : "Independence, self-help, and practical learning."}
        </p>
      </div>

      {/* Social & Emotional Growth */}
      <div className="rounded-3xl bg-pink-100 p-6 shadow-md">
        <h3 className="text-xl font-bold text-[#243D32]">
          {hi ? "सामाजिक और भावनात्मक विकास" : "Social & Emotional Growth"}
        </h3>
        <p className="mt-3 text-sm text-[#647066]">
          {hi
            ? "सहानुभूति, सहयोग और आत्मविश्वास।"
            : "Empathy, collaboration, and confidence."}
        </p>
      </div>
    </div>
  </div>
</section>



      
      {/* Contact Section */}
      <section
        id="contact"
        className="scroll-mt-24 px-5 py-16 md:py-20"
      >
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#315A43] px-6 py-12 text-center text-white shadow-xl md:px-12 md:py-16">

          <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#FFD700]">
            {hi ? "संपर्क करें" : "GET IN TOUCH"}
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            {content.contactTitle}
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/90">
            {content.contactText}
          </p>

          {/* School Address */}
          <div className="mt-7 flex items-center justify-center gap-2 text-sm leading-7 text-white/90">
            <span className="text-xl">📍</span>
            <p>
              H.N-33, Navneet Nagar, Kamaldah Path,
              Gulzarbagh, Patna, Bihar
            </p>
          </div>

          {/* Contact Buttons */}
          {school.whatsapp && (
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

              {/* WhatsApp Enquiry */}
              <a
                href={`https://wa.me/${school.whatsapp}?text=${encodeURIComponent(
                  hi
                    ? "नमस्ते, मुझे Little Fingers Kids School में प्रवेश के बारे में जानकारी चाहिए।"
                    : "Hello, I would like to enquire about admission at Little Fingers Kids School."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#1DA851] hover:shadow-lg sm:w-auto"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M20.52 3.48A11.78 11.78 0 0012.06 0C5.55 0 .25 5.3.25 11.81c0 2.08.55 4.11 1.59 5.9L0 24l6.45-1.69a11.78 11.78 0 005.61 1.42h.01c6.51 0 11.81-5.3 11.81-11.81 0-3.15-1.23-6.11-3.36-8.44zM12.07 21.7a9.83 9.83 0 01-5.01-1.37l-.36-.21-3.83 1 1.02-3.73-.23-.38a9.83 9.83 0 01-1.51-5.2c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.98 2.9a9.84 9.84 0 012.9 6.99c0 5.45-4.44 9.89-9.86 9.89z" />
                </svg>

                {hi ? "WhatsApp पर पूछताछ करें" : "WhatsApp Enquiry"}
              </a>

              {/* Call Now */}
              <a
                href={`tel:+${school.whatsapp}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFD700] px-8 py-4 text-sm font-bold text-[#243D32] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFC000] hover:shadow-lg sm:w-auto"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                </svg>

                {hi ? "अभी कॉल करें" : "Call Now"}
              </a>

            </div>
          )}

          <p className="mt-7 text-xs text-white/60">
            {hi
              ? "हमसे संपर्क करें, हमें आपकी सहायता करके खुशी होगी।"
              : "We would be happy to assist you with your enquiries."}
          </p>

        </div>
      </section>


      {/* Reusable Footer */}
      <Footer
        language={language}
        currentYear={currentYear}
      />
    </main>
  );
}
