"use client";
import React, { useState } from "react";

const ConditionalRendering = () => {
  const [login, setLogin] = useState(false);

  return (
    <>
      {/* Render Login Button */}
      <button
        onClick={() => setLogin(true)}
        className="p-2 cursor-pointer text-xs font-bold bg-red-600 border-0"
      >
        LOGIN
      </button>

      {/* Ternary Rendering */}
      {login ? (
        <p>Hi Sahil, you are logged in.</p>
      ) : (
        <p>Please click on login</p>
      )}

      {/* && Rendering */}
      {login && <p>You have logged in successfully.</p>}
    </>
  );
};

export default ConditionalRendering;
