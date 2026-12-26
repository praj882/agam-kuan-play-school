
"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { school } from "@/data/school";
import { useState, type FormEvent } from "react";
import { useEffect } from "react";

export default function RegistrationPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const hi = language === "hi";
  const [currentYear, setCurrentYear] = useState<number | null>(null);

useEffect(() => {
  setCurrentYear(new Date().getFullYear());
}, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const message = `
*Little Fingers Kids School*
*Registration Enquiry*

👶 *Child Details*
Child Name: ${data.get("childName")}
Date of Birth: ${data.get("dob")}
Class Applying For: ${data.get("program")}

👨‍👩‍👦 *Parent / Guardian Details*
Parent Name: ${data.get("parentName")}
Mobile Number: ${data.get("mobile")}

📍 *Address*
${data.get("address")}

💬 *Additional Message*
${data.get("message") || "N/A"}

Please contact me regarding the registration process.

Thank you!
`;

    const whatsappNumber = String(school.whatsapp || "").replace(/\D/g, "");

    if (!whatsappNumber) {
      alert("School WhatsApp number is not configured.");
      return;
    }

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#DDE3D5] bg-white px-4 py-3 text-sm text-[#243D32] outline-none transition focus:border-[#315A43] focus:ring-2 focus:ring-[#315A43]/10";

  return (
    <main className="min-h-screen bg-[#FAF8F1] text-[#243D32]">

      {/* Navigation */}
      <Navbar language={language} setLanguage={setLanguage} />

      {/* Registration Hero */}
      <section className="relative overflow-hidden bg-[#FFF9E9] px-5 py-14 text-center md:py-20">

        <div className="pointer-events-none absolute -left-16 top-5 h-48 w-48 rounded-full bg-[#F4D77B]/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">

          <span className="inline-flex rounded-full bg-[#FFD700] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#315A43]">
            {hi ? "पंजीकरण शुरू करें" : "REGISTRATION"}
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-[#174D32] md:text-5xl">
            {hi
              ? "अपने बच्चे के उज्ज्वल भविष्य की शुरुआत करें"
              : "Register Your Little One Today"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#647066] md:text-base">
            {hi
              ? "Little Fingers Kids School में पंजीकरण संबंधी पूछताछ के लिए नीचे दिया गया फॉर्म भरें।"
              : "Take the first step towards your child's joyful learning journey. Fill out the registration enquiry form below."}
          </p>

          <div className="mt-5 text-3xl">🌼 🧸 📚</div>

        </div>
      </section>

      {/* Registration Form */}
      <section className="px-5 py-14 md:py-20">

        <div className="mx-auto max-w-4xl">

          <div className="overflow-hidden rounded-[2rem] border border-[#EAEADF] bg-white shadow-xl">

            {/* Form Header */}
            <div className="bg-[#315A43] px-6 py-8 text-white md:px-10">

              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD700]">
                {hi ? "प्रवेश पूछताछ फॉर्म" : "ADMISSION ENQUIRY FORM"}
              </p>

              <h2 className="mt-3 text-2xl font-bold md:text-3xl">
                {hi ? "बच्चे का पंजीकरण" : "Child Registration"}
              </h2>

              <p className="mt-2 text-sm text-white/80">
                {hi
                  ? "कृपया सभी आवश्यक जानकारी भरें।"
                  : "Please provide the following information."}
              </p>

            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-7 p-6 md:p-10">

              {/* Child Details */}
              <div>
                <h3 className="border-b border-[#EAEADF] pb-3 text-lg font-bold text-[#315A43]">
                  {hi ? "बच्चे की जानकारी" : "Child's Information"}
                </h3>

                <div className="mt-5 grid gap-5 md:grid-cols-2">

                  <div>
                    <label className="text-sm font-semibold">
                      {hi ? "बच्चे का पूरा नाम" : "Child's Full Name"} *
                    </label>
                    <input
                      name="childName"
                      type="text"
                      required
                      placeholder={hi ? "बच्चे का नाम लिखें" : "Enter child's name"}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold">
                      {hi ? "जन्म तिथि" : "Date of Birth"} *
                    </label>
                    <input
                      name="dob"
                      type="date"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold">
                      {hi ? "किस कक्षा के लिए" : "Class Applying For"} *
                    </label>

                    <select
                      name="program"
                      required
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>
                        {hi ? "कक्षा चुनें" : "Select a class"}
                      </option>
                      <option value="Pre-Nursery">Pre-Nursery</option>
                      <option value="Nursery">Nursery</option>
                      <option value="LKG">LKG</option>
                      <option value="UKG">UKG</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* Parent Details */}
              <div>
                <h3 className="border-b border-[#EAEADF] pb-3 text-lg font-bold text-[#315A43]">
                  {hi ? "अभिभावक की जानकारी" : "Parent / Guardian Information"}
                </h3>

                <div className="mt-5 grid gap-5 md:grid-cols-2">

                  <div>
                    <label className="text-sm font-semibold">
                      {hi ? "अभिभावक का नाम" : "Parent / Guardian Name"} *
                    </label>
                    <input
                      name="parentName"
                      type="text"
                      required
                      placeholder={hi ? "अभिभावक का नाम लिखें" : "Enter parent name"}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold">
                      {hi ? "मोबाइल नंबर" : "Mobile Number"} *
                    </label>
                    <input
                      name="mobile"
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      className={inputClass}
                    />
                  </div>

                </div>
              </div>

              {/* Address */}
              <div>
                <h3 className="border-b border-[#EAEADF] pb-3 text-lg font-bold text-[#315A43]">
                  {hi ? "पते की जानकारी" : "Address Information"}
                </h3>

                <div className="mt-5">
                  <label className="text-sm font-semibold">
                    {hi ? "पूरा पता" : "Residential Address"} *
                  </label>

                  <textarea
                    name="address"
                    required
                    rows={3}
                    placeholder={hi ? "अपना पूरा पता लिखें" : "Enter your full address"}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Additional Message */}
              <div>
                <label className="text-sm font-semibold">
                  {hi ? "अन्य जानकारी (वैकल्पिक)" : "Additional Message (Optional)"}
                </label>

                <textarea
                  name="message"
                  rows={3}
                  placeholder={hi ? "यदि कोई सवाल हो तो लिखें..." : "Any questions or additional information..."}
                  className={inputClass}
                />
              </div>

              {/* Submit Button */}
              <div className="border-t border-[#EAEADF] pt-6">

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#315A43] px-7 py-4 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#244632] hover:shadow-lg"
                >
                  {hi ? "WhatsApp पर पंजीकरण भेजें" : "Submit Registration via WhatsApp"}
                  <span className="text-lg">→</span>
                </button>

                <p className="mt-4 text-center text-xs leading-6 text-[#829080]">
                  {hi
                    ? "आपकी जानकारी WhatsApp के माध्यम से स्कूल को भेजी जाएगी।"
                    : "Your details will be shared with the school through WhatsApp. This is a registration enquiry, not a confirmed admission."}
                </p>

              </div>

            </form>

          </div>

          {/* School Address */}
          <div className="mt-8 text-center">
            <p className="text-sm font-bold text-[#315A43]">
              Little Fingers Kids School
            </p>

            <p className="mt-2 text-xs leading-6 text-[#647066]">
              H.N-33, Navneet Nagar, Kamaldah Path,
              Gulzarbagh, Patna, Bihar
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer
        language={language}
        currentYear={currentYear}
      />

    </main>
  );
}
