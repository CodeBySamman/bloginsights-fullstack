import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'

const Signup = () => {
  let navigate = useNavigate();
  const host = import.meta.env.VITE_API_URL
  console.log("HOST =", host);
  const {
    register,
    watch,
    handleSubmit,

    formState: { errors },
  } = useForm();
  const password = watch("password")

  // onSubmit Function
  const onSubmit = async (data) => {
    try {
      const { confirmPassword, ...userData } = data;

      const response = await fetch(`${host}/api/auth/createuser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const json = await response.json();

      if (json.authtoken) {
        localStorage.setItem("token", json.authtoken);

        Swal.fire({
          icon: "Success",
          title: "success!",
          text: "SignUp Successfully!",
          showConfirmButton: false,
          timer: 1300,
        });
        setTimeout(() => {
          navigate("/");
        }, 50);

      } else {
          Swal.fire({
                icon: "error",
                title: "Error!",
                text: "signup Failed.",
                showConfirmButton: false,
                timer: 1300,
              });
      }

    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "Error",
        title: "error!",
        text: "Something went wrong!",
        showConfirmButton: false,
        timer: 1300,
      });
    }
  };

  return (

    <>
      <div className="min-h-screen flex items-center justify-center bg-white px-4">

        <div className="max-w-md w-full bg-white rounded-xl shadow-lg px-6 py-3">
          <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
            Create an Account
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                {...register("name", { required: "Name is required" })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.name ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                  }`}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>


            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email", {
                  required: "Email is required",

                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Enter valid email",
                  },
                })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-500"
                  }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>)}
            </div>


            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                {...register("password", { required: "Password is required", minLength: { value: 8, message: "Password must be at least 8 characters" } })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.password ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                  }`}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>


            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm your password"
                {...register("confirmPassword", {
                  required: "Confirm password is required", validate: (value) =>
                    value === password || "Password do not match"
                })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.confirmPassword ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                  }`}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>


            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Sign up
            </button>
          </form>


        </div>
      </div>
    </>
  );
};

export default Signup;