export default function AdmissionPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F1] px-5 py-20">
      <div className="mx-auto max-w-3xl text-center">

        <p className="font-bold uppercase tracking-widest text-red-600">
          ADMISSIONS OPEN
        </p>

        <h1 className="mt-4 text-4xl font-bold text-[#243D32]">
          Welcome to Little Fingers Kids School
        </h1>

        <p className="mt-5 text-lg leading-8 text-[#647066]">
          Give your child a joyful beginning with learning,
          creativity, exploration and play.
        </p>

        <p className="mt-6 font-semibold text-[#315A43]">
          Gulzarbagh, Patna, Bihar
        </p>

        <a
          href="/#contact"
          className="mt-8 inline-flex rounded-full bg-[#315A43] px-8 py-4 font-bold text-white hover:bg-[#244632]"
        >
          Enquire About Admission
        </a>

      </div>
    </main>
  );
}