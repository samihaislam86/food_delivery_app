import CustomerHeader from "../_components/CustomerHeader";
import RestaurantFooter from "../_components/RestaurantFooter";

const Cartpage=()=>{
    return(
        <div>
            
            <h1 style={{textAlign :"center"}}>Your <span style={{color:"orange"}}><i>CART</i></span></h1>

            <div className="cart-box">
                <h1>Food Name</h1>
                <p>
                    jkdbehwcbhebchebchbchbc
                    
                </p>
                <button className="cart-button">Remove from cart</button>
                <button className="cart-button">Add More</button>


            </div>





            <RestaurantFooter/>
        </div>

    )
}
export default Cartpage;