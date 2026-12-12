"use client";
import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { Carousel } from "@mantine/carousel";
import "@mantine/carousel/styles.css";
import { Fredoka } from "next/font/google";

const merriweather = Fredoka({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-merriweather",
});

const aboutImages = [
  { src: "/asset/center13.jpeg", alt: "Sunbeam ABA Center building entrance" },
  { src: "/asset/service-occupational.webp", alt: "Sensory gym with climbing wall and swings" },
  { src: "/asset/carousel-session-table.webp", alt: "Therapist working with a child at a table" },
  { src: "/asset/center12.jpeg", alt: "Sunbeam ABA Center logo on the hallway wall" },
  { src: "/asset/carousel-ball-pit.webp", alt: "Sensory play area with ball pit" },
  { src: "/asset/carousel-toy-corner.webp", alt: "Therapist playing with a child in the toy corner" },
  { src: "/asset/Center5.jpeg", alt: "Sensory swings and crash mats" },
  { src: "/asset/carousel-play-room.webp", alt: "Play-based learning area" },
  { src: "/asset/carousel-calm-room.webp", alt: "Calm room for regulation breaks" },
  { src: "/asset/carousel-circle-time.webp", alt: "Group learning at circle time center" },
];

export default function AboutImageCarousel() {
  const [embla, setEmbla] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleSelect = useCallback(() => {
    if (!embla) return;
    setSelectedIndex(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", handleSelect);
    handleSelect();

    const interval = setInterval(() => {
      if (!embla) return;
      if (embla.canScrollNext()) {
        embla.scrollNext();
      } else {
        embla.scrollTo(0);
      }
    }, 4500);

    return () => {
      clearInterval(interval);
      embla.off("select", handleSelect);
    };
  }, [embla, handleSelect]);

  return (
    <div className="w-full flex flex-col items-center gap-6 lg:gap-8 justify-center py-[80px] px-5 lg:px-28">
      <div
        className={`${merriweather.variable} font-merriweather flex flex-col lg:gap-2 text-[30px] lg:text-[42px] font-semibold leading-none text-center text-[#312f30]`}
      >
        A Glimpse Inside Sunbeam
      </div>
      <div className="w-full flex justify-center items-center">
        <Carousel
          withIndicators
          height={500}
          slideSize="60%"
          slideGap="xl"
          loop
          align="center"
          getEmblaApi={setEmbla}
          className="w-full flex items-center justify-center"
        >
          {aboutImages.map((image, index) => (
            <Carousel.Slide key={image.src} className="flex justify-center">
              <div
                className={`transition-all duration-[1000ms] ease-in-out will-change-transform rounded-[24px] overflow-hidden ${
                  selectedIndex === index
                    ? "w-[680px] h-[460px] scale-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
                    : "w-[600px] h-[420px] scale-90 opacity-80"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={680}
                  height={460}
                  className="w-full h-full object-cover"
                  priority={index === 0}
                />
              </div>
            </Carousel.Slide>
          ))}
        </Carousel>
      </div>
      <p className="max-w-3xl text-center text-[#545454] text-[16px] lg:text-[18px]">
        Every corner of our center is designed to celebrate progress—whether
        it&apos;s a lively group session, sensory play zone, or calm nook for
        focused breakthroughs.
      </p>
    </div>
  );
}
