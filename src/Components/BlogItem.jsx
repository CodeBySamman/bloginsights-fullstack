import React from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";
import { useBlog } from "../context/BlogContext";

const BlogItem = ({ item, update }) => {
  const { deletBlog } = useBlog();

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm w-full">


      {/* Thumbnail */}
      <div className="w-full h-52 overflow-hidden">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover object-[center_25%]" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3">

        {/* Category */}
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold">Category:</h2>

          <span className="text-xs font-bold text-indigo-600 uppercase">
            {item.category}
          </span>

          <Link
            to={`/blogs/${item.category}`}
            className="bg-black text-white text-xs px-2 py-1 rounded"
          >
            All
          </Link>
        </div>

        {/* Title */}
        <div className="flex gap-4 items-start">

          <h2 className="text-sm font-bold">Title:</h2>

          <h2 className="text-sm font-medium">{item.title}</h2>

        </div>

        {/* Content preview */}
        <div className="flex gap-4 items-start">
          <h2 className="text-sm font-bold shrink-0">
            Content:
          </h2>

          <p className="text-sm text-gray-500 line-clamp-2 break-words">
            {item.content}
          </p>
        </div>


        {/* Author + Date */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex gap-4 items-center">
            <h2 className="text-sm font-bold text-black">Author:</h2>
            <span className="text-sm text-gray-500 line-clamp-2">{item.author}</span>

          </div>
          <span className="text-xs font-bold">
            {format(new Date(), "dd-MM-yyyy")}
          </span>
        </div>

        {/* Slug */}
        <div className="flex gap-4 items-center">
          <h2 className="text-sm font-bold">Slug:</h2>
          <span className="text-sm text-gray-500 line-clamp-2">
            {item.slug}
          </span>
        </div>


        {/* Views */}
        <div className="flex gap-4 items-center">
          <h2 className="text-sm font-bold">Views:</h2>
          <span className="text-sm text-gray-500 line-clamp-2">
            {item.views}
          </span>

        </div>

        {/* Button */}
        <div className="flex justify-between items-center mt-3">
          <div>
            <Link to={`/blog/${item.slug}`} className="mt-2  bg-gray-800 text-white py-2 px-2 rounded-xl hover:bg-gray-950 transition">
              Read More
            </Link>
          </div>

          {/* Edit Delete Buttons  */}
          <div className="flex gap-2" >

            <button onClick={() => update(item)} className="border border-gray-400 text-purple-700 px-1 py-0.5 rounded hover:bg-gray-100">
              <FaRegEdit />
            </button>
            <button onClick={() => deletBlog(item._id)} className="bg-red-500 hover:bg-red-600 text-white px-1 py-0.5 rounded">
              <RiDeleteBin5Fill />
            </button>
          </div>

        </div>


      </div>
    </div>
  );
};

export default BlogItem;