import React from "react";

const Child = ({fun,name}) => {
  return (
    <div>
      <h1>Hi {name} </h1>
      <div className="my-4">
        <button
          type="submit"
            onClick={()=>fun("sahil khan ")}
          className="py-2 px-10 cursor-pointer bg-red-400 text-xl my-2"
        >
          Sumbit{" "}
        </button>
      </div>
    </div>
  );
};

export default Child;
