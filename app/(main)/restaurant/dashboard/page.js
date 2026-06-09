'use client'
import RestaurantHeader from "../../../../_components/Restaurant/RestaurantHeader";
import './../style.css'
import AddFoodItem from "../../../../_components/Restaurant/AddFoodItem";
import FoodItemList from "../../../../_components/Restaurant/FoodItemList";
import { useState } from "react";
const Dashboard=()=>{
    const [addItem, setAddItem] = useState(false);
    
    return(
        <>
        <RestaurantHeader/>
        <button onClick={()=>setAddItem(true)}>Add Food Item</button>
        <button onClick={()=>setAddItem(false)}>Dashboard</button>
        
        {
            addItem ?<AddFoodItem setAddItem={setAddItem}/>:<FoodItemList/>
        }
               
        </>
    )
}

export default Dashboard;