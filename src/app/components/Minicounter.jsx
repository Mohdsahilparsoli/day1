"use client";
import React, { useEffect, useState } from "react";

const Minicounter = () => {
  const [set, updateset] = useState(0);
  const [setthem, updatetheme] = useState(false);
  console.log(set); // asyc



  // usefect call when state chnages 
//   useEffect(() => {
//     console.log("This runs when `count` changes");
//   }, [set]);

// useEffect(() => {
//   const interval = setInterval(() => {
//     console.log("Running...");
//   }, 1000);

//   return () => {
//     clearInterval(interval); // Cleanup
//     console.log("Component unmounted or re-rendered");
//   };
// }, []);

// useEffect(() => {
//   const fetchData = async () => {
//     const res = await fetch('https://api.example.com/data');
//     const json = await res.json();
//     console.log(json);
//   };
//   fetchData();
// }, []);


  return (
    <div className={` mt-4 p-8 mx-auto max-w-[900px] ${setthem?"bg-black":"bg-red-50"}`}>
        <button className="p-2 cursor-pointer text-xs font-bold bg-red-600 border-0" onClick={()=>updatetheme(prev=>!prev)} >toogle</button>
      <div className="flex justify-center  gap-5 items-center">
        <button
          className="bg-teal-500 p-3 text-2xl font-extrabold text-white cursor-pointer"
          onClick={() => {
            updateset((prev) => (prev <= 1 ? 1 : prev - 1));
          }}
        >
          -
        </button>
        {/* // bactching */}
        <span className="font-extrabold text-2xl ">{set}</span>
        <button
          className="bg-teal-500 p-3 text-2xl font-extrabold text-white cursor-pointer"
          onClick={() => {
            updateset((prev) => prev + 1);
          }}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Minicounter;
