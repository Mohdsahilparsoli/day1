"use client";
import React, { useState } from "react";

const Form = () => {
  const [setvalue, updatedvalue] = useState({
    name: "",
    email: "",
    message: "",
  });
  const handlesubmit = (e) => {
    e.preventDefault();
    console.log(setvalue);
  };
  return (
    <>
      <p>
        Controlled vs Uncontrolled Inputs Controlled input → value managed by
        React useState Uncontrolled input → value accessed directly from DOM
        using ref Controlled = React in control Uncontrolled = DOM in control
        Used in: Forms Live previews Validations
      </p>
      <h1>Name: {setvalue.name}</h1>
      <h1>email: {setvalue.email}</h1>
      <h1>message: {setvalue.message}</h1>

      <div className="mt-4">
        <form action="">
          <div className="mb-4 max-w-[400]">
            <label htmlFor="name" className="text-xl text-black mb-2 block">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              name="name"
              onChange={(e) =>
                updatedvalue((prev) => ({...prev,name:e.target.value}))
              }
              className="p-3 border border-black rounded-xl outline-0 w-full"
            />
          </div>
          <div className="mb-4 max-w-[400]">
            <label htmlFor="name" className="text-xl text-black mb-2 block">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
                onChange={(e) =>
                updatedvalue((prev) => ({...prev,email:e.target.value}))
              }
              className="p-3 border border-black rounded-xl outline-0 w-full"
            />
          </div>
          <div className="mb-4 max-w-[400]">
            <label htmlFor="name" className="text-xl text-black mb-2 block">
              Text message{" "}
            </label>
            <textarea
              name="message"
              id=""
                onChange={(e) =>
                updatedvalue((prev) => ({...prev,message:e.target.value}))
              }
              className="p-3 border border-black rounded-xl outline-0 w-full min-h-28"
            ></textarea>
          </div>

          <div className="my-4">
            <button
              type="submit"
              onClick={handlesubmit}
              className="py-2 px-10 cursor-pointer bg-red-400 text-xl my-2"
            >
              Sumbit{" "}
            </button>
          </div>
        </form>
      </div>
      <p>
        Form Submission Handling Handle form submission via onSubmit and prevent
        default browser refresh. You capture data using useState, validate it,
        and optionally send to an API or show in UI. Used in: Contact forms
        Login/signup Checkout process
      </p>

      <p>
        🧪 Mini Practice Idea: You apply all the above to: Build a form (name,
        email, message) Live show that info while typing Build a product list
        Filter by category dropdown
      </p>
    </>
  );
};

export default Form;
