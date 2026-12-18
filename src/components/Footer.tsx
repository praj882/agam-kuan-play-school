
import { school } from "@/data/school";

type FooterProps = {
  language: "en" | "hi";
  currentYear: number | null;
};

export default function Footer({
  language,
  currentYear,
}: FooterProps) {
  const hi = language === "hi";

  const tagline = hi
    ? "छोटे कदम, सीखने की बड़ी शुरुआत।"
    : "Little steps. Big beginnings.";

  const location = [school.locality, school.city]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="border-t border-[#E8E7DB] bg-[#FAF8F1] px-5 py-7">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-[#647066] sm:flex-row sm:items-center">
        <div>
          <p className="font-bold text-[#315A43]">
            © {currentYear ?? ""} {school.name || "Baalokam Academy"}
          </p>
          <p className="mt-1 text-xs text-[#7B8379]">
            {school.locality}, {school.city}, {school.state}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <p>{tagline}</p>

          <a
            href="#home"
            className="font-semibold transition hover:text-[#82944F]"
          >
            {hi ? "↑ ऊपर जाएँ" : "↑ Back to top"}
          </a>
        </div>
      </div>
    </footer>
  );
}
