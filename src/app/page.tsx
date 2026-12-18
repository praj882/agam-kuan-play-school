
import type { Metadata } from "next";
import HomePage from "@/components/home-page";

export const metadata: Metadata = {
  title: "Play School in Agam Kuan, Patna | Admissions Information",
  description:
    "Discover the planned play school in Agam Kuan, Patna. Explore proposed programs and contact us for admission updates.",
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return <HomePage />;
}
