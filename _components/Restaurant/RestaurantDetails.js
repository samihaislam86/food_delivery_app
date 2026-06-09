"use client";
import { use } from "react";

const RestaurantDetails = (props) => {
    const { name } = use(props.params);

    return (
        <div className="hero-details">
            <div>
                <h1>{decodeURIComponent(name)}</h1>
                
            </div>
        </div>
    );
};

export default RestaurantDetails;