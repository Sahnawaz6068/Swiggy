import React from "react";
import { Link } from "react-router";

const Headers = () => {
  return (
    <header className="bg-[#ff5200]">
      <div className="flex justify-between items-center container max-w-screen-xl mx-auto py-8">
        <img
          className="w-40 h-14"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"
          alt=""
        />
        <div className="font-serif text-white font-bold text-base flex gap-6 items-center">
          <a target="_blank" href="https://www.swiggy.com/corporate/">
            Swiggy Corporate
          </a>
          <a target="_blank" href="https://partner.swiggy.com/login#/swiggy">
            Partner with as
          </a>
          <a
            className="border border-white py-3 px-4 rounded-md"
            target="_blank"
            href="#"
          >
            Get the App
          </a>
          <a className="bg-black py-3 px-5 rounded-md" target="_blank" href="#">
            Signin
          </a>
        </div>
      </div>
      <div className="relative pt-16 pb-8 ">
        <div>
          <img
            className="h-96 w-60 absolute top-0 left-0"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
            alt=""
          />
          <img
            className="h-96 w-60 absolute top-0 right-0"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
            alt=""
          />
          <div></div>
          <div className="text-5xl text-white font-bold max-w-[60%] text-center container mx-auto">
            Order Food and Groceries.Discover best Restaurants. Swiggy it!
          </div>
          <div className="max-w-[70%] container mx-auto flex justify-center gap-5 mt-8 ">
            <input
              className="bg-white px-4 py-3 rounded-lg text-base font-semibold"
              placeholder="Patna Junction, Fraser Road Area, Patna, Bihar 800001, India"
              type="text"
            />
            <input
              className="bg-white px-4 pr-32 py-2 rounded-lg text-base font-semibold "
              placeholder="Search for restaurant,item and more"
              type="text"
            />
          </div>
        </div>
        <div className="max-w-[80%] container mx-auto flex ">
         <Link to={"./restaurant"}>
            <img
              src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"
              alt=""
            />
    </Link>
          <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
            <img
              src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"
              alt=""
            />
          </a>
          <a href="https://www.swiggy.com/dineout">
            <img
              src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"
              alt=""
            />
          </a>
        </div>
      </div>
      <div></div>
    </header>
  );
};

export default Headers;
//Local host 3000

// #ff5200
// 4px- > 1 in Tailwind
//text-base -->16px
// xl->12 px
