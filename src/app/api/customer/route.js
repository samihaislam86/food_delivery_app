// import { NextResponse } from "next/server"
// import { restaurantSchema } from "@/app/lib/restaurantsModel"
// import connectDB from "@/app/lib/db"

// export async function GET(request) {
//     try {
//         let queryParams = request.nextUrl.searchParams
//         let filter = {}

//         if (queryParams.get("location")) {
//             let city = queryParams.get("location")
//             filter = { city: { $regex: new RegExp(city, "i") } }
//         } else if (queryParams.get("restaurant")) {
//             let name = queryParams.get("restaurant")
//             filter = { name: { $regex: new RegExp(name, "i") } }
//         }

//         await connectDB()
//         const result = await restaurantSchema.find(filter);
//         return NextResponse.json({ success: true, result })

//     } catch (err) {
//         console.error("Customer GET Error:", err.message)

//         // ✅ wait 3 seconds and retry once
//         await new Promise(r => setTimeout(r, 3000));
        
//         try {
//             await connectDB()
//             let queryParams = request.nextUrl.searchParams
//             let filter = {}

//             if (queryParams.get("location")) {
//                 filter = { city: { $regex: new RegExp(queryParams.get("location"), "i") } }
//             } else if (queryParams.get("restaurant")) {
//                 filter = { name: { $regex: new RegExp(queryParams.get("restaurant"), "i") } }
//             }

//             const result = await restaurantSchema.find(filter);
//             return NextResponse.json({ success: true, result })

//         } catch (err2) {
//             return NextResponse.json(
//                 { error: err2.message, success: false },
//                 { status: 500 }
//             )
//         }
//     }
// }





import {NextResponse } from "next/server"
import {restaurantSchema} from "@/app/lib/restaurantsModel"
import connectDB from "@/app/lib/db"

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


