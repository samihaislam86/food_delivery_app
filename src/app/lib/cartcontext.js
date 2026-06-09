'use client'
import { useEffect,useState,useContext,createContext } from "react"


const CartContext=createContext();

export const CartProvider=({children})=>{
    const [cartItems, setCartItems] = useState([]);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const cart=JSON.parse(localStorage.getItem('cart')||'[]');
        setCartItems(cart);
        setCartCount(cart.length);
      
    }, [])

    const addToCart = (item) => {
    if (cartItems.length > 0 && cartItems[0].resto_id !== item.resto_id) {
        localStorage.removeItem('cart');
        const newCart = [item];
        setCartItems(newCart);
        setCartCount(1);
        localStorage.setItem('cart', JSON.stringify(newCart));
    } else {
        const updatedCart = [...cartItems, item];
        setCartItems(updatedCart);
        setCartCount(updatedCart.length);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
};

    const removeFromCart=(id)=>{
        const updatedCart=cartItems.filter((item)=>item._id!==id);
        setCartItems(updatedCart);
        setCartCount(updatedCart.length);
        localStorage.setItem('cart',JSON.stringify(updatedCart));
        if (updatedCart.length==0){
            localStorage.removeItem('cart');
        }
    }

    return(
        <CartContext.Provider value={{cartItems,cartCount,addToCart,removeFromCart}}>
            {children}
        </CartContext.Provider>
    )
    
}

export const useCart= ()=> useContext(CartContext);
