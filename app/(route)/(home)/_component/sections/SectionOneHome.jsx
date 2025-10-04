"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "../../../../../components/ui/carousel"
import SliderImage from "../../../../../lib/Slider";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";

const SectionOneHome = () => {
  return (
    <section className="relative w-full z-0">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {SliderImage.map((item, index) => (
            <CarouselItem key={index}>
              <div className="relative w-full h-[500px] md:h-[650px]">
                <Image
                  src={item.name}
                  alt={`Slide ${index}`}
                  fill
                  className="object-cover rounded-b-2xl shadow-lg"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-black/40 rounded-b-2xl" />

                {/* Slider İçeriği */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                    {item.title}
                  </h1>
                  <p className="text-gray-200 mt-4 max-w-xl text-sm md:text-base">
                    {item.description}
                  </p>
                  <div className="mt-6 flex gap-4">
                    <Link href="/rentacar">
                    <button className="bg-white text-gray-800 px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition">
                      {item.primaryButton}
                    </button></Link>
                   <Link href="/about">
                    <button className="bg-transparent border border-white text-white px-6 py-2 rounded-full font-medium hover:bg-white hover:text-gray-900 transition">
                      {item.secondaryButton}
                    </button></Link>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};

export default SectionOneHome;
