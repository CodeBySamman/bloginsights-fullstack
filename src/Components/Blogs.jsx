import React, { useState, useContext, useEffect } from 'react';
import BlogItem from './BlogItem.jsx';
import Add from './Add.jsx';
import { useBlog } from '../context/BlogContext.jsx';
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";


const Blogs = () => {
  const { blogs, getallblogs, editBlog } = useBlog()
  const [openModal, setOpenModal] = useState(false);
  const [editID, setEditID] = useState(null);

  let navigate = useNavigate();

  // getallblogs
  useEffect(() => {
    if (localStorage.getItem("token")) {
      getallblogs()
    }
    else {
      navigate("/login")
    }
  }, []);


  // useform
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // onSubmit
  const onSubmit = (data) => {
    if (!editID) return;
    editBlog(editID, data.title, data.content, data.author, data.category, data.thumbnail, data.slug)
    setEditID(null)
    setOpenModal(false)
  }
  // update function
  const update = (current) => {
    setOpenModal(true)
    setEditID(current._id)


    reset({
      title: current.title,
      content: current.content,
      author: current.author,
      category: current.category,
      thumbnail: current.thumbnail,
      slug: current.slug
    })

  }

  return (
    <>
      <div className="flex items-center justify-center bg-white">

        {/* MODAL */}
        {openModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4 py-6 overflow-y-auto">

            {/* MODAL BOX */}
            <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-fadeIn max-h-[90vh] overflow-y-auto">

              {/* HEADER */}
              <div className="flex items-center justify-between px-5 py-3 border-b">
                <h2 className="text-2xl font-bold text-gray-800">
                  Edit Blog
                </h2>

                <button
                  onClick={() => setOpenModal(false)}
                  className="text-3xl text-gray-500 hover:text-red-500 transition"
                >
                  &times;
                </button>
              </div>

              {/* FORM */}
              <form onSubmit={handleSubmit(onSubmit)}>

                {/* BODY */}
                <div className="p-4 space-y-4">

                  {/* TITLE + CATEGORY */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* TITLE */}
                    <div>
                      <label className="block mb-2 font-medium text-gray-700">
                        Blog Title
                      </label>

                      <input
                        type="text"
                        placeholder="Enter blog title"
                        {...register("title", {
                          required: "Title is required",
                        })}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                      />

                      {errors.title && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.title.message}
                        </p>
                      )}
                    </div>

                    {/* CATEGORY */}
                    <div>
                      <label className="block mb-2 font-medium text-gray-700">
                        Category
                      </label>

                      <input
                        type="text"
                        placeholder="Technology"
                        {...register("category", {
                          required: "Category is required",
                        })}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                      />

                      {errors.category && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.category.message}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* AUTHOR + SLUG */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* AUTHOR */}
                    <div>
                      <label className="block mb-2 font-medium text-gray-700">
                        Author
                      </label>

                      <input
                        type="text"
                        placeholder="Author name"
                        {...register("author", {
                          required: "Author is required",
                        })}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                      />

                      {errors.author && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.author.message}
                        </p>
                      )}
                    </div>

                    {/* SLUG */}
                    <div>
                      <label className="block mb-2 font-medium text-gray-700">
                        Slug
                      </label>

                      <input
                        type="text"
                        placeholder="blog-slug"
                        {...register("slug", {
                          required: "Slug is required",
                        })}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                      />

                      {errors.slug && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.slug.message}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* THUMBNAIL */}
                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      Thumbnail URL
                    </label>

                    <input
                      type="text"
                      placeholder="https://image-url.com"
                      {...register("thumbnail", {
                        required: "Thumbnail is required",
                      })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    {errors.thumbnail && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.thumbnail.message}
                      </p>
                    )}
                  </div>

                  {/* CONTENT */}
                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      Content
                    </label>

                    <textarea
                      rows="4"
                      placeholder="Write your blog..."
                      {...register("content", {
                        required: "Content is required",
                      })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-indigo-500"
                    ></textarea>

                    {errors.content && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.content.message}
                      </p>
                    )}
                  </div>

                </div>

                {/* FOOTER */}
                <div className="flex flex-col sm:flex-row gap-3 justify-end px-5 py-3 border-t bg-gray-50">

                  <button
                    type="button"
                    onClick={() => setOpenModal(false)}
                    className="px-5 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
                  >
                    Update Blog
                  </button>

                </div>

              </form>
            </div>
          </div>
        )}
      </div>

      <Add />

      {/* Fetch All Blogs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-2 px-6">
        {Array.isArray(blogs) && blogs.length > 0 ? (

          blogs.map((item) =>
            <BlogItem item={item} key={item._id} update={update} />)
        ) : (
          <p>No blogs to display</p>
        )
        }
      </div>
    </>
  );
};

export default Blogs;