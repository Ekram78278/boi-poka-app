import React from 'react';
import { FaStar } from "react-icons/fa";


const Book = ({singleData}) => {
    console.log(singleData)
    return (
        <div className="card bg-base-100 w-96 shadow-sm border-gray-200">
  <figure className='p-4 bg-gray-100'>
    <img
    className='h-[166px]'
      src={singleData.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <div className='flex justify-center gap-6'>
        {
            singleData.tags.map(tag => <button>{tag}</button>)
        }
    </div>
    <h2 className="card-title">
      {singleData.bookName}
      <div className="badge badge-secondary ml-3 ">{singleData.yearOfPublishing}</div>
    </h2>
    <p>Book by: {singleData.publisher}</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{singleData.category}</div>
      <div className="badge badge-outline">{singleData.rating}<FaStar />
</div>
    </div>
  </div>
</div>
    );
};

export default Book;