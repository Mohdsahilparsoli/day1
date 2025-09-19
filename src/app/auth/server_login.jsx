"use server";
import axios from "axios";
import { redirect } from "next/navigation"; // ✅ correct import
import { cookies } from "next/headers";

const server_login = async (formdata) => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/user/login",
      formdata,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "ApiKey eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXNzd29yZCI6Im15X2xvdmVfaXNfbXlfbW9tX2FuZF9kYWRfQDA3LzIwLzIwMDEiLCJpYXQiOjE3NDkwMzg2MTZ9.S9jHcKNRLUmj2u6A60dapMy2nMAumr6Tlxk4QNIruPs",
        },
      }
    );

    if (!response.data?.token) {
      throw new Error("Something is wrong!");
    }

    const token = response.data.token;
    const cookestore = cookies();

    cookestore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // ✅ correct
      sameSite: "strict",
      maxAge: 24 * 60 * 60, // ✅ 24 hours in seconds
      path: "/", // ✅ cookie available everywhere
    });

    // Redirect to dashboard
    redirect("/dashboard");
  } catch (err) {
    console.log("Login error:", err);
    throw err; // rethrow so Next.js handles it properly
  } finally {
    console.log("code compile");
  }
};

export default server_login;
