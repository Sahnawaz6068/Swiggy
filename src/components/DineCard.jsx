import React from "react";

const DineCard = ({ data }) => {
  // This check now works correctly because 'data' is the full object
  const isClickable = data.cta?.link;

  const CardContent = () => (
    <div className="bg-white shadow-md rounded-2xl m-4 p-3 max-w-72 hover:shadow-lg transition">
      <img
        className="rounded-xl object-cover w-full h-40"
        src={
          data.info.mediaFiles?.[0]?.url
            ? `https://media-assets.swiggy.com/swiggy/image/upload/${data.info.mediaFiles[0].url}`
            : "/placeholder.jpg"
        }
        alt={data.info.name}
      />
      {/* Add .info to access all these properties */}
      <h3 className="mt-3 text-lg font-semibold truncate">{data.info.name}</h3>
      <p className="text-sm text-gray-600">
        ⭐ {data.info.rating?.value} • {data.info.rating?.countDescription}
      </p>
      <p className="text-sm text-gray-600">{data.info.costForTwo}</p>
      <p className="text-sm text-gray-500 truncate">
        {data.info.cuisines?.join(", ")}
      </p>
      <p className="text-xs text-gray-400">{data.info.locality}</p>
      <p className="text-xs text-gray-400">{data.info.locationInfo?.distanceString}</p>
    </div>
  );

  if (isClickable) {
    return (
      <a
        href={data.cta.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex"
      >
        <CardContent />
      </a>
    );
  }

  return (
    <div className="flex opacity-50 cursor-not-allowed">
      <CardContent />
    </div>
  );
};

export default DineCard;