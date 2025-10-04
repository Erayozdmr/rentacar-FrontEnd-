"use client"
import { CarFront, Smile, CalendarCheck, Award } from 'lucide-react';
import Image from 'next/image'
import React from 'react'
import CountUp from 'react-countup';
import { useInView } from "react-intersection-observer";
import { Button } from "../../../../../components/ui/button"
import Link from 'next/link';

const SectionThreeHome = () => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });

  const CountItem = [
    { name: "Mutlu Müşteri", end: 142, icon: <Smile className="w-8 h-8 text-[#1E93AB]" /> },
    { name: "Kiralanan Araç", end: 565, icon: <CarFront className="w-8 h-8 text-[#1E93AB]" /> },
    { name: "Toplam Rezervasyon", end: 5000, icon: <CalendarCheck className="w-8 h-8 text-[#1E93AB]" /> },
    { name: "Yıllık Tecrübe", end: 34, icon: <Award className="w-8 h-8 text-[#1E93AB]" /> },
  ];

  return (
    <section className="mx-auto container py-20 mt-70 md:mt-50">
      {/* Başlık */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 ">Neden Biz?</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Uygun fiyatlı, güvenli ve kaliteli araç kiralama hizmeti. 
          Türkiye’nin her şehrinde yanınızdayız!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Sol içerik */}
        <div>
          <h2 className="text-3xl text-center md:text-left font-bold mb-6 text-gray-800">
            En Uygun Fiyatlarla Araç Kiralama
          </h2>
          <p className="text-gray-600  text-center md:text-left leading-relaxed">
            Türkiye’nin dört bir yanında en uygun fiyatlarla araç kiralama fırsatını sizlere sunuyoruz. 
            Geniş araç filomuzda her ihtiyaca uygun araç bulabilir, konforlu ve güvenli yolculuk yapabilirsiniz. 
            Rezervasyon süreci tamamen online ve hızlıdır. 7/24 müşteri desteğimiz ile her zaman yanınızdayız.
          </p>
          <div className='flex md:block justify-center items-center'>
        <Link href="/about">  <Button className="mt-6 ">Detay</Button></Link>
</div>
          {/* Sayaçlar */}
          <div className="grid grid-cols-2 gap-6 mt-10" ref={ref}>
            {CountItem.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center justify-center hover:shadow-xl transition"
              >
                <div className="mb-3">{item.icon}</div>
                {inView && (
                  <CountUp
                    className="text-4xl font-bold text-[#1E93AB]"
                    start={0}
                    end={item.end}
                    duration={2}
                    prefix="+"
                  />
                )}
                <p className="mt-2 text-gray-700 font-medium text-center">{item.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sağ görsel */}
        <div className="flex justify-center">
          <Image
            alt="Araç Kiralama"
            src="/aboutImage/about.jpg"
            width={600}
            height={400}
            className="rounded-xl shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default SectionThreeHome
