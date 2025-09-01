import React from "react";
import info from "../utils/Grocery";
import GroceryCard from "./GroceryCard";
const Grocery1 = () => {
  return (
    <div className="mt-20 w-[80%] container mx-auto">
      <h1 className="text-2xl font-semibold ">Shop on Instamart</h1>
      <div className="w-[80%] container mx-auto flex flex-nowrap overflow-x-auto mt-4  gap-3">
        {info.map((items) => (
          <GroceryCard data={items} key={items.id} />
        ))}
      </div>
    </div>
  );
};

export default Grocery1;
