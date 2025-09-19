
"use client"
import axios from 'axios';
import React, { useState } from 'react'


const useLoginhook = () => {
  const [data, setLoginData] = useState({});
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(false);
  const [response, setresponse] = useState({});
  let login = async()=>{
    try{
      setloading(true);
      seterror(null)
      let response = await axios.post("http://localhost:5000/api/user/login",data, {
        headers:{
          "Content-Type":"application/json",
          Authorization:'ApiKey eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXNzd29yZCI6Im15X2xvdmVfaXNfbXlfbW9tX2FuZF9kYWRfQDA3LzIwLzIwMDEiLCJpYXQiOjE3NDkwMzg2MTZ9.S9jHcKNRLUmj2u6A60dapMy2nMAumr6Tlxk4QNIruPs'

        }
      });
      if(response.data?.token){
        localStorage.setItem("token",response.data.token)
      }
      setresponse(response.data);
    }catch (err) {
      seterror(err.response?.data || "Something went wrong");
      
    }finally{
      setloading(false)
    }
  }
  return { loading,error, response, login, setLoginData };
};

export default useLoginhook;
