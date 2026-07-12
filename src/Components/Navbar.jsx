import React, { useState } from "react";
import { LuMenu } from "react-icons/lu";
import { RxCross2 } from "react-icons/rx";
import { Link } from "react-router-dom";
import { useLocation } from 'react-router'
import { useNavigate } from "react-router";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  let location = useLocation();
  let navigate = useNavigate()

  //LogOUt
  const handleLogOut = async () => {
    await localStorage.removeItem('token')
    navigate("/login");
  }
  return (
    <nav className="sticky top-0  left-0 w-full z-50 bg-slate-950/90 backdrop-blur-xl border-b border-white/10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo... */}
          <div className="flex items-center gap-3 cursor-pointer group">

            <Link to="/" className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition">
              BI
            </Link>

            <div>
              <h1 className="text-2xl font-bold text-white tracking-wide">
                BusinessInsights
              </h1>

              <p className="text-xs text-gray-400 -mt-1 tracking-widest uppercase">
                Data Driven Growth
              </p>
            </div>

          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">

            <Link to="/" className={`${location.pathname === "/" ? "text-white" : "text-gray-400"}  font-medium`}>

              Home
            </Link>
            <Link to="/about" className={`${location.pathname === "/about" ? "text-white" : "text-gray-400"} font-medium`}>
              About </Link>
            <Link to="/drafts" className={`${location.pathname === "/drafts" ? "text-white" : "text-gray-400"} font-medium`}>
              Drafts </Link>
          </div>

          {/* Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {!localStorage.getItem("token") ? (
              <>
                <Link to="/login" className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/20">
                  Login
                </Link>

                <Link to="/signup" className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/20">
                  SignUp
                </Link></>
            ) :
              <button onClick={handleLogOut} className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-cyan-500/20">
                LogOut
              </button>
            }


          </div>

          {/* Mobile Button */}
          <div className="md:hidden ">

            <button onClick={() => setOpen(!open)} onBlur={() => {
              setTimeout(() => {
                setOpen(false)
              }, 200);
            }} className="text-white text-3xl">
              {open ? <RxCross2 /> : <LuMenu />}
            </button>

          </div>

        </div>
      </div>


      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border border-white/10 bg-slate-950/95 backdrop-blur-xl">

          <div className="flex flex-col bg-slate-900 gap-5 px-6 py-6">

            <Link to="/" className={`${location.pathname === "/" ? "text-white" : "text-gray-400"} text-2xl `}>
              Home
            </Link>

            <Link to="/about" className={`${location.pathname === "/about" ? "text-white" : "text-gray-400"} text-2xl`}>
              About
            </Link>
            <Link to="/drafts" className={`${location.pathname === "/drafts" ? "text-white" : "text-gray-400"} text-2xl`}>
              Drafts </Link>

            <div className="pt-4 flex flex-col gap-3 text-center">
              {!localStorage.getItem("token") ? (
                <>
                  <Link to="/login" className="bg-gradient-to-r from-indigo-500 to-cyan-400 text-white py-3 rounded-xl font-semibold shadow-lg shadow-cyan-500/20">
                    Login
                  </Link>

                  <Link to="/signup" className="bg-gradient-to-r from-indigo-500 to-cyan-400 text-white py-3 rounded-xl font-semibold shadow-lg shadow-cyan-500/20">
                    SignUp
                  </Link>
                </>
              ) :
                <button onClick={handleLogOut} className="bg-gradient-to-r from-indigo-500 to-cyan-400 text-white py-3 rounded-xl font-semibold shadow-lg shadow-cyan-500/20">
                  Logout
                </button>}
            </div></div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;