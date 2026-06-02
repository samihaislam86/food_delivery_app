import Link from "next/link";




const CustomerHeader =()=>{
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
          <Link href="/">Login/Signup</Link>
        </li>
        <li className="header-li">
          <Link href="/">Cart</Link>
        </li>
        <li className="header-li">
          <Link href="/">Add Restaurant</Link>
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