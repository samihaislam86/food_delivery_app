"use client";
import { useState } from "react";
import RestaurantLogin from "../../../_components/Restaurant/RestaurantLogin";
import RestaurantSignUp from "../../../_components/Restaurant/RestaurantSignup";
import RestaurantHeader from "../../../_components/Restaurant/RestaurantHeader";
import RestaurantFooter from "../../../_components/Restaurant/RestaurantFooter";
const Restaurant = () => {
  const [login, setLogin] = useState(true);

  return (
    <>
      <div className="container">
        <RestaurantHeader/>
        <h1>Restaurant Login / Signup page</h1>
        {login ? <RestaurantLogin /> : <RestaurantSignUp />}

        <button className="button-link" onClick={() => setLogin(!login)}>
          {login ? "Already have Account? Login" : "Do not have account? SignUp"}
        </button>
      </div>
      <RestaurantFooter/>
    </>
  );
};

export default Restaurant;
