import React from 'react';
import Navbar from './Navbar'
import { Outlet } from "react-router";
const Layout = () => {
  return (
    <>
        <Navbar/>
           <div>
        <Outlet />
      </div>
    </>
  );
}

export default Layout;
