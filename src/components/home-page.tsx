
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
    heroTag: hi ? "गुलजारबाग, पटना" : "GULZARBAGH, PATNA",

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
      ? "हम अगाम कुआँ, पटना में एक प्ले स्कूल शुरू करने की योजना बना रहे हैं। स्कूल की जानकारी और प्रवेश संबंधी अपडेट के लिए हमसे संपर्क करें।"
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

      {/* Hero Section */}
      <section
        id="home"
        className="relative scroll-mt-24 overflow-hidden"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-5">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-[#E9EDD9] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#435C38]">
              {content.heroTag}
            </p>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {content.heroTitle}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#647066] md:text-lg">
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
	  
	  	  <p className="mt-6 text-base leading-8 text-[#647066]">
	  		{hi
	  		  ? "हम अगाम कुआँ, पटना में एक प्ले स्कूल शुरू करने की योजना बना रहे हैं, जहाँ बच्चों को खेल, खोज, कहानियों और रचनात्मक गतिविधियों के माध्यम से सीखने के अवसर मिलें।"
	  		  : "We are planning to establish a play school in Agam Kuan, Patna, where little learners can explore the world through play, stories, discovery and creative activities."}
	  	  </p>
	  
	  	  <p className="mt-4 text-base leading-8 text-[#647066]">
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
                    /*<h3 className="mt-4 text-2xl font-bold text-[#243D32]">
                      {hi ? program.hi : program.en}
                    </h3>*/
      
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
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#315A43] px-6 py-12 text-center text-white md:px-12 md:py-16">
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#E1E9CB]">
            {hi ? "संपर्क" : "GET IN TOUCH"}
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            {content.contactTitle}
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/80">
            {content.contactText}
          </p>

          <p className="mt-6 text-sm text-white/80">
            {school.locality}, {school.city}, {school.state}
          </p>

          {school.whatsapp ? (
            <a
              href={`https://wa.me/${school.whatsapp}?text=${encodeURIComponent(
                hi
                  ? "नमस्ते, मुझे प्रवेश के बारे में जानकारी चाहिए।"
                  : "Hello, I would like to enquire about admission."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex rounded-full bg-white px-6 py-4 text-sm font-bold text-[#315A43] transition hover:bg-[#E9EDD9]"
            >
              {hi
                ? "WhatsApp पर पूछताछ करें"
                : "Enquire on WhatsApp"}
            </a>
          ) : (
            <p className="mt-7 text-sm text-white/80">
              {hi
                ? "स्कूल का संपर्क नंबर तय होने पर WhatsApp पूछताछ जोड़ी जाएगी।"
                : "WhatsApp enquiries will be enabled once the school number is confirmed."}
            </p>
          )}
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
