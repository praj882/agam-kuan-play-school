"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroSlider() {
  const images = [
    "/images/Joyful Airplane Adventure in the Park.png",
    "/images/Joyful Playground Block Builders.png",
    "/images/Child’s Toy Airplane Adventure.png",
    "/images/Young Pilot’s Schoolday Adventure.png",
    "/images/Dreaming High with a Toy Plane.png",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full h-72 md:h-96 lg:h-[500px] overflow-hidden rounded-3xl shadow-2xl">
      <Image
        src={images[current]}
        alt={`Slide ${current + 1}`}
        fill
        priority
        className="object-cover transition-opacity duration-700"
      />

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}