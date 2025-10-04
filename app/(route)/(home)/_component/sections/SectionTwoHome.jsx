"use client"
import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../../components/ui/select"
import { motion } from "motion/react"
import { useRouter } from "next/navigation";

const SectionTwoHome = () => {
  const router = useRouter();
  const [type, setType] = useState("");
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (!type) return alert("Lütfen araç tipi seçin!");
    router.push(`/cars?type=${type}&city=${city}`);
  };

  return (
    <motion.div
      className="absolute z-10 bg-white rounded-2xl shadow-xl text-black 
      w-11/12 md:w-3/4 lg:w-1/2 
      left-1/2 -translate-x-1/2 
      px-6 md:px-12 py-8 md:py-14 
      -bottom-70 md:-bottom-30"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 1 }}
    >

      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
        Araç Kiralama
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Araç Tipi */}
        <Select onValueChange={(value) => setType(value)}>
          <SelectTrigger className="w-full border-gray-300 focus:ring-2 focus:ring-gray-800">
            <SelectValue placeholder="Araç Tipi Seçin" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ekonomi">Ekonomi</SelectItem>
            <SelectItem value="orta">Orta Sınıf</SelectItem>
            <SelectItem value="SUV">SUV</SelectItem>
            <SelectItem value="lüks">Lüks</SelectItem>
            <SelectItem value="ticari">Ticari</SelectItem>
          </SelectContent>
        </Select>

        {/* Lokasyon */}
        <Select onValueChange={(value) => setCity(value)}>
          <SelectTrigger className="w-full border-gray-300 focus:ring-2 focus:ring-gray-800">
            <SelectValue placeholder="Şehir Seçin" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="istanbul">İstanbul</SelectItem>
            <SelectItem value="ankara">Ankara</SelectItem>
            <SelectItem value="izmir">İzmir</SelectItem>
            <SelectItem value="antalya">Antalya</SelectItem>
          </SelectContent>
        </Select>

        {/* Başlangıç Tarihi */}
        <input
          type="date"
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-gray-800"
        />

        {/* Bitiş Tarihi */}
        <input
          type="date"
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-gray-800"
        />
      </div>

      {/* Ara Butonu */}
      <div className="flex justify-center mt-6">
        <button
          onClick={handleSearch}
          className="bg-gray-900 text-white px-8 py-3 rounded-full font-medium hover:bg-gray-700 transition"
        >
          Araçları Listele
        </button>
      </div>
    </motion.div>
  );
};

export default SectionTwoHome;
