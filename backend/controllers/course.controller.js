const Course = require("../models/course.model");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");

exports.createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      duration,
      category,
      createdBy,
      level,
      rating,
      lessons,
    } = req.body;

    let image = null;
    const profileImageFile = req.files && req.files.profileImage ? req.files.profileImage[0] : null;

    if (profileImageFile) {
      const isCloudinaryConfigured =
        process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_CLOUD_NAME !== "your_cloud_name";

      if (isCloudinaryConfigured) {
        try {
          const result = await cloudinary.uploader.upload(profileImageFile.path, {
            folder: "learnsphere/courses",
          });
          image = result.secure_url;
          // Delete local temporary file
          fs.unlink(profileImageFile.path, (err) => {
            if (err) console.error("Error deleting local temp file:", err);
          });
        } catch (uploadError) {
          console.error("Cloudinary upload failed, falling back to local storage:", uploadError);
          image = profileImageFile.filename;
        }
      } else {
        console.warn("Cloudinary not configured, storing course image locally.");
        image = profileImageFile.filename;
      }
    }

    const video =
      req.files && req.files.courseVideo
        ? req.files.courseVideo[0].filename
        : null;

    const numericPrice = Number(price);
    const numericDuration = Number(duration);

    if (isNaN(numericPrice)) {
      return res.status(400).json({ message: "Price must be a number" });
    }
    if (isNaN(numericDuration)) {
      return res.status(400).json({ message: "Duration must be a number" });
    }

    const course = new Course({
      title,
      description,
      image,
      price: numericPrice,
      duration: numericDuration,
      category,
      createdBy,
      level,
      rating,
      lessons,
      video,
    });

    await course.save();
    res.status(201).json(course);
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json({ message: "Course removed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
