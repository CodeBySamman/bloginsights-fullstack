import Blog from "../models/Blog.js";
import fetchuser from "../middleware/fetchuser.js";
import { body, validationResult } from "express-validator";
import express from "express";
const router = express.Router();


// Route:1 fetchallblogs
router.get("/fetchAllBlogs", fetchuser, async (req, res) => {

  try {
    let blogs = await Blog.find({user: req.user.id,
      status: "published"});
    res.json(blogs);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error!",
    });
  }
});


// Route:2 "/draftBlogs"
router.get("/draftBlogs", fetchuser, async (req, res) => {

  try {
    let blogs = await Blog.find(
      {user: req.user.id,
      status: "draft"});
    res.json(blogs);
} catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error!",
    });
  }
});


/// Route:3  add a blog
router.post(
  "/addBlog",
  fetchuser,
  [
    body("title", "Title is required").isLength({ min: 3 }),

    body("content", "Content must be at least 10 characters").isLength({
      min: 10,
    }),

    body("author", "Author name is required").isLength({ min: 3 }),

    body("category", "Category is required").notEmpty(),

    body("thumbnail", "Thumbnail URL is required").notEmpty(),

    body("slug", "Slug is required").notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      let { title, content, author, category, thumbnail, slug,status } = req.body;

      let existBlog = await Blog.findOne({ slug: slug.trim().toLowerCase() });
      if (existBlog) {
        return res.status(400).json({ error: "Slug already exists!" });
      }
      const blog = new Blog({
        title,
        content,
        author,
        category,
        thumbnail,
        status: status || "published",
        slug: slug.trim().toLowerCase(),
        user: req.user.id,
      });

      const saveBlog = await blog.save();

      res.json(saveBlog);
    } catch (error) {
      console.log(error.message);
      res.status(500).json({
        success: false,
        message: "Server Error!",
      });
    }
  },
);



// Route:4 update a blog
router.put("/updateBlog/:id", fetchuser, async (req, res) => {
  try {
    let { title, content, author, category, thumbnail, slug } = req.body;

    let updateblog = {};

    if (title) {
      updateblog.title = title;
    }
    if (content) {
      updateblog.content = content;
    }
    if (author) {
      updateblog.author = author;
    }
    if (category) {
      updateblog.category = category;
    }
    if (thumbnail) {
      updateblog.thumbnail = thumbnail;
    }
    if (slug) {
      updateblog.slug = slug;
    }

    let blog = await Blog.findById(req.params.id);
   
    if (!blog) {
      return res.status(404).json({ message: "Not Found" });
    }

    if (blog.user.toString() !== req.user.id) {
      return res.status(401).send("Not Allowed");
    }

    blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $set: updateblog },
      { new: true },
    );
    res.json(blog);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error!",
    });
  }
});


// Route:5  delete the blog
router.delete("/deleteBlog/:id", fetchuser, async (req, res) => {
  try {
    let blog = await Blog.findById(req.params.id);
   
    if (!blog) {
      return res.status(404).send("Blog Not Found");
    }

    // Check ownership
    if (blog.user.toString() !== req.user.id) {
      return res.status(401).send("Not Allowed");
    }

    blog = await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true, msg: "Note deleted" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error!",
    });
  }
});


// Route:6 category
router.get("/category/:categoryName", fetchuser, async (req, res) => {
  try {
    let blogs = await Blog.find({
      category: req.params.categoryName,
      user: req.user.id,
    });
    if (blogs.length === 0) {
      return res.status(404).json({ error: "Not Found" });
    }
    res.json(blogs);

  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error!"});
    }
});


    // Route:7  slug
  router.get("/slug/:slugName", fetchuser, async (req, res) => {
  try {
    let blog = await Blog.findOne({ slug: req.params.slugName });
    if (!blog) {
      return res.status(400).send("Not Found");
    }

    if (blog.user.toString() !== req.user.id) {
      return res.status(404).json({ message: "Not Allowed" });
    }
    res.json(blog);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error!"});}
});

export default router;
