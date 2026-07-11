import { useForm } from "react-hook-form";
import { useBlog } from "../context/BlogContext";

const Add = () => {
  const { addBlog } = useBlog();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data, status) => {
    try {
      await addBlog(
        data.title,
        data.content,
        data.author,
        data.category,
        data.thumbnail,
        data.slug,
        status
      );

      reset();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-gray-50 px-6 md:px-10 pb-10 mt-10">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Add New Blog
          </h1>
          <p className="text-gray-500 mt-1.5">
            Publish insights and articles on BusinessInsights
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-gradient-to-br from-slate-100 to-blue-100 rounded-2xl shadow-lg border border-gray-200 p-5 md:p-8">

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* Title */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Title
              </label>

              <input
                {...register("title", {
                  required: "Title is required",
                  minLength: {
                    value: 5,
                    message: "Title must be at least 5 characters",
                  },
                })}
                type="text"
                placeholder="Enter blog title"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />

              {errors.title && (
                <span className="text-red-600 text-sm">
                  {errors.title.message}
                </span>
              )}
            </div>

            {/* Author + Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Author */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Author
                </label>

                <input
                  {...register("author", {
                    required: "Author is required",
                    minLength: {
                      value: 3,
                      message: "Author must be at least 3 characters",
                    },
                  })}
                  type="text"
                  placeholder="Author name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

                {errors.author && (
                  <span className="text-red-600 text-sm">
                    {errors.author.message}
                  </span>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Category
                </label>

                <input
                  {...register("category", {
                    required: "Category is required",
                    minLength: {
                      value: 5,
                      message: "Category must be at least 5 characters",
                    },
                  })}
                  type="text"
                  placeholder="Enter Category Name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

                {errors.category && (
                  <span className="text-red-600 text-sm">
                    {errors.category.message}
                  </span>
                )}
              </div>
            </div>

            {/* Slug (FULL WIDTH FIXED) */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Slug
              </label>

              <input
                {...register("slug", {
                  required: "Slug is required",
                })}
                type="text"
                placeholder="Enter unique slug"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />

              {errors.slug && (
                <span className="text-red-600 text-sm">
                  {errors.slug.message}
                </span>
              )}
            </div>

            {/* Thumbnail */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Thumbnail URL
              </label>

              <input
                {...register("thumbnail", {
                  required: "Thumbnail is required",
                })}
                type="text"
                placeholder="Enter thumbnail URL"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />

              {errors.thumbnail && (
                <span className="text-red-600 text-sm">
                  {errors.thumbnail.message}
                </span>
              )}
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Content
              </label>

              <textarea
                {...register("content", {
                  required: "Content is required",
                  minLength: {
                    value: 20,
                    message: "Content must be at least 20 characters",
                  },
                })}
                rows="8"
                placeholder="Write your blog content..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-indigo-500"
              />

              {errors.content && (
                <span className="text-red-600 text-sm">
                  {errors.content.message}
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="button"
                onClick={handleSubmit((data) => onSubmit(data, "published"))}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl"
              >
                Publish Blog
              </button>

              <button
                type="button"
                onClick={handleSubmit((data) => onSubmit(data, "draft"))}
                className="border px-6 py-3 rounded-xl"
              >
                Save Draft
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Add;




