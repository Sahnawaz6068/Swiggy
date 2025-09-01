import React from "react";
import FoodOption from "./FoodOption";
import { imageGridCards } from "../utils/foodData";

const FoodCard = () => {
  return (
    <div className="w-[80%] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-6">
      {
        // The variable 'itmes' has been corrected to 'item'
        imageGridCards[0].info.map((item) => (
          <FoodOption data={item} key={item.id} />
        ))
      }
    </div>
  );
};

export default FoodCard;
