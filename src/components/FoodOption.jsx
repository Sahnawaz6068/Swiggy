import React from "react";

const FoodOption = ({ data }) => {
  return (

    <a
      href={data?.action?.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
    >
      <img
        src={`https://media-assets.swiggy.com/swiggy/image/upload/${data.imageId}`}
        alt={data.accessibility?.altText || data.action.text}
        className="w-full h-40 object-contain rounded-lg group-hover:scale-105 transition-transform duration-200"
      />
      <p className="mt-2 text-center text-sm font-medium text-gray-800 group-hover:text-orange-600">
        {data.action.text}
      </p>
    </a>
  );
};

export default FoodOption;
