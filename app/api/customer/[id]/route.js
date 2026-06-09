import { NextResponse } from "next/server"
import { restaurantSchema } from "../../../../lib/restaurantsModel"
import { foodSchema } from "../../../../lib/foodsModel"
import connectDB from "../../../../lib/db"


export async function GET(request,content){
    
    const {id} = await content.params
    await connectDB()
    const result = await restaurantSchema.findOne({_id:id});
    const fooditem = await foodSchema.find({resto_id:id});
    return NextResponse.json({success:true,result,fooditem})
}