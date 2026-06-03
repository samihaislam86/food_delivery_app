import { NextResponse } from "next/server"
import { restaurantSchema } from "@/app/lib/restaurantsModel"
import { foodSchema } from "@/app/lib/foodsModel"
import connectDB from "@/app/lib/db"


export async function GET(request,content){
    console.log(content.params.id)
    const {id} = await content.params
    await connectDB()
    const result = await restaurantSchema.findOne({_id:id});
    const fooditem = await foodSchema.find({resto_id:id});
    return NextResponse.json({success:true,result,fooditem})
}