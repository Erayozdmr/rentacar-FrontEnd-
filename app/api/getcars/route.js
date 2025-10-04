import { NextResponse } from "next/server"
import prisma from "../../../lib/prisma"


export async function GET(req) {
    try {
        const cars=await prisma.Car.findMany({
            orderBy:{createdAt:"desc"}
        })
        return NextResponse.json(cars,{status:200})
    } catch (error) {
        return NextResponse.json({message:"error",error:error},{status:500})
    }
}
