"use client";
import axios from "axios";
import React, { useState } from "react";

const usersignuphook = () => {
  const [data, setsignup] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);
  const signupme = async () => {
    try {
      setLoading(true);
      setError(null);
      let response = await axios.post("http://localhost:5000/api/user/createuser", data);
      setResponse(response.data);
    } catch (err) {
      setError(err.response?.data || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return {loading, error,response,signupme, setsignup };
};

export default usersignuphook;
