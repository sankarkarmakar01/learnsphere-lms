const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const dns = require("node:dns");

// Set up public DNS resolution for Atlas
dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const User = require("./models/user.model");
const Course = require("./models/course.model");
const Blog = require("./models/blog.model");
const Quiz = require("./models/quiz.model");

const seedData = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database Connected successfully for seeding.");

    // Clear existing data
    console.log("Clearing existing data...");
    await User.deleteMany({});
    await Course.deleteMany({});
    await Blog.deleteMany({});
    await Quiz.deleteMany({});

    console.log("Seeding users...");
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash("admin123", salt);
    const instructorPassword = await bcrypt.hash("inst123", salt);
    const studentPassword = await bcrypt.hash("student123", salt);

    const users = await User.insertMany([
      {
        username: "admin_user",
        email: "admin@gmail.com",
        password: adminPassword,
        role: "admin",
      },
      {
        username: "instructor_user",
        email: "instructor@gmail.com",
        password: instructorPassword,
        role: "instructor",
      },
      {
        username: "student_user",
        email: "student@gmail.com",
        password: studentPassword,
        role: "student",
      },
    ]);
    console.log(`Seeded ${users.length} users.`);

    console.log("Seeding courses...");
    const courses = await Course.insertMany([
      {
        title: "Complete Modern React & Vite Guide",
        description: "Master React 19, hooks, context API, state management, and Vite development tooling from scratch.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
        price: 499,
        duration: 25,
        category: "Web Development",
        createdBy: "instructor_user",
        level: "Beginner",
        rating: 4.8,
        lessons: 32,
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
      },
      {
        title: "Enterprise Node.js & Express Architecture",
        description: "Learn how to build secure, scalable RESTful APIs, configure CORS, handle authentication, and design clean MVC codebases.",
        image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=800&auto=format&fit=crop&q=60",
        price: 699,
        duration: 35,
        category: "Backend Development",
        createdBy: "instructor_user",
        level: "Advanced",
        rating: 4.9,
        lessons: 45,
        video: "https://www.w3schools.com/html/movie.mp4",
      },
      {
        title: "Mastering Database Optimization in MongoDB",
        description: "Delve deep into MongoDB aggregations, complex queries, compound unique indexes, and scaling strategies.",
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=60",
        price: 399,
        duration: 15,
        category: "Database Administration",
        createdBy: "admin_user",
        level: "Intermediate",
        rating: 4.6,
        lessons: 20,
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
      },
    ]);
    console.log(`Seeded ${courses.length} courses.`);

    console.log("Seeding blogs...");
    const blogs = await Blog.insertMany([
      {
        title: "Understanding querySrv DNS Resolution in Node.js",
        description: "Many developers experience the querySrv ECONNREFUSED error when attempting to connect to MongoDB Atlas. This post breaks down how Node.js resolves SRV records and how configuring reliable DNS lookup servers solves the issue.",
        author: "admin_user",
        authorProfession: "System Administrator",
        image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&auto=format&fit=crop&q=60",
        category: "System Administration",
        tags: ["NodeJS", "DNS", "MongoDB", "Network"],
      },
      {
        title: "Why MVC is Still King of Backend Layouts",
        description: "With all the hype around microservices, serverless, and monorepos, why does the classic Model-View-Controller structure remain the industry standard? Let's discuss code organization, reuse, and folder structure standards.",
        author: "instructor_user",
        authorProfession: "Senior Web Developer",
        image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=800&auto=format&fit=crop&q=60",
        category: "Software Design",
        tags: ["MVC", "Express", "SoftwareArchitecture", "Backend"],
      },
    ]);
    console.log(`Seeded ${blogs.length} blogs.`);

    console.log("Seeding quizzes...");
    const quizzes = await Quiz.insertMany([
      {
        instructor: "instructor_user",
        question: "Which hook is used to access the context values in React?",
        options: {
          a: "useValues",
          b: "useContext",
          c: "useStore",
          d: "useProvider",
        },
        correctAnswer: "b",
      },
      {
        instructor: "instructor_user",
        question: "What does the querySrv ECONNREFUSED error typically indicate in Node.js?",
        options: {
          a: "Incorrect MongoDB password credentials",
          b: "Invalid MongoDB database name parameter",
          c: "A DNS lookup issue resolving the SRV record",
          d: "Node.js syntax error in connection code",
        },
        correctAnswer: "c",
      },
      {
        instructor: "admin_user",
        question: "How do you enforce role-based routes inside Express.js?",
        options: {
          a: "By adding database triggers directly in Mongo",
          b: "Using custom role-checking middleware function",
          c: "By encrypting the entire route file",
          d: "Express does not support role restriction",
        },
        correctAnswer: "b",
      },
    ]);
    console.log(`Seeded ${quizzes.length} quizzes.`);

    console.log("Database successfully seeded!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
