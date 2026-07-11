import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import { format } from "date-fns";

const Category = () => {
  const { category } = useParams();
  const { getCategory } = useBlog();
  const [blogs, setBlogs] = useState([]);

  // fetchAllCategory
  useEffect(() => {
    const fetchAllCategory = async () => {
      const data = await getCategory(category);
      setBlogs(data);
    };

    fetchAllCategory();
  }, [category]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-8 text-center">
        {category} Insights
      </h1>

      {/* Blogs */}
      <div className="space-y-10">
        {blogs?.map((item, id) => (
          <div
            key={id}
            className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition"
          >

            {/* Image */}
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-[350px] object-cover object-[center_22%]"
            />

            {/* Content */}
            <div className="p-6">

              {/* Title */}
              <h2 className="text-2xl font-bold text-gray-800">
                {item.title}
              </h2>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-2">
                <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-md">
                  {item.category}
                </span>

                <span>By {item.author}</span>

                {item.date && (
                  <span>
                    {format(new Date(item.date), "dd MMM yyyy")}
                  </span>
                )}
              </div>

              {/* Content Preview */}
              <p className="text-gray-600 mt-4 leading-7 line-clamp-3">
                {item.content}
              </p>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;