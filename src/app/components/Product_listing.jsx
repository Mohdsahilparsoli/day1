"use client";
import React, { useEffect, useState } from "react";

const Product_listing = () => {
  const [data, updated] = useState([]);
  useEffect(() => {
    updated([
      {
        id: 1,
        name: "Wireless Headphones",
        price: 2499,
        category: "Electronics",
        image: "https://picsum.photos/seed/headphones/300/200",
        description:
          "High-quality wireless headphones with noise cancellation.",
      },
      {
        id: 2,
        name: "Smartwatch",
        price: 3999,
        category: "Electronics",
        image: "https://picsum.photos/seed/smartwatch/300/200",
        description: "Fitness tracking smartwatch with long battery life.",
      },
      {
        id: 3,
        name: "Running Shoes",
        price: 2999,
        category: "Footwear",
        image: "https://picsum.photos/seed/shoes/300/200",
        description: "Lightweight shoes ideal for running and workouts.",
      },
      {
        id: 4,
        name: "Denim Jacket",
        price: 1999,
        category: "Fashion",
        image: "https://picsum.photos/seed/jacket/300/200",
        description: "Stylish denim jacket for casual outings.",
      },
      {
        id: 5,
        name: "Backpack",
        price: 1499,
        category: "Accessories",
        image: "https://picsum.photos/seed/backpack/300/200",
        description: "Durable and water-resistant backpack for everyday use.",
      },
      {
        id: 6,
        name: "Bluetooth Speaker",
        price: 1799,
        category: "Electronics",
        image: "https://picsum.photos/seed/speaker/300/200",
        description: "Portable Bluetooth speaker with deep bass.",
      },
    ]);
  }, []);

  const category = data.map((curentvalue) => curentvalue.category);

  const filterproduct = (e) => {
    if (e) {
      const newproduct = data.filter((curent) => {
        return (curent.category === e);
      });
      updated(newproduct);
    }else{
            updated(data);

    }
  };

  return (
    <>
      <ul className="mt-5">
        {[...new Set(category)].map((curentvalue, index) => {
          return (
            <li
              className="py-3 cursor-pointer"
              key={index}
              onClick={() => filterproduct(curentvalue)}
            >
              {curentvalue}
            </li>
          );
        })}
      </ul>
      <ul className="flex p-5 gap-4 m-0 w-full items-center flex-wrap ">
        {data.map((curent) => {
          const { id, name, price, category, image, description } = curent;
          return (
            <li key={id} className="max-w-[466px] w-full  group">
              <div className=" p-4  bg-white my-2 rounded-xl  ">
                <div className="max-w-full min-h-[200px] overflow-hidden">
                  <img
                    src={image}
                    alt={name}
                    className="w-full h-full ease-in duration-300 group-hover:scale-110"
                  />
                </div>
                <div>
                  <h2 className="text-xl text-teal-700  my-3">{name}</h2>
                  <span className="block w-fit text-xl text-red-500 m-2 ">
                    {price}
                  </span>
                  <p className="text-xl leading-7">{description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default Product_listing;
