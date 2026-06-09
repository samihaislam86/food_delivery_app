
import { foodSchema } from "../../../../lib/foodsModel";
import { NextResponse } from "next/server";
import connectDB from "../../../../lib/db";


export async function POST(request) {
    try {
        const payload = await request.json();
        await connectDB();                      
        const food = new foodSchema(payload);
        const result = await food.save();
        return NextResponse.json({ result, success: true });
    } catch (err) {
        console.error("Error:", err.message);
        return NextResponse.json(
            { error: err.message, success: false },
            { status: 500 }             
        );
    }
}