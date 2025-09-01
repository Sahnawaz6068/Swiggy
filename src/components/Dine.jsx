import React from 'react';
import { restaurants } from '../utils/DineData';
import DineCard from './DineCard';

const Dine = () => {
  return (
    <div className='flex flex-wrap mt-4 justify-center items-center'>
      {restaurants.map((restaurant) => (
        // Pass the entire 'restaurant' object
        <DineCard data={restaurant} key={restaurant.info.id} />
      ))}
    </div>
  );
};

export default Dine;