import React from "react";

const GroceryCard = ({ data }) => {
  return (
    <div className="">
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
      <h2 className="flex justify-center font-bold text-gray-800">{data.action.text}</h2>
    </a>
    </div>
  );
};

export default GroceryCard;
