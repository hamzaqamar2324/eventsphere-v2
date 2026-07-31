import React, { useState } from "react";
import { MessageSquare, Send, ShieldCheck, Building2, HelpCircle, User } from "lucide-react";
import "./Chat.css";

export default function Chat() {
  const [activeCategory, setActiveCategory] = useState("organizer");
  const [messageInput, setMessageInput] = useState("");

  // Mock Conversations categorized by requirements
  const [chatRooms, setChatRooms] = useState({
    organizer: {
      title: "Event Management & Organizer",
      subtitle: "Official coordination desk for attendees",
      icon: ShieldCheck,
      messages: [
        { id: 1, sender: "Organizer", text: "Welcome to the Annual Tech Expo 2026! Let us know if you need any assistance.", time: "09:00 AM", isMe: false },
        { id: 2, sender: "You", text: "Thank you! Where can I collect my VIP physical badge?", time: "09:15 AM", isMe: true },
        { id: 3, sender: "Organizer", text: "You can collect it directly from the main registration desk at Hall A entrance.", time: "09:18 AM", isMe: false }
      ]
    },
    exhibitor: {
      title: "Exhibitor Direct Connect",
      subtitle: "Chat with TechCorp & NextGen representatives",
      icon: Building2,
      messages: [
        { id: 1, sender: "TechCorp Rep", text: "Hello! Interested in our cloud solutions showcased at Booth 12?", time: "11:00 AM", isMe: false },
        { id: 2, sender: "You", text: "Yes, do you have documentation for the enterprise cloud migration toolkit?", time: "11:05 AM", isMe: true }
      ]
    },
    support: {
      title: "Attendee Technical Support",
      subtitle: "24/7 helpdesk for app & session access issues",
      icon: HelpCircle,
      messages: [
        { id: 1, sender: "Support Bot", text: "Hi! How can our tech support team assist you today?", time: "08:30 AM", isMe: false }
      ]
    }
  });

  const currentRoom = chatRooms[activeCategory];
  const IconComponent = currentRoom.icon;

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: "You",
      text: messageInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setChatRooms({
      ...chatRooms,
      [activeCategory]: {
        ...currentRoom,
        messages: [...currentRoom.messages, newMessage]
      }
    });

    setMessageInput("");
  };

  return (
    <div className="chat-container">
      {/* Header Section */}
      <div className="chat-header">
        <div>
          <h2>Live Chat & Communication Hub</h2>
          <p>Communicate directly with organizers, booth exhibitors, and support desks.</p>
        </div>
      </div>

      {/* Main Chat Layout */}
      <div className="chat-layout">
        {/* Sidebar Categories */}
        <div className="chat-sidebar">
          <h3>Channels</h3>
          <div className="chat-channels-list">
            <button 
              className={`chat-channel-btn ${activeCategory === "organizer" ? "active" : ""}`}
              onClick={() => setActiveCategory("organizer")}
            >
              <ShieldCheck className="w-4 h-4 text-cyan-400 mr-2" />
              <div className="channel-text">
                <span className="ch-title">Organizer</span>
                <span className="ch-sub">Official Management</span>
              </div>
            </button>

            <button 
              className={`chat-channel-btn ${activeCategory === "exhibitor" ? "active" : ""}`}
              onClick={() => setActiveCategory("exhibitor")}
            >
              <Building2 className="w-4 h-4 text-cyan-400 mr-2" />
              <div className="channel-text">
                <span className="ch-title">Exhibitor</span>
                <span className="ch-sub">Booth Representatives</span>
              </div>
            </button>

            <button 
              className={`chat-channel-btn ${activeCategory === "support" ? "active" : ""}`}
              onClick={() => setActiveCategory("support")}
            >
              <HelpCircle className="w-4 h-4 text-cyan-400 mr-2" />
              <div className="channel-text">
                <span className="ch-title">Support</span>
                <span className="ch-sub">24/7 Technical Help</span>
              </div>
            </button>
          </div>
        </div>

        {/* Active Conversation Window */}
        <div className="chat-window">
          <div className="chat-window-header">
            <div className="chat-room-info">
              <IconComponent className="w-5 h-5 text-cyan-400" />
              <div>
                <h4>{currentRoom.title}</h4>
                <p>{currentRoom.subtitle}</p>
              </div>
            </div>
            <span className="live-status-badge">Online</span>
          </div>

          <div className="messages-container">
            {currentRoom.messages.map((msg) => (
              <div key={msg.id} className={`message-bubble-wrapper ${msg.isMe ? "my-message" : "incoming-message"}`}>
                <div className="message-sender-name">{msg.sender}</div>
                <div className="message-bubble">
                  <p>{msg.text}</p>
                  <span className="message-time">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="chat-input-form">
            <input 
              type="text" 
              placeholder={`Type a message to ${activeCategory}...`}
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              className="chat-text-input"
            />
            <button type="submit" className="chat-send-btn">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}