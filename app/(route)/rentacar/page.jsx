"use client"
import React, { useEffect, useState } from "react"
import { FaTachometerAlt, FaCogs, FaDollarSign } from "react-icons/fa"
import { motion } from "framer-motion"
import Favbutton from "../../components/FavoriteButton/Favbutton"

const Rentacar = () => {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch("/api/getcars")
        const data = await res.json()
        setCars(data)
        setLoading(false)
      } catch (err) {
        console.log(err)
        setLoading(false)
      }
    }
    fetchCars()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-10 text-center">Araç Filomuz</h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {cars.map((car, index) => (
          <motion.div
            key={car.id}
            className="relative overflow-hidden rounded-2xl shadow-xl bg-white cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={car.resim[0] || "/placeholder.jpg"}
              alt={car.model}
              className="w-full h-56 object-cover"
            />
            
            <div className="p-5">
              <h2 className="text-2xl font-semibold mb-3">{car.model} {car.tip}</h2>
              <div className="flex justify-between text-gray-600 mb-2">
                <span className="flex items-center gap-1">
                  <FaTachometerAlt />
                  {car.km} km
                </span>
                <span className="flex items-center gap-1">
                  <FaCogs />
                  {car.sanzumantipi}
                </span>
              </div>
              <div className="text-blue-600 font-bold text-xl flex items-center gap-1">
                <FaDollarSign />
                {car.gunlukucret} TL / gün
              </div>
              <div>
                <Favbutton carId={car.id} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Rentacar
