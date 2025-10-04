import prisma from "../../../../lib/prisma";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server"
import jwt from "jsonwebtoken"
export async function POST(request) {
    try {
const {email,password}= await request.json()

const user = await prisma.user.findUnique({
    where:{email}
})

if (!user) {
    return NextResponse.json({message:"Kayıtlı Kullanıcı Yok"},{status:500})
}
const isPasswordValid= await bcrypt.compare(password,user.password)

if (!isPasswordValid) {
    return NextResponse.json({message:"Şifre Hatalı"},{status:409})
}

const token = jwt.sign(
    {userId:user.id,email:user.email},
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES || "1h"
    }
)

return NextResponse.json({message:"Giriş Başarılı",token,user:{id:user.id,email:user.email}},{status:200})

    } catch (error) {
        return NextResponse.json({message:"error",error:error.message},{status:500})
    }
}