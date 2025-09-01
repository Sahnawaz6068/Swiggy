import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";

const Restauant = () => {

    const [resData,setResData]=useState([]);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://www.swiggy.com/dapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=25.6039168&lng=85.1360248&carousel"
        );
        const data = await res.json();
        setResData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);


if(!resData){
    return <div className="bg-red-500">omething wrong </div>
}
  return <div className="flex flex-wrap w-full container max-w-screen-xl mx-auto ">
    {resData.map((itmes)=>(
        <RestaurantCard resInfo={itmes.info} key={itmes?.info?.id}></RestaurantCard>
        
    ))}
  </div>;
};

export default Restauant;
