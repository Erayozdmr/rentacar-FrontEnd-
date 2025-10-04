import prisma from "../../../../lib/prisma";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password, firstname, lastname } = body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ message: "Kullanıcı Bulunuyor" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: { email, password: hashedPassword, firstname, lastname }
    });

    return NextResponse.json({ message: "Kullanıcı Başarıyla Oluşturuldu" }, { status: 200 });
  } catch (error) {
    console.log("REGISTER ERROR:", error);
    return NextResponse.json({ message: "Error", error: error.message }, { status: 500 });
  }
}
