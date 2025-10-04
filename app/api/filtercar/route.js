import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");

    let cars = [];

    if (type) {
      cars = await prisma.car.findMany({
        where: {
          tip: {
            equals: type,
            mode: "insensitive",
          },
        },
        orderBy: { createdAt: "desc" },
      });
    } else {
      cars = await prisma.car.findMany({
        orderBy: { createdAt: "desc" },
      });
    }

    // boş olsa bile [] döndür
    return NextResponse.json(cars || [], { status: 200 });
  } catch (error) {
    console.error("Araçları getirirken hata:", error);

    // hata olsa bile frontend crash olmasın diye [] dön
    return NextResponse.json([], { status: 500 });
  }
}
