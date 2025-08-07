import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

const App = () => {
  const [chatActive, setChatActive] = useState(false);
  const [userName, setUserName] = useState("");
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  // ✅ useEffect to listen for incoming messages
  useEffect(() => {
    socket.on("received-message", (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    // Optional: cleanup listener on unmount
    return () => socket.off("received-message");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    const messageData = {
      user: userName,
      message: newMessage,
       time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    socket.emit("send-message", messageData);
    setNewMessage(""); // ✅ Clear input after send
  };

  return (
    <div className="w-full h-screen  flex flex-col items-center justify-center bg-gray-900 text-white">
      {chatActive ? (
        <div className="w-full h-full flex flex-col">
          <div className="bg-gray-800">
            <h2 className="text-xl font-bold py-2 px-4">My Chat</h2>
          </div>

          <div className="flex-grow overflow-y-auto px-2 sm:px-8 py-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-center ${
  userName === message.user ? "justify-end" : "justify-start"
} my-2 mx-2 sm:mx-8`}
              >
                <div
                  className={`bg-${
                    message.user === userName ? "green" : "blue"
                  }-500 text-white rounded-full h-8 w-8 flex items-center justify-center mr-2`}
                >
                  {message.user.charAt(0).toUpperCase()}
                </div>

                <div
                  className={`bg-${
                    message.user === userName ? "green" : "blue"
                  }-700 text-white rounded-lg p-2 text-xs`}
                >
                  <span  className={`bg-${message.user === userName ? "green" : "blue"}-700 text-white rounded-lg p-2 text-xs max-w-[75%] break-words`}> {message.user}: </span>
                  {message.message}
                </div>
                <div className="text-[10px] text-right text-gray-300 mt-1">
    {message.time}
  </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-2 sm:p-4 bg-gray-800 flex gap-2">
            <input
              type="text"
              placeholder="Enter Your Message"
             className="flex-grow px-3 py-2 text-sm border border-gray-400 rounded-md"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md">
              Send
            </button>
          </form>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter Username"
            className="px-4 py-2 border border-gray-400 rounded-md"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          <button
            className={`bg-orange-500 text-white px-2 py-2 rounded-full ${
              !userName && "opacity-50 cursor-not-allowed"
            }`}
            onClick={() => {
              if (userName.trim()) setChatActive(true);
            }}
          >
            Start Chat
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
