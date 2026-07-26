const User = require("../models/user.model");

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    if (!users) {
      return res.status(500).json({ message: "No Users Found" });
    }
    return res.status(200).json(users);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).json({ message: "Server Error" });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(500).json({ message: "User Not Found" });
    }
    return res.json(user);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).json({ message: "Server Error" });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!user) {
      return res.status(404).json({ error: " User not found" });
    }
    res.json(user);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).json({ message: "Server Error" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }
    return res.status(200).json({ message: "User Deleted Successfully" });
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).json({ message: "Server Error" });
  }
};
