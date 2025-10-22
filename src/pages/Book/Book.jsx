import React from 'react';
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router';


const Book = ({singleData}) => {
    
    return (
        <Link to={`/bookDetails/${singleData.bookId}`}>
  <div className="card bg-base-100 w-96 shadow-sm border border-gray-200 rounded-xl transform transition duration-300 hover:-translate-y-2 hover:shadow-lg cursor-pointer">
    <figure className="p-4 bg-gray-100">
      <img
        className="h-[166px] object-contain"
        src={singleData.image}
        alt={singleData.bookName}
      />
    </figure>

    <div className="card-body">
      <div className="flex justify-center gap-3 flex-wrap">
        {singleData.tags.map((tag, index) => (
          <button
            key={index}
            className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition"
          >
            {tag}
          </button>
        ))}
      </div>

      <h2 className="card-title mt-3 text-lg font-semibold">
        {singleData.bookName}
        <div className="badge badge-secondary ml-3">{singleData.yearOfPublishing}</div>
      </h2>

      <p className="text-gray-600 text-sm">Book by: {singleData.publisher}</p>

      <div className="card-actions justify-end items-center mt-2">
        <div className="badge badge-outline">{singleData.category}</div>
        <div className="badge badge-outline flex items-center gap-1">
          {singleData.rating}
          <FaStar className="text-yellow-500" />
        </div>
      </div>
    </div>
  </div>
</Link>

    );
};

export default Book;