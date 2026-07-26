const Chat = require("../models/chat.model");

const configureSocket = (server) => {
  const { Server } = require("socket.io");
  
  const clientOrigins = process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(",").map((url) => url.trim())
    : ["http://localhost:5173"];

  //* Enhanced CORS configuration
  const io = new Server(server, {
    cors: {
      origin: clientOrigins,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });
  const loadMessages = async (socket) => {
    try {
      //* Ensure database is connected
      if (!Chat.db.readyState) {
        throw new Error("Database not connected");
      }
      const messages = await Chat.find().sort({ timeStamp: 1 }).exec();
      socket.emit("chat", messages);
    } catch (err) {
      console.error("Error loading messages:", err);
      socket.emit("error", { message: "Failed to load messages" });
    }
  };
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
    // Handle connection errors
    socket.on("connect_error", (err) => {
      console.log("Connection error:", err);
    });
    loadMessages(socket);
    socket.on("newMessage", async (msg) => {
      try {
        // Add timestamp if not present
        if (!msg.timeStamp) {
          msg.timeStamp = new Date();
        }
        const newMessage = new Chat(msg);
        await newMessage.save();
        io.emit("message", msg); // Broadcast to all connected clients
      } catch (err) {
        console.error("Error saving message:", err);
        socket.emit("error", { message: "Failed to save message" });
      }
    });
    socket.on("disconnect", (reason) => {
      console.log("Client disconnected:", socket.id, "Reason:", reason);
    });
  });
  return io;
};

module.exports = configureSocket;
