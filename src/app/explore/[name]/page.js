"use client";
import RestaurantDetails from "@/app/_components/RestaurantDetails";
import { useEffect, use, useState } from "react";
import CustomerHeader from "@/app/_components/CustomerHeader";

const Detailspage = (props) => {
  const searchParams = use(props.searchParams);
  const id = searchParams.id;
  const [restaurantDetails, setRestaurantDetails] = useState();
  const [foodItems, setFoodItems] = useState([]);

  useEffect(() => {
    loadRestaurantDetails();
  }, []);

  const loadRestaurantDetails = async () => {
    console.log(id);
    let response = await fetch(`http://localhost:3000/api/customer/${id}`);
    response = await response.json();
    console.log("API response:", response);
    if (response.success) {
      setRestaurantDetails(response.result);
      setFoodItems(response.fooditem || []);
    }
  };

  return (
    <div>
        <CustomerHeader />
      <div>
        <RestaurantDetails params={props.params} />
      </div>
      <div style={{ textAlign: "center", margin: "20px", color: "orange" }}>
        <h1>
          <u>OUR MENU</u>
        </h1>
      </div>

      <div className="restaurant-detailspage">
        {foodItems.map((item) => {
          return (
            <div className="restaurant-detailspage-box">
              <img className="img-details" src={item.imgURL} alt={item.name} />
              <div >
                <h1 style={{textAlign: "center"}}>{item.name}</h1>
                <div style={{margin: "20px"}}><b>Price: </b>{item.price}</div>
                <div style={{margin: "20px"}}><b>Details:</b> {item.description}</div>
              </div>
              <button className="addtocart-button">Add To Cart</button>
            </div>
          );
        })}
      </div>
      <div className="restaurant-details-footer">
        <h2>Contact Us</h2>
      </div>
      <div className="restaurant-details-footer">
        <h3>Call at: {restaurantDetails?.contact}</h3>
        <h3>{restaurantDetails?.city}</h3>
        <h3>Locate us: {restaurantDetails?.address}</h3>
        <h3>Email at: {restaurantDetails?.email}</h3>
      </div>
    </div>
  );
};

export default Detailspage;
