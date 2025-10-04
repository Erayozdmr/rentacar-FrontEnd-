import  prisma  from "../../../../lib/prisma";
import jwt from "jsonwebtoken";

export async function GET(req) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1];
    if (!token) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return new Response(JSON.stringify({ error: "Invalid or expired token" }), { status: 401 });
    }

    const url = new URL(req.url);
    const carId = url.searchParams.get("carId");
    if (!carId) return new Response(JSON.stringify({ error: "carId is required" }), { status: 400 });

    const favorite = await prisma.favorite.findUnique({
      where: {
        userId_carId: {
          userId: decoded.userId,
          carId,
        },
      },
    });

    return new Response(JSON.stringify({ isFavorite: !!favorite }), { status: 200 });
  } catch (err) {
    console.log("FavCheck Error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
