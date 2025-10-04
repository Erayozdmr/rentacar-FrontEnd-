"use client"
import React, { useEffect, useState } from "react"
import { FaRegHeart } from "react-icons/fa"

const Favorite = () => {
  const [favorites, setFavorites] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) return
        const res = await fetch("/api/favgetcar", {
          headers: { Authorization: `Bearer ${token}` }
        })
        const data = await res.json()
        setFavorites(data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchFavorites()
  }, [])

  return (
    <div className="z-50">
      <FaRegHeart
        className="cursor-pointer"
        size={25}
        onClick={() => setOpen(true)}
      />

      {/* Overlay */}
      <div
        className={`fixed inset-0  bg-opacity-30 transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Right-side panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="text-xl font-semibold">Favorileriniz</h2>
          <button
            className="text-gray-600 hover:text-gray-900"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
        <div className="p-4 flex flex-col gap-2">
          {favorites.length > 0 ? (
            favorites.map((fav) => (
              <div
                key={fav.id}
                className="border p-2 rounded flex items-center gap-2"
              >
                <img
                  src={fav.car.resim[0]}
                  alt={fav.car.model}
                  className="w-20 h-12 object-cover"
                />
                <span>{fav.car.model}</span>
                <span>{fav.car.yil}</span>
              </div>
            ))
          ) : (
            <p>Henüz favori eklemediniz.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Favorite
