import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'

const Login = () => {
  const host = import.meta.env.VITE_API_URL
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();


  //Onsubmit
  const onSubmit = async (data) => {
    try {
      const response = await fetch(`${host}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data),

      });

      let json = await response.json()

      if (json.authtoken) {
        localStorage.setItem("token", json.authtoken)

        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Login Successfully!",
          showConfirmButton: false,
          timer: 1300,
        })
        setTimeout(() => {
          navigate("/")
        }, 50);

      } else {
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Login Failed.",
          showConfirmButton: false,
          timer: 1300,
        });
      }
    } catch (error) {
      console.log(error)

      Swal.fire({
        icon: "Error",
        title: "error!",
        text: "Something went wrong!",
        showConfirmButton: false,
        timer: 1300,
      });
    }
  }
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-white px-4">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">

          {/* heading */}
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Login
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              Welcome back! Please login to your account.
            </p>
          </div>

          {/* form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* email */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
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
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* password */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                })}
                className={`w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 ${errors.password
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 focus:ring-blue-400"
                  }`}
              />

              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>



            {/* button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
            >
              Login
            </button>
          </form>

        </div>
      </div>  </>

  );
};

export default Login;

