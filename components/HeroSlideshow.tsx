"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// `position` : partie de la photo à garder visible quand l'écran la recadre
// (sur mobile notamment). Par défaut : le centre.
const slides: { src: string; alt: string; position?: string }[] = [
  {
    src: "/images/corse/ile-rousse-phare-tramonto.jpg",
    alt: "Phare de la Pietra au coucher du soleil, L'Île-Rousse",
    position: "65% 50%",
  },
  {
    src: "/images/villa-mare/cover.jpg",
    alt: "Casa Tignoso, villa avec piscine chauffée à débordement et vue mer à Monticello",
  },
  {
    src: "/images/casa-monte/cover.jpg",
    alt: "IsulaRossa Bellavista, penthouse avec vue panoramique à L'Île-Rousse",
  },
  {
    src: "/images/corse/hero.jpg",
    alt: "Crique aux eaux turquoise et rochers de granit en Corse",
  },
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Image
      key={index}
      src={slides[index].src}
      alt={slides[index].alt}
      fill
      priority
      sizes="100vw"
      className="object-cover opacity-70 animate-hero-zoom"
      style={{ objectPosition: slides[index].position ?? "center" }}
    />
  );
}
