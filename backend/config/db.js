const mongoose = require("mongoose");
const dotenv = require("dotenv");
const dns = require("node:dns");

// Force reliable DNS servers to resolve MongoDB Atlas SRV connection strings
dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const connectDB = () => {
  try {
    mongoose
      .connect(process.env.MONGODB_URI)
      .then(() => console.log(`Database Connected....`))
      .catch((error) =>
        console.log(`Database Not Connected!!! because ${error.message}`)
      );
  } catch (error) {
    console.error(error.message);
  }
};

module.exports = connectDB;
