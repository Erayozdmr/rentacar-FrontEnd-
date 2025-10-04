"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card"
import { Users, Car, Headphones, Globe2, Target, Star } from "lucide-react"
import CountUp from "react-countup"
import Marquee from "react-fast-marquee"
import Image from "next/image"

const AboutPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20">
      {/* Başlık */}
      <div className="max-w-4xl mx-auto text-center mb-16 px-4">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Hakkımızda
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          10 yılı aşkın tecrübemizle, Türkiye’nin her şehrinde en uygun
          fiyatlarla araç kiralama hizmeti sunuyoruz. Geniş araç filomuz, kolay
          rezervasyon sistemimiz ve müşteri odaklı anlayışımız ile
          yolculuklarınızı keyifli hale getiriyoruz.
        </p>
      </div>

      {/* Sayaçlı İstatistikler */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 mb-20">
        <Card className="text-center shadow-md hover:shadow-xl transition rounded-xl">
          <CardHeader>
            <Users className="w-10 h-10 text-blue-600 mx-auto" />
            <CardTitle className="text-2xl font-bold mt-2">
              <CountUp end={10000} duration={3} separator="." />+
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-600">Mutlu Müşteri</CardContent>
        </Card>

        <Card className="text-center shadow-md hover:shadow-xl transition rounded-xl">
          <CardHeader>
            <Car className="w-10 h-10 text-green-600 mx-auto" />
            <CardTitle className="text-2xl font-bold mt-2">
              <CountUp end={250} duration={3} />+
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-600">Araç Filosu</CardContent>
        </Card>

        <Card className="text-center shadow-md hover:shadow-xl transition rounded-xl">
          <CardHeader>
            <Headphones className="w-10 h-10 text-purple-600 mx-auto" />
            <CardTitle className="text-2xl font-bold mt-2">
              <CountUp end={24} duration={3} />/7
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-600">Destek Hizmeti</CardContent>
        </Card>

        <Card className="text-center shadow-md hover:shadow-xl transition rounded-xl">
          <CardHeader>
            <Globe2 className="w-10 h-10 text-orange-600 mx-auto" />
            <CardTitle className="text-2xl font-bold mt-2">
              <CountUp end={81} duration={3} />
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-600">Türkiye Genelinde</CardContent>
        </Card>
      </div>

      {/* Kayan Logolar */}
      <div className="bg-white py-12 mb-20 shadow-inner">
        <h2 className="text-center text-2xl font-bold text-gray-700 mb-8">
          İş Birliği Yaptığımız Markalar  
        </h2>
        <Marquee pauseOnHover={true} gradient={false} speed={50}>
          {[
            "/logos/logo1.png",
            "/logos/logo2.png",
            "/logos/logo3.png",
            "/logos/logo4.png",
            "/logos/logo5.png",
            "/logos/logo6.png",
            "/logos/logo7.png",
          ].map((logo, idx) => (
            <div
              key={idx}
              className="mx-12 flex items-center justify-center grayscale hover:grayscale-0 transition"
            >
              <Image
                src={logo}
                alt="logo"
                width={120}
                height={60}
                className="object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>

      {/* Misyon & Vizyon */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 mb-20">
        <Card className="shadow-md hover:shadow-xl transition rounded-xl">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" /> Misyonumuz
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-600 leading-relaxed">
            Müşterilerimize güvenilir, uygun fiyatlı ve konforlu araç kiralama
            hizmeti sunarak, yolculuklarını en keyifli hale getirmek.
          </CardContent>
        </Card>

        <Card className="shadow-md hover:shadow-xl transition rounded-xl">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" /> Vizyonumuz
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-600 leading-relaxed">
            Türkiye’nin en çok tercih edilen araç kiralama firması olmak ve
            müşteri memnuniyetini en üst düzeyde tutmak.
          </CardContent>
        </Card>
      </div>

      {/* Şirket Tarihçesi */}
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Şirket Tarihçemiz
        </h2>
        <ol className="relative border-l border-gray-300 space-y-10">
          <li className="ml-6">
            <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-1.5 top-2"></div>
            <h3 className="text-lg font-semibold text-gray-800">
              2012 – Kuruluş
            </h3>
            <p className="text-gray-600">
              İstanbul’da küçük bir araç filosu ile sektöre giriş yaptık.
            </p>
          </li>
          <li className="ml-6">
            <div className="absolute w-3 h-3 bg-green-600 rounded-full -left-1.5 top-2"></div>
            <h3 className="text-lg font-semibold text-gray-800">
              2016 – 1000+ Müşteri
            </h3>
            <p className="text-gray-600">
              Müşteri memnuniyetine odaklanarak hızla büyüdük ve geniş araç
              filosuna ulaştık.
            </p>
          </li>
          <li className="ml-6">
            <div className="absolute w-3 h-3 bg-orange-600 rounded-full -left-1.5 top-2"></div>
            <h3 className="text-lg font-semibold text-gray-800">
              2020 – Türkiye Genelinde Hizmet
            </h3>
            <p className="text-gray-600">
              81 ilde araç kiralama hizmeti sunarak ulusal ölçekte bir marka
              haline geldik.
            </p>
          </li>
          <li className="ml-6">
            <div className="absolute w-3 h-3 bg-purple-600 rounded-full -left-1.5 top-2"></div>
            <h3 className="text-lg font-semibold text-gray-800">
              2025 – Gelecek
            </h3>
            <p className="text-gray-600">
              Yenilikçi teknolojiler ve sürdürülebilirlik odaklı hizmetlerle
              geleceğe hazırlanıyoruz.
            </p>
          </li>
        </ol>
      </div>
    </div>
  )
}

export default AboutPage
