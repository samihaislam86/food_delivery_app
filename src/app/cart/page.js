"use client";
import CustomerHeader from "../_components/CustomerHeader";
import RestaurantFooter from "../_components/RestaurantFooter";
import { useRouter } from "next/navigation"; 
import { useCart } from "../lib/cartcontext";
const Cartpage = () => {
    const {cartItems,removeFromCart}=useCart();
    const router = useRouter(); 
    
    return (
        <div>
            <CustomerHeader/>
            <h1 style={{ textAlign: "center" }}>
                Your <span style={{ color: "orange" }}><i>CART</i></span>
            </h1>
            

            {cartItems.length === 0 ? (
                <h2 style={{ textAlign: "center", marginTop: "50px" }}>
                    Your cart is empty!
                </h2>
            ) : (
                <div>
                    {cartItems.map((item) => (
                        <div key={item._id} className="cart-box">
                            <img src={item.imgURL} alt={item.name} width="100" height="100" style={{ objectFit: "cover" }} />
                            <div>
                                <h2>{item.name}</h2>
                                <p><b>Price:</b> {item.price}</p>
                                <p><b>Details:</b> {item.description}</p>
                            </div>
                            <button
                                className="cart-button"
                                onClick={() => removeFromCart(item._id)}
                            >
                                Remove from cart
                            </button>
                        </div>
                    ))}

                    
                    <h2 style={{ textAlign: "center", margin: "20px" }}>
                        Total: {cartItems.reduce((total, item) => total + Number(item.price), 0)} BDT
                    </h2>
                </div>
            )}

            <button className="cart-button" onClick={() => router.back()}>
                Go Back
            </button>

            <RestaurantFooter />
        </div>
    );
};

export default Cartpage;