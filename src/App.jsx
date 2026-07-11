import React from 'react';
 import Home from './Components/Home.jsx';
import Layout from './Components/Layout.jsx';
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import SignUp from './Components/SignUp.jsx';
import Login from './Components/Login.jsx';
import About from './Components/About.jsx';
import SingleBlog from './Components/SingleBlog.jsx';
import Category from './Components/Category.jsx';
import DraftBlog from './Components/DraftBlog.jsx';

const App = () => {

let router = createBrowserRouter([
  {
    path: "/",
    element: <><Layout/></>,
     children: [
      {index:true , element: <Home/>},
      {path: "/about" , element: <About/>},
      {path: "/signup" , element: <SignUp />},
       {path: "/login" , element: <Login />},
      {path:"/blog/:slug", element:<SingleBlog />} ,
      {path: "/blogs/:category" , element: <Category/>},
       {path: "/drafts" , element: <DraftBlog/>},
     ]}])

  return (
    <>
       
       <div>
      
      <RouterProvider router={router} />
       </div>
    </>
  );
}

export default App;