"use client";
import CustomerBody from "../../_components/Customer/CustomerBody";
import CustomerHeader from "../../_components/Customer/CustomerHeader";
import RestaurantFooter from "../../_components/Restaurant/RestaurantFooter";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [locations, setLocations] = useState([]);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    loadRestaurants();
    loadLocations();
  }, []);

  const loadLocations=async()=>{
    try {
      let response = await fetch(`http://localhost:3000/api/customer`);
      response = await response.json();
      if (response.success) {
        setLocations(response.result);
      }
    } catch (error) {
      console.error("Error loading locations:", error);
    }

  };

  const loadRestaurants = async () => {
    try {
      let response = await fetch(`http://localhost:3000/api/customer`);
      response = await response.json();
      if (response.success) {
        setRestaurants(response.result);
      }
    } catch (error) {
      console.error("Error loading restaurants:", error);
    }
  };

  const filteredRestaurants = restaurants.filter((item) => {
  return (
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.city?.toLowerCase().includes(search.toLowerCase())
  );
});

  return (
    <main>
      <CustomerHeader />
      <div>
        <CustomerBody search={search} setSearch={setSearch} />
      </div>
      <div style={{ textAlign: "center", margin: "20px" }}>
        <h1>RESTAURANTS</h1>
      </div>
      
      <div  className="restaurant-container">
        {filteredRestaurants.map((item) => {
          return (
            <div  onClick={()=>router.push(`/explore/${item.name}/?id=${item._id}`)} key={item._id} className="restaurant-card">
              <h1>{item.name}</h1>
              <p>{item.city}</p>
              <p>Address:{item.address}</p>
              <p>Number:{item.contact}</p>
            </div>
          );
        })}
      </div>

      <RestaurantFooter />
    </main>
  );
}
