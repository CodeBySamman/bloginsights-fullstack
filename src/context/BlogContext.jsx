import React, { useState, createContext, useContext } from "react";
import Swal from 'sweetalert2'

const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
const [blogs, setBlogs] = useState([]);

 const host = import.meta.env.VITE_API_URL;


  // GET ALL BLOGS
  const getallblogs = async () => {
    try {
      const response = await fetch(`${host}/api/blog/fetchAllBlogs`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      setBlogs(result);
    } catch (error) {
      console.error(error)
    }
  };


  // GET DRAFT BLOGS
const getdraftblog = async () => {
    try {
      const response = await fetch(`${host}/api/blog/draftBlogs`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      setBlogs(result);


    } catch (error) {
      console.error(error)
    }
  };



  // ADD BLOG
  const addBlog = async (title, content, author, category, thumbnail, slug, status) => {
    try {
      const response = await fetch(`${host}/api/blog/addBlog`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ title, content, author, category, thumbnail, slug, status }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }


      await getallblogs();
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Blog added successfully.",
        showConfirmButton: false,
        timer: 1300,
      });

    } catch (error) {
      console.error(error)

      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Blog could not be added.",
        showConfirmButton: false,
        timer: 1300,
      });
    }
  };



  // DELETE BLOG
  const deletBlog = async (id) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "This note will be permanently deleted!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      });

      if (!result.isConfirmed) return;

      const response = await fetch(`${host}/api/blog/deleteBlog/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      // UI update
      setBlogs((prev) => prev.filter((blog) => blog._id !== id));

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Blog deleted successfully.",
        showConfirmButton: false,
        timer: 1300,
      });
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Blog could not be deleted.",
        showConfirmButton: false,
        timer: 1300,
      });
    }
  };


  // EDIT BLOG
  const editBlog = async (id, title, content, author, category, thumbnail, slug) => {
    try {
      const response = await fetch(`${host}/api/blog/updateBlog/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ id, title, content, author, category, thumbnail, slug }),
      }
      );

      const result = await response.json();
      console.log(result)

      setBlogs((prev) =>
        prev.map((blog) =>
          blog._id === id ? result : blog
        )
      );
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Blog has been updated Successfully!",
        showConfirmButton: false,
        timer: 1300,
      });
    } catch (error) {
      console.error(error)
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Something went wrong!",
        showConfirmButton: false,
        timer: 1300,
      });
    }
  };



  // GET SINGLE BLOG BY SLUG
  const getSlug = async (slug) => {
    try {
      const response = await fetch(`${host}/api/blog/slug/${slug}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": localStorage.getItem("token"),
          },
        });

      const result = await response.json();
      return result;

    } catch (error) {
      console.error(error)
    }
  };


  // GET Category 
  const getCategory = async (category) => {
    try {
      const response = await fetch(`${host}/api/blog/category/${category}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": localStorage.getItem("token")
          },
        });

      const result = await response.json();
      return result;
     
    } catch (error) {
      console.log(error)
    }
  }

  
  return (
    <BlogContext.Provider value={{ setBlogs, blogs, getdraftblog, getCategory, getallblogs, addBlog, deletBlog, editBlog, getSlug }}>
      {children}
    </BlogContext.Provider>
  );
};

// CUSTOM HOOK
export const useBlog = () => {
  return useContext(BlogContext);
};

export default BlogContext;