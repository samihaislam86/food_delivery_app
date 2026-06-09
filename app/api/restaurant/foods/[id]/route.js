import { connectionStr } from "../../../../../lib/db";
import { foodSchema } from "../../../../../lib/foodsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request, content){
    try {
        const { id } = await content.params;
        await mongoose.connect(connectionStr ,{useNewUrlParser:true});
        const result = await foodSchema.find({ resto_id: id });
        return NextResponse.json({ result, success: true });
    } catch(err) {
        return NextResponse.json({ error: err.message });
    }
}

export async function DELETE(request, content){
    try {
        const { id } = await content.params;
        await mongoose.connect(connectionStr);
        const result = await foodSchema.deleteOne({ _id: id });
        let success = result.deletedCount > 0;
        return NextResponse.json({ result, success });
    } catch(err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
