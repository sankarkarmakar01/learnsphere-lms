const Blog = require("../models/blog.model");

exports.createBlog = async (req, res) => {
  try {
    const {
      title,
      description,
      author,
      authorProfession,
      image,
      category,
      tags,
    } = req.body;

    const newBlog = new Blog({
      title,
      description,
      author,
      authorProfession,
      image,
      category,
      tags,
    });
    await newBlog.save();
    res.status(201).json({
      status: "success",
      data: {
        blog: newBlog,
      },
    });
  } catch (error) {
    console.error("Error creating blog:", error);
    res.status(400).json({
      status: "error",
      message: "Failed to create blog",
    });
  }
};

exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json({
      status: "success",
      results: blogs.length,
      data: {
        blogs,
      },
    });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch blogs",
    });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        status: "error",
        message: "Blog not found",
      });
    }
    res.status(200).json({
      status: "success",
      data: {
        blog,
      },
    });
  } catch (error) {
    console.error("Error fetching blog by ID:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch blog",
    });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({
        status: "error",
        message: "Blog not found",
      });
    }
    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (error) {
    console.error("Error deleting blog:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to delete blog",
    });
  }
};
