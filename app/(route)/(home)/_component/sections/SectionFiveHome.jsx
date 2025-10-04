import React from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const SectionFiveHome = () => {
  return (
    <div className="bg-gray-100 py-16 mt-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Başlık */}
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          İletişim & Hızlı Destek
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Sol Taraf - Bilgiler */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Phone className="w-6 h-6 text-yellow-500" />
              <span className="text-lg text-gray-700">+90 555 123 45 67</span>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-yellow-500" />
              <span className="text-lg text-gray-700">info@rentacar.com</span>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="w-6 h-6 text-yellow-500" />
              <span className="text-lg text-gray-700">
                İstanbul Havalimanı, Araç Teslim Noktası
              </span>
            </div>

            {/* WhatsApp Butonu */}
            <a
              href="https://wa.me/905551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp ile Hemen Ulaş
            </a>
          </div>

          {/* Sağ Taraf - Form */}
          <form className="bg-white rounded-xl shadow-lg p-6 space-y-4">
            <input
              type="text"
              placeholder="Ad Soyad"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="email"
              placeholder="E-posta"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <textarea
              rows="4"
              placeholder="Mesajınız..."
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition"
            >
              Gönder
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SectionFiveHome;
