'use client'

import Link from "next/link";


import { useCart } from "../lib/cartcontext";

const CustomerHeader = (props) => {
  const {cartCount} =useCart()
  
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
          <Link href="/cart">Cart({cartCount})</Link>
        </li>
        <li className="header-li">
          <Link href="/restaurant">Add Restaurant</Link>
        </li>
        {/* {
          <Link href="/">About</Link>
          : <link href="/"></link>
        }  */}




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