import navigationLink from '../../../lib/NavigationLink'
import { Facebook, Instagram, Twitter } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#1E2B33] text-white">
      <div className="container mx-auto px-6 py-12">
        {/* Üst kısım */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo ve kısa açıklama */}
          <div>
            <Image src="/logo/logo.png" width={150} height={150} alt="logo" />
            <p className="mt-4 text-sm text-gray-300 leading-relaxed">
             Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusantium harum dolore nobis similique. Necessitatibus recusandae incidunt doloremque hic debitis cupiditate.
            </p>
          </div>

          {/* Faydalı linkler */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Useful Links</h2>
            <ul className="space-y-2">
              {navigationLink.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Contact</h2>
            <p className="text-sm text-gray-300">
              📍 Adres: Örnek Mah. Sokak No: 12 İstanbul
            </p>
            <p className="text-sm text-gray-300 mt-2">📞 Telefon: +90 555 555 55 55</p>
            <p className="text-sm text-gray-300 mt-2">✉️ Email: info@info.com</p>
          </div>

          {/* Sosyal medya */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Follow Us</h2>
            <div className="flex gap-4">
              <Facebook className="cursor-pointer hover:text-blue-400 transition-colors" />
              <Instagram className="cursor-pointer hover:text-pink-400 transition-colors" />
              <Twitter className="cursor-pointer hover:text-sky-400 transition-colors" />
            </div>
          </div>
        </div>

        {/* Alt kısım */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} firma. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  )
}

export default Footer
