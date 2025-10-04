"use client"
import { useSearchParams } from "next/navigation"
import React, { useEffect, useState } from "react"
import Image from "next/image"

const CarsPage = () => {
  const searchParams = useSearchParams()
  const type = searchParams.get("type")
  const city = searchParams.get("city")

  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true) // yükleniyor göstergesini aç
      try {
        const res = await fetch(`/api/filtercar?type=${type}&city=${city}`)
        if (!res.ok) {
          console.error("API hatası", res.status)
          setCars([])
          setLoading(false)
          return
        }
        const data = await res.json()
        setCars(data)
      } catch (err) {
        console.error("Fetch hatası:", err)
        setCars([])
      } finally {
        setLoading(false) // yükleniyor göstergesini kapat
      }
    }
    fetchCars()
  }, [type, city])

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Filtrelenmiş Araçlar</h1>

      {loading ? (
        <p className="text-center text-gray-500">Yükleniyor...</p>
      ) : cars.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div key={car.id} className="p-4 border rounded-lg shadow-md">
              {car.resim?.[0] && (
                <div className="relative w-full h-40">
                  <img
                    src={car.resim[0]}
                    alt={car.model}
                    
                    className="w-full h-42 object-cover"
                  />
                </div>
              )}
              <h2 className="text-xl font-semibold mt-3">{car.model}</h2>
              <p className="text-gray-500 capitalize">{car.tip}</p>
              <p className="text-gray-700">{car.gunlukucret}₺ / gün</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Uygun araç bulunamadı.</p>
      )}
    </div>
  )
}

export default CarsPage
