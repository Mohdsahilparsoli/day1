"use client";
import React, { useState } from "react";
import Input from "./Input";
import Button from "./Button";

const Newform = () => {
  const [value, setvale] = useState({
    name: "",
    email: "",
    text: "",
  });

const onclickdata = (event)=>{
event.preventDefault();

console.log("Form Submitted:", value);


}
  return (
    <div>
        <h1>name:{value.name}</h1>
        <h1>email:{value.email}</h1>
        <h1>text:{value.text}</h1>
      <form action="">
        <Input
          name={value.name}
          type={"text"}
          label={"your name"}
          placeholder={"Enter your name"}
          fun={(event) =>
            setvale((valuedata) => ({ ...valuedata, name: event.target.value }))
          }
        />
        <Input
          name={value.email}
          type={"email"}
          label={"your email"}
          placeholder={"Enter your email"}
          fun={(event) =>
            setvale((valuedata) => ({
              ...valuedata,
              email: event.target.value,
            }))
          }
        />

        <Input
          name={value.text}
          type={"text"}
          label={"your message"}
          placeholder={"Enter your message"}
          fun={(event) =>
            setvale((valuedata) => ({ ...valuedata, text: event.target.value }))
          }
        />

        <Button fun={onclickdata} />
      </form>
    </div>
  );
};

export default Newform;
