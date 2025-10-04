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

const RegisterSchema = z.object({
  email: z.string().min(2, "Email 2 karakterden kısa olamaz").email("Lütfen Mail kurallarına uygun bir yapı girin"),
  password:z.string().min(2,"Lütfen Şifre giriniz"),
  firstname:z.string().min(1,"Lütfen Adınızı Giriniz"),
  lastname:z.string().min(1,"Lütfen Soyadınızı Giriniz"),
})

export default function RegisterForm() {
  const form = useForm({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: "",
      password:"",
      firstname:"",
      lastname:"",
    },
  })

  const onSubmit = async (values) => {
    try {
            const res = await fetch("/api/auth/register",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            email:values.email
            ,password:values.password
            ,firstname:values.firstname
            ,lastname:values.lastname
        })

    })
    const data = await res.json()
    if (data) {
        setMessage("Başarılı")
    }
    route.push("/login")
    } catch (error) {
        setError(error)
        console.log(error)
    }
console.log(message)
    console.log(values)
  }
  const route =useRouter()
    const [error,setError]=useState()
    const [message,setMessage]=useState()
  return (
    <div className="max-w-md mx-auto mt-20 ">
      <h1 className="text-3xl font-bold text-center mb-6">Kayıt Ol</h1>

      {/* Form Provider */}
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
          <FormField
            control={form.control}
            name="firstname"
            
            render={({ field }) => (
              <FormItem>
                <FormLabel>İsminiz</FormLabel>
                <FormControl>
                  <Input  {...field} placeholder="Eray" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastname"
            
            render={({ field }) => (
              <FormItem>
                <FormLabel>Soyadınız</FormLabel>
                <FormControl>
                  <Input  {...field} placeholder="Özdemir" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full">
           Kayıt Ol
          </Button>
          <Link href="/login" >
          <Button className="w-full bg-white text-black hover:bg-gray-100">
             Giriş Yap
          </Button>
        </Link>
        </form>
      </Form>
    </div>
  )
}
