"use client"
import { Button } from '../../../components/ui/button'
import React, { useEffect, useState } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'

const FavButton = ({ carId }) => {
  const [isFavorite, setIsFavorite] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      setLoading(false)
      return
    }

    const checkFavorite = async () => {
      try {
        const res = await fetch(`/api/fav/check?carId=${carId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        const data = await res.json()
        setIsFavorite(data.isFavorite)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }

    checkFavorite()
  }, [carId])

  const toggleFavorite = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) return

      const res = await fetch("/api/fav", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ carId })
      })

      if (res.ok) {
        setIsFavorite(prev => !prev)
      }
    } catch (error) {
      console.log(error)
    }
  }

  if (loading) return null

  return (
    <div>
      {localStorage.getItem("token") && (
        <Button onClick={toggleFavorite}>
          {isFavorite ? <FaHeart /> : <FaRegHeart />}
        </Button>
      )}
    </div>
  )
}

export default FavButton
