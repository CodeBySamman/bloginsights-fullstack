import mongoose from "mongoose";
const { Schema } = mongoose;

const BlogSchema = new Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  
  status: {
    type: String,
    enum: ["draft", "published"],
    default: "published",
  },
  title: {
    type: String,
    required: true,
  },

  content: {
    type: String,
    required: true,
  },

  author: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },

  thumbnail: {
    type: String,
    required: true,
  },

  comments: [
    {
      text: {
        type: String,
        required: true,
      },
      user: {
        type: String,
        required: true,
      },
      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],

  views: {
    type: Number,
    default: 0,
  },

  date: {
    type: Date,
    default: Date.now,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
});

const Blog = mongoose.model("blog", BlogSchema);

export default Blog;
