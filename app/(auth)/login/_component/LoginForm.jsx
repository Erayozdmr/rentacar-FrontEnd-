"use client"

import React, { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "../../../../components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../../components/ui/form"
import { Input } from "../../../../components/ui/input"
import Link from "next/link"
import { useRouter } from "next/navigation"

const LoginSchema = z.object({
  email: z.string().min(2, "Email 2 karakterden kısa olamaz").email("Lütfen mail kurallarına uygun bir yapı girin"),
  password: z.string().min(2,"Lütfen şifre giriniz")
})

export default function LoginForm() {
  const form = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: ""
    },
  })
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const onSubmit = async (values) => {
    try {
      setMessage("")
      setError("")

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      })

      const data = await res.json()
      if(res.ok){
        localStorage.setItem("token",data.token)
        console.log(data.token)
      }
      if (!res.ok) {
        // Hata durumunu yakala
        setError(data.message || "Giriş yapılamadı")
        return
      }

      // Başarılı giriş
      setMessage(data.message || "Giriş başarılı")
      router.push("/")
    } catch (err) {
      setError("Sunucuya bağlanılamadı")
      console.log(err)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <h1 className="text-3xl font-bold text-center mb-6">Giriş Yap</h1>

      {/* Başarı ve Hata Mesajları */}
      {message && <div className="p-3 mb-4 text-green-700 bg-green-100 rounded">{message}</div>}
      {error && <div className="p-3 mb-4 text-red-700 bg-red-100 rounded">{error}</div>}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="xxx@xxxx.com" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Şifre</FormLabel>
                <FormControl>
                  <Input type="password" {...field} placeholder="********" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full">
            Giriş Yap
          </Button>

          <Link href="/register">
            <Button variant="outline" className="w-full">
              Kayıt Ol
            </Button>
          </Link>
        </form>
      </Form>
    </div>
  )
}
