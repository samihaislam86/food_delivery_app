

import {NextResponse } from "next/server"
import {restaurantSchema} from "../../../lib/restaurantsModel"
import connectDB from "../../../lib/db"

export async function GET(request){
    let queryParams=request.nextUrl.searchParams
    console.log(queryParams.get("restaurant"))
    let filter={}
    if (queryParams.get("location")){
        let city=queryParams.get("location")
        filter= {city:{$regex:new RegExp(city,"i")}}
    }else if(queryParams.get("restaurant")){
        let name=queryParams.get("restaurant")
        filter= {name:{$regex:new RegExp(name,"i")}}


    }
    await connectDB()
    const result = await restaurantSchema.find(filter);
    return NextResponse.json({success:true, result})
}


