"use client";
import { useFormik } from "formik";
import Link from "next/link";
import React from "react";
import * as yup from "yup";
import usersignuphook from "../customhook/Signup";


let SignupSchema = yup.object({
  firstname: yup.string().required("First name is required"),
  lastname: yup.string().required("Last name is required"),
  email: yup.string().email().required("Email is required !"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/,"Must contain at least one lowercase letter")
    .matches(/[0-9]/,"Must contain at least one number")
    .matches(/[@$!%*?&]/, "Must contain at least one special character (@$!%*?&)"),
  confirmpassword: yup.string().required("Confrim password is required").oneOf([yup.ref("password"),null],"Confrim password is required"),
});

const Signup = () => {
  // let [getdata]
  let {setsignup,signupme,response } = usersignuphook()

  let { handleChange, handleSubmit, errors, values, touched, handleBlur } =
    useFormik({
      validationSchema: SignupSchema,
      initialValues: {
        firstname: "Sahil",
        lastname: "khan",
        email: "xyz@gmail.com",
        password: "Xyz@12345",
        confirmpassword:"Xyz@12345",
        newslatter:false
      },

      onSubmit: async (values, action) => {
     
       setsignup(values);
        await signupme();
        action.resetForm();
       console.log(response)
      },
    });

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-100 via-white to-purple-200 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        {/* Heading */}
        <h2 className="mb-6 text-center text-3xl font-bold text-gray-800">
          Create Account
        </h2>
        <p className="mb-8 text-center text-gray-500">
          Join us today! It takes only a few steps
        </p>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-600">
              First Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              name="firstname"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.firstname}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none"
            />
            {
              errors.firstname && touched.firstname && (
                <p className="text-sm text-red-500 my-1">{errors.firstname}</p>
              )
            }
          </div>
             <div>
            <label className="mb-1 block text-sm font-medium text-gray-600">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              name="lastname"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.lastname}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none"
            />
            {
              errors.lastname && touched.lastname && (
                <p className="text-sm text-red-500 my-1">{errors.lastname}</p>
              )
            }
          </div>

          {/* Email */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.email}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none"
            />
            {
              errors.email && touched.email && (
                <p className="text-sm text-red-500 my-1"> {errors.email}</p>
              )
            }
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.password}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none"
            />
            {
              errors.password && touched.password&& (
                <p className="text-sm text-red-500 my-1">{errors.password}</p>
              )
            }
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-600">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              name="confirmpassword"
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.confirmpassword}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none"
            />
             {
              errors.confirmpassword && touched.confirmpassword&& (
                <p className="text-sm text-red-500 my-1">{errors.confirmpassword}</p>
              )
            }
          </div>

          {/* Terms */}
          <div className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              onChange={handleChange}
              name="newslatter"
              onBlur={handleBlur}
              value={values.newslatter?true:false}
              
            />
            <span className="text-gray-600">
              I agree to the{" "}
              <a href="#" className="text-purple-600 hover:underline">
                Terms & Conditions
              </a>
            </span>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-700 cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-sm text-gray-500">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Social Signup */}
        <div className="flex gap-4">
          <button className="flex w-1/2 items-center justify-center gap-2 rounded-lg border px-4 py-3 text-gray-700 transition hover:bg-gray-50">
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              alt="Google"
              className="h-5 w-5"
            />
            Google
          </button>
          <button className="flex w-1/2 items-center justify-center gap-2 rounded-lg border px-4 py-3 text-gray-700 transition hover:bg-gray-50">
            <img
              src="https://www.svgrepo.com/show/475647/github-color.svg"
              alt="GitHub"
              className="h-5 w-5"
            />
            GitHub
          </button>
        </div>

        {/* Login link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/"
            className="font-semibold text-purple-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
