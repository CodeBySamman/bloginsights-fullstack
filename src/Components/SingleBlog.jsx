import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useBlog } from "../context/BlogContext";

const SingleBlog = () => {
  const [blog, setBlog] = useState(null);

  const { slug } = useParams();
  const { getSlug } = useBlog();


  //UseEffect 
  useEffect(() => {
    const fetchBlog = async () => {
      const data = await getSlug(slug);
      setBlog(data);
    };

    fetchBlog();

  }, [slug]);


  //LoadingBar
  if (!blog) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl text-center font-extrabold">Slug Insights</h1>

      {/* Thumbnails Section */}
      <img
        src={blog.thumbnail}
        alt={blog.title}
        className="w-full mt-10 h-[400px] object-cover object-[center_25%] rounded-xl" />
      <div className="flex gap-5 text-4xl font-bold mt-5">

        {/* Title */}

        <h1 >Title:</h1>
        <h2 > {blog.title}</h2>
      </div>

      {/* Category */}

      <div className="flex gap-5  mt-2">
        <h1 className="font-bold text-black">Category:</h1>
        <p className="text-gray-500">{blog.category} </p>
      </div>

      {/* Author */}
      <div className="flex gap-5 mt-2">
        <h1 className="font-bold text-black">Author:</h1>
        <p className="text-gray-500">{blog.author}</p>
      </div>

      {/* Content */}
      <div className="flex gap-5 mt-6 leading-8">
        <h1 className="font-bold">Content:</h1>
        <p>
          {blog.content}
        </p>
      </div>


    </div>
  );
};

export default SingleBlog;