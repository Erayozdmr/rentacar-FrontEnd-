"use client"

import React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../../../components/ui/carousel"
import { Card, CardContent, CardHeader, CardTitle } from "../../../../../components/ui/card"
import CarSlider from "../../../../../lib/CarSlider"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import { Car, Gauge, Users } from "lucide-react"

const SectionFourHome = () => {
  return (
    <div className="py-16 mt-20 bg-gray-50">
      <h1 className="text-center text-4xl font-extrabold text-gray-800 mb-14 tracking-tight">
        🚘 Araç Galerimiz
      </h1>

      <div className="max-w-7xl mx-auto">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 2500,
            }),
          ]}
        >
          <CarouselContent>
            {CarSlider.map((item, index) => (
              <CarouselItem
                key={index}
                className="basis-1/1 sm:basis-1/2 lg:basis-1/3 px-2"
              >
                <Card className="group rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-2xl hover:scale-[1.03] transition-all duration-500">
                  {/* Görsel */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.href}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute bottom-3 left-3 bg-white/90 px-3 py-1 rounded-full text-sm font-medium text-gray-700 shadow">
                      Özel Fiyat
                    </div>
                  </div>

                  {/* İçerik */}
                  <CardHeader className="p-5">
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                      {item.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-5 pb-5 text-gray-600">
                    <p className="text-sm mb-4">
                      Konfor, güvenlik ve modern tasarımın bir arada olduğu araçlarımızla keyifli yolculuklar.
                    </p>

                    {/* Özellikler */}
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <div className="flex items-center gap-1">
                        <Gauge className="w-4 h-4 text-blue-500" />
                        <span>{item.sanzıman}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-green-500" />
                        <span>{item.size}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Car className="w-4 h-4 text-orange-500" />
                        <span>{item.type}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="rounded-full bg-white shadow-lg hover:scale-110 transition" />
          <CarouselNext className="rounded-full bg-white shadow-lg hover:scale-110 transition" />
        </Carousel>
      </div>
    </div>
  )
}

export default SectionFourHome
