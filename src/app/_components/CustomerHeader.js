'use client'

import Link from "next/link";
import { useEffect,useState } from "react";

const CustomerHeader = (props) => {
  // const cartStorage=JSON.parse(localStorage.getItem('cart')|'[]');

  const [cartNumber, setCartNumber] = useState(0)
  const [cartItem, setCartItem] = useState([])


  useEffect(() => {
    const cartStorage = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartNumber(cartStorage.length);
    setCartItem(cartStorage);
  }, []);



  useEffect(() => {
    if (props.cartData) {
        if (cartNumber) {
            
            if (cartItem.length > 0 && cartItem[0].resto_id != props.cartData.resto_id) {
                localStorage.removeItem('cart');
                setCartNumber(1);
                setCartItem([props.cartData]);
                localStorage.setItem('cart', JSON.stringify([props.cartData]));
            } else {
                let localCartItem = [...cartItem]; 
                localCartItem.push(JSON.parse(JSON.stringify(props.cartData)));
                setCartItem(localCartItem);
                setCartNumber(cartNumber + 1);
                localStorage.setItem('cart', JSON.stringify(localCartItem));
            }
        } else {
            setCartNumber(1);
            setCartItem([props.cartData]);
            localStorage.setItem('cart', JSON.stringify([props.cartData]));
        }
    }
}, [props.cartData]);

useEffect(()=>{
  if(props.removeCartData){
    let localCartItem=cartItem.filter((item)=>{
      return item._id != props.removeCartData

    })
    setCartItem(localCartItem)
    setCartNumber(cartNumber-1)
    localStorage.setItem('cart',JSON.stringify(localCartItem))
    if (localCartItem.length==0){
      localStorage.removeItem('cart')

    }
  }

},[props.removeCartData])






  return (
    <div className="header-wrapper">

      <div className="logo">
        {/* <img style={{ width: 100 }} src="" /> */}
        <h2>img</h2>
      </div>
      <ul className="header-ul">
        <li className="header-li">
          <Link href="/">Home</Link>
        </li>
        <li className="header-li">
          <Link href="/restaurant">Login/Signup</Link>
        </li>
        <li className="header-li">
          <Link href="/cart">Cart({cartNumber?cartNumber:0})</Link>
        </li>
        <li className="header-li">
          <Link href="/restaurant">Add Restaurant</Link>
        </li>
        <li className="header-li">
          <Link href="/">About</Link>
        </li>
        <li className="header-li">
          <Link href="/">Help</Link>
        </li>
      </ul>
    </div>
  );
}

export default CustomerHeader;