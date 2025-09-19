import React from "react";

const Button = ({fun}) => {
  return (
    <div>
      <button
        type="submit"
        onClick={fun}
        className="py-2 px-10 cursor-pointer bg-red-400 text-xl my-2"
      >
        Sumbit{" "}
      </button>
    </div>
  );
};

export default Button;
