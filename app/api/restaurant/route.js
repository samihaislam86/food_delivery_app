
import { restaurantSchema } from "../../../lib/restaurantsModel";

import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";

export async function GET() {
    try {
        await connectDB();
        const data = await restaurantSchema.find();
        return NextResponse.json({ result: data });
    } catch (err) {
        console.error("DB Error:", err)
        return NextResponse.json({ error: err.message }, { status: 500 })
    }
}

export async function POST(request) {
    try {
        const payload = await request.json();
        
        await connectDB();

        let result;
        if (payload.login) {
            result = await restaurantSchema.findOne({
                email: payload.email,
                password: payload.password
            });

            if (!result) {
                return NextResponse.json(
                    { error: "Invalid email or password", success: false },
                    { status: 401 }
                );
            }
        } else {
            const restaurant = new restaurantSchema(payload);
            result = await restaurant.save();
        }

        return NextResponse.json({ result, success: true });

    } catch (err) {
        console.error("POST Error:", err);
        return NextResponse.json(
            { error: err.message, success: false },
            { status: 500 }
        );
    }
}