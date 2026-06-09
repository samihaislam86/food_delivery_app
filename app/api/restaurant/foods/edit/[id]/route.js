
import { foodSchema } from "../../../../../../lib/foodsModel";
import { NextResponse } from "next/server";
import connectDB from "../../../../../../lib/db";

export async function GET(request, content) {
    try {
        const { id } = await content.params; 

        await connectDB();

        const result = await foodSchema.findOne({ _id: id });

        if (!result) {
            return NextResponse.json(
                { error: "Food item not found", success: false },
                { status: 404 }
            );
        }

        return NextResponse.json({ result, success: true });

    } catch (err) {
        console.error("GET Error:", err);
        return NextResponse.json(
            { error: err.message, success: false },
            { status: 500 }
        );
    }
}

export async function PUT(request, content) {
    try {
        const { id } = await content.params; 
        const payload = await request.json();   
        await connectDB();
        const result = await foodSchema.findOneAndUpdate({ _id: id } , payload);

        if (!result) {
            return NextResponse.json(
                { error: "Food item not found", success: false },
                { status: 404 }
            );
        }

        return NextResponse.json({ result, success: true });

    } catch (err) {
        console.error("PUT Error:", err);
        return NextResponse.json(
            { error: err.message, success: false },
            { status: 500 }
        );
    }

  
}
