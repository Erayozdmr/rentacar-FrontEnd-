import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";
import jwt from "jsonwebtoken";

function verifyTokenAndGetUserId(token) {
  try {
    const secret = process.env.JWT_SECRET;
    const decoded = jwt.verify(token, secret);
    return decoded.userId;
  } catch (error) {
    return null;
  }
}

export async function POST(req) {
  const token = req.headers.get("Authorization")?.split(" ")[1];
  const userId = verifyTokenAndGetUserId(token);

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { carId } = body;

  if (!carId) {
    return NextResponse.json({ message: "carId is required" }, { status: 400 });
  }

  // Önce favori var mı kontrol et
  const existingFavorite = await prisma.Favorite.findFirst({
    where: { userId, carId },
  });

  if (existingFavorite) {
    // Var ise sil
    await prisma.Favorite.delete({
      where: { id: existingFavorite.id },
    });
    return NextResponse.json({ message: "Favoriden kaldırıldı" }, { status: 200 });
  } else {
    // Yoksa oluştur, connect ile ilişkilendir
    await prisma.Favorite.create({
      data: {
        user: { connect: { id: userId } },
        car: { connect: { id: carId } },
      },
    });
    return NextResponse.json({ message: "Favoriye eklendi" }, { status: 200 });
  }
}
