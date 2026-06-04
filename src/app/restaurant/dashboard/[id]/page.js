"use client";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";  
import { useEffect } from "react";
import { use } from "react";

const EditFoodItem = (props) => {
  const { id: foodItemId } = use(props.params); 
  console.log(foodItemId);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    handleLoadFoodItem();
  }, []);

  const handleLoadFoodItem = async () => {
    let response = await fetch(
      `http://localhost:3000/api/restaurant/foods/edit/${foodItemId}`
    );
    response = await response.json();
    if (response.success) {
      reset(response.result);
      
    }
  };

  const handleEditItem = async (formData) => {
    console.log(formData); 
    let response = await fetch(
      `http://localhost:3000/api/restaurant/foods/edit/${foodItemId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );
    response = await response.json();
    if (response.success) {
      alert("Food Item Updated Successfully!!");
      router.push("/restaurant/dashboard");
    }
  };

  return (
    <div className="container">
      <h1>Update a food item</h1>
      <div className="input-wrapper">
        <input
          className="input-field"
          type="text"
          placeholder="Enter Food Name"
          {...register("name", { required: "Food name is required!!" })}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
      </div>
      <div className="input-wrapper">
        <input
          className="input-field"
          type="text"
          placeholder="Enter Food Price"
          {...register("price", { required: "Food price is required!!" })}
        />
        {errors.price && <p style={{ color: "red" }}>{errors.price.message}</p>}
      </div>
      <div className="input-wrapper">
        <input
          className="input-field"
          type="text"
          placeholder="Enter Food Description"
          {...register("description", {
            required: "Description is required!!",
          })}
        />
        {errors.description && (
          <p style={{ color: "red" }}>{errors.description.message}</p>
        )}
      </div>
      <div className="input-wrapper">
        <input
          className="input-field"
          type="text"
          placeholder="Enter Food imgURL"
          {...register("imgURL", { required: "Image URL is required!!" })}
        />
        {errors.imgURL && (
          <p style={{ color: "red" }}>{errors.imgURL.message}</p>
        )}
      </div>
      <div className="input-wrapper">
        <button className="button" onClick={handleSubmit(handleEditItem)}>
          Update Food Item
        </button>
        <button className="button" onClick={() => router.push("/restaurant/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default EditFoodItem;
