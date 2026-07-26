import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import _ from "lodash";
import { MdForum, MdSend, MdLogout } from "react-icons/md";

import "./ChatContainer.css";

const ChatContainer = () => {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const [chats, setChats] = useState([]);
  const socketRef = useRef();

  useEffect(() => {
    socketRef.current = io(window.BACKEND_URL);

    socketRef.current.on("chat", (chats) => {
      setChats(chats);
    });

    socketRef.current.on("message", (msg) => {
      setChats((prevChats) => [...prevChats, msg]);
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  const addMessage = (chat) => {
    const newChat = {
      username: localStorage.getItem("user"),
      message: chat,
      avatar: localStorage.getItem("avatar"),
    };
    socketRef.current.emit("newMessage", newChat);
  };

  const Logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("avatar");
    // logout()
    setUser("");
  };

  const UserLogin = ({ setUser }) => {
    const [userName, setUserName] = useState();

    const handleUser = () => {
      if (!userName) return;
      localStorage.setItem("user", userName);
      setUser(userName);
      localStorage.setItem(
        "avatar",
        `https://picsum.photos/id/${_.random(1, 1000)}/200/300`
      );
    };

    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 animate-gradient-x">
        <div className="w-full max-w-md p-8 space-y-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl animate-fade-in">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 shadow-lg animate-pulse">
              <MdForum className="text-4xl text-white" />
            </div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              ChatWave
            </h1>
            <p className="text-gray-600 text-center">
              Connect with friends in real-time
            </p>
          </div>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter your nickname"
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300"
              onKeyPress={(e) => e.key === "Enter" && handleUser()}
            />
            <button
              onClick={handleUser}
              className="w-full px-4 py-3 font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg hover:shadow-xl"
            >
              Join the Wave
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ChatLists = ({ chats }) => {
    const endOfMessages = useRef();
    const currentUser = localStorage.getItem("user");

    const SenderChat = ({ message, username, avatar }) => (
      <div className="flex items-end justify-end mb-4 animate-message-in-right">
        <div className="flex flex-col max-w-xs lg:max-w-md px-4 py-2 rounded-2xl rounded-br-none bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-md">
          <span className="text-xs font-semibold opacity-80">{username}</span>
          <p className="mt-1">{message}</p>
        </div>
        <img
          src={avatar}
          alt={username}
          className="w-10 h-10 ml-2 rounded-full object-cover border-2 border-white shadow-md"
        />
      </div>
    );

    const ReceiverChat = ({ message, username, avatar }) => (
      <div className="flex items-end mb-4 animate-message-in-left">
        <img
          src={avatar}
          alt={username}
          className="w-10 h-10 mr-2 rounded-full object-cover border-2 border-white shadow-md"
        />
        <div className="flex flex-col max-w-xs lg:max-w-md px-4 py-2 rounded-2xl rounded-bl-none bg-gradient-to-br from-gray-100 to-gray-200 text-gray-800 shadow-md">
          <span className="text-xs font-semibold opacity-80">{username}</span>
          <p className="mt-1">{message}</p>
        </div>
      </div>
    );

    useEffect(() => {
      scrollToBottom();
    }, [chats]);

    const scrollToBottom = () => {
      endOfMessages.current?.scrollIntoView({ behavior: "smooth" });
    };

    return (
      <div className="flex-1 p-4 overflow-y-auto bg-gradient-to-b from-purple-50 to-pink-50">
        {chats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-24 h-24 mb-4 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 flex items-center justify-center animate-pulse">
              <MdForum className="text-4xl text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-purple-700">
              No messages yet
            </h3>
            <p className="text-gray-600">
              Be the first to start the conversation!
            </p>
          </div>
        ) : (
          chats.map((chat, index) =>
            chat.username === currentUser ? (
              <SenderChat
                key={index}
                message={chat.message}
                username={chat.username}
                avatar={chat.avatar}
              />
            ) : (
              <ReceiverChat
                key={index}
                message={chat.message}
                username={chat.username}
                avatar={chat.avatar}
              />
            )
          )
        )}
        <div ref={endOfMessages}></div>
      </div>
    );
  };

  const InputText = ({ addMessage }) => {
    const [message, setMessage] = useState("");

    const sendMessage = () => {
      if (message.trim()) {
        addMessage(message);
        setMessage("");
      }
    };

    const handleKeyPress = (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    };

    return (
      <div className="p-4 bg-white/80 backdrop-blur-sm border-t border-purple-100 shadow-lg">
        <div className="flex items-end space-x-2">
          <textarea
            name="message"
            id="message"
            rows="1"
            placeholder="Type your message..."
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            value={message}
            className="flex-1 px-4 py-3 border-2 border-purple-100 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 resize-none transition-all duration-300"
          />
          <button
            onClick={sendMessage}
            disabled={!message.trim()}
            className="p-3 text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md"
          >
            <MdSend className="text-xl" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen bg-gradient-to-br from-purple-100 to-pink-100">
      {user ? (
        <div className="flex flex-col h-full max-w-4xl mx-auto bg-white/80 backdrop-blur-sm shadow-2xl rounded-lg overflow-hidden">
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <MdForum className="text-white" />
              </div>
              <h4 className="font-bold">Welcome, {user}!</h4>
            </div>
            <button
              onClick={Logout}
              className="flex items-center space-x-1 px-4 py-2 text-sm font-bold bg-white/20 text-white rounded-lg hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <MdLogout />
              <span>Logout</span>
            </button>
          </div>
          <ChatLists chats={chats} />
          <InputText addMessage={addMessage} />
        </div>
      ) : (
        <UserLogin setUser={setUser} />
      )}
    </div>
  );
};

export default ChatContainer;
