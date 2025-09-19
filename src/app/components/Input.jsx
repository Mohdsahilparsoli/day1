import React from "react";

const Input = ({ name, label, type, value,placeholder ,fun }) => {
  return (
    <div>
      <div className="mb-4 max-w-[400]">
        <label htmlFor={name} className="text-xl text-black mb-2 block">
          {label}
        </label>
        <input
          type={type}
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={fun}
          className="p-3 border border-black rounded-xl outline-0 w-full"
        />
      </div>
   
    </div>
  );
};

export default Input;
