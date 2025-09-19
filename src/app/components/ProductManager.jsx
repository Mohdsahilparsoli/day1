"use client";
import React, { useState } from "react";

const ProductManager = () => {
  const [value, setvalue] = useState({
    pname: "",
    pprice: "",
    purl: "",
  });

  const [product, setproduct] = useState([]);

  const handlesubmit = (e) => {
    e.preventDefault();
    setproduct([...product, value]);
    setvalue({
      pname: "",
      pprice: "",
      purl: "",
    });
  };

  const remove = (id) => {
    const removed = product.filter((curent, index) => index != id);
    setproduct(removed);
  };
  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center mb-8">
        🛒 Mini Product Manager
      </h1>

      {/* Add Product Form */}
      <form className="bg-white p-6 rounded-xl shadow-md mb-10 space-y-4">
        <div>
          <label className="block text-lg font-semibold mb-1">
            Product Name
          </label>
          <input
            type="text"
            name={value.pname}
            value={value.pname}
            onChange={(e) =>
              setvalue((prev) => ({ ...prev, pname: e.target.value }))
            }
            placeholder="Enter product name"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block text-lg font-semibold mb-1">
            Product Price
          </label>
          <input
            type="number"
            name="pprice"
            value={value.pprice}
            onChange={(e) =>
              setvalue((prev) => ({ ...prev, pprice: e.target.value }))
            }
            placeholder="Enter product price"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block text-lg font-semibold mb-1">Image URL</label>
          <input
            type="text"
            placeholder="Enter image URL"
            name="purl"
            value={value.purl}
            onChange={(e) =>
              setvalue((prev) => ({ ...prev, purl: e.target.value }))
            }
            className="w-full p-3 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <button
          type="submit"
          onClick={handlesubmit}
          className="w-full bg-blue-500 hover:bg-blue-600 cursor-pointer text-white font-semibold py-3 rounded-md transition"
        >
          Add Product
        </button>
      </form>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* Sample Product Card */}
        {product.map((curent, index) => {
          const { pname, pprice, purl } = curent;
          return (
            <div
              key={index}
              className="bg-white border shadow rounded-lg p-4 flex flex-col items-center text-center"
            >
              <img
                src={purl}
                alt="Product"
                className="w-32 h-32 object-cover rounded mb-4"
              />
              <h2 className="text-xl font-bold mb-1">{pname}</h2>
              <p className="text-gray-600 mb-3">₹${pprice}</p>
              <button
                onClick={() => remove(index)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 cursor-pointer rounded-md"
              >
                Delete
              </button>
            </div>
          );
        })}

        {/* Repeat Product Card if needed */}
      </div>
    </div>
  );
};

export default ProductManager;
