import React from "react";

const RestaurantCard = ({ resInfo }) => {
  const {
    name,
    cloudinaryImageId,
    cuisines,
    avgRating,
    costForTwo,
    areaName,
  } = resInfo || {};

  return (
    <div className="w-64 bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow m-4">
      {/* Restaurant Image */}
      <img
        className="w-full h-40 object-cover"
        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${cloudinaryImageId}`}
        alt={name}
      />

      {/* Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-sm text-gray-600 truncate">
          {cuisines?.join(", ")}
        </p>

        <div className="flex justify-between items-center mt-2 text-sm">
          <span className="bg-green-500 text-white px-2 py-0.5 rounded-md text-xs">
            ⭐ {avgRating}
          </span>
          <span>{costForTwo}</span>
        </div>

        <p className="text-xs text-gray-500 mt-1">{areaName}</p>
      </div>
    </div>
  );
};

export default RestaurantCard;
