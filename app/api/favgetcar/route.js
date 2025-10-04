import { NextResponse } from "next/server"
import prisma from "../../../lib/prisma";
import jwt from "jsonwebtoken"




export async function GET(req) {
    try {

        const authHeader = req.headers.get("authorization")
        const token = authHeader?.split(" ")[1]
console.log("authHeader:", authHeader)
        if (!token) {
            return NextResponse.json({message:"Giriş Yapılmamış"},{status:409})
        }
console.log("token:", token)
        const decoded= jwt.verify(token,process.env.JWT_SECRET)
console.log("decoded:", decoded)
        const favorites = await prisma.favorite.findMany({
            where:{
                userId:decoded.userId
            },
            
                include: {
    user: true, // doğru alan adı
    car: true   // doğru alan adı
  }
            
        })
        return NextResponse.json(favorites,{status:200})
         
    }catch (error) {
  console.error("FavGetCar Error:", error); // <-- Hata detayını console’a bas
  return NextResponse.json({ message: "Server Error", error: error.message }, { status: 500 });
}
 
}