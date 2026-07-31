import React, { useState } from "react";
import { 
  MessageSquare, 
  Send, 
  ShieldCheck, 
  Users, 
  History, 
  Search, 
  Sparkles, 
  Paperclip, 
  Smile, 
  Phone, 
  Video, 
  MoreVertical, 
  CheckCheck, 
  Clock, 
  ArrowRight,
  ShieldAlert
} from "lucide-react";
import "./ChatModule.css";

export default function ChatModule() {
  const [activeNode, setActiveNode] = useState("OrganizerChat");
  const [messageInput, setMessageInput] = useState("");
  
  // Centralized chat conversations list
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Alexander Wright",
      role: "Organizer",
      type: "Organizer Chat",
      avatar: "AW",
      lastMessage: "Let's review the final telemetry dashboard before the keynote.",
      time: "10:45 AM",
      unread: 2,
      status: "Online",
      messages: [
        { id: 101, sender: "Alexander Wright", text: "Hello Hamza, are the exhibition booths fully wired?", time: "10:30 AM", isMe: false },
        { id: 102, sender: "Hamza Qamar", text: "Yes Alexander, all Booth #104 hardware connections are verified.", time: "10:35 AM", isMe: true },
        { id: 103, sender: "Alexander Wright", text: "Let's review the final telemetry dashboard before the keynote.", time: "10:45 AM", isMe: false }
      ]
    },
    {
      id: 2,
      name: "Sophia Martinez",
      role: "Attendee",
      type: "Attendee Chat",
      avatar: "SM",
      lastMessage: "Thanks for the API documentation walkthrough!",
      time: "01:20 PM",
      unread: 0,
      status: "Away",
      messages: [
        { id: 201, sender: "Sophia Martinez", text: "Hi, can I get the lead generation scanner SDK?", time: "01:10 PM", isMe: false },
        { id: 202, sender: "Hamza Qamar", text: "Sure Sophia, sending it right over now.", time: "01:15 PM", isMe: true },
        { id: 203, sender: "Sophia Martinez", text: "Thanks for the API documentation walkthrough!", time: "01:20 PM", isMe: false }
      ]
    },
    {
      id: 3,
      name: "Liam Henderson",
      role: "Attendee",
      type: "Attendee Chat",
      avatar: "LH",
      lastMessage: "Evaluating enterprise licensing for multi-hall deployment.",
      time: "Yesterday",
      unread: 0,
      status: "Offline",
      messages: [
        { id: 301, sender: "Liam Henderson", text: "Evaluating enterprise licensing for multi-hall deployment.", time: "Yesterday", isMe: false }
      ]
    },
    {
      id: 4,
      name: "Global Summit Operations",
      role: "Archived Log",
      type: "Chat History",
      avatar: "GS",
      lastMessage: "Session archived successfully by system admin.",
      time: "2026-07-18",
      unread: 0,
      status: "Archived",
      messages: [
        { id: 401, sender: "System", text: "Session archived successfully by system admin.", time: "2026-07-18", isMe: false }
      ]
    }
  ]);

  const [selectedChatId, setSelectedChatId] = useState(1);

  const activeChat = conversations.find(c => c.id === selectedChatId) || conversations[0];

  // Filtering list based on sidebar tree node
  const getFilteredConversations = () => {
    if (activeNode === "OrganizerChat") {
      return conversations.filter(c => c.role === "Organizer" || c.type === "Organizer Chat");
    }
    if (activeNode === "AttendeeChat") {
      return conversations.filter(c => c.role === "Attendee" || c.type === "Attendee Chat");
    }
    if (activeNode === "ChatHistory") {
      return conversations.filter(c => c.type === "Chat History" || c.status === "Archived");
    }
    if (activeNode === "SendMessage") {
      return conversations; // Show all to pick recipient for sending message
    }
    return conversations;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: "Hamza Qamar",
      text: messageInput,
      time: "Just now",
      isMe: true
    };

    setConversations(prev =>
      prev.map(chat => {
        if (chat.id === selectedChatId) {
          return {
            ...chat,
            lastMessage: messageInput,
            time: "Just now",
            messages: [...chat.messages, newMessage]
          };
        }
        return chat;
      })
    );

    setMessageInput("");
  };

  const currentChatList = getFilteredConversations();

  return (
    <div className="chat-container">
      
      {/* Top Header */}
      <div className="chat-header">
        <div>
          <h2>Secure Communications Portal</h2>
          <p>Real-time messaging channels for organizers, attendees, and operational logs.</p>
        </div>
        <div className="text-xs text-cyan-400 bg-cyan-950/60 border border-cyan-500/40 px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-cyan-950/50">
          <MessageSquare className="w-4 h-4 text-cyan-400 animate-pulse" /> Encrypted Relay Active
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="chat-layout">
        
        {/* Left Tree Sidebar */}
        <div className="chat-sidebar">
          <h3>Chat Management</h3>
          
          <div className="tree-node-list">
            
            <button 
              onClick={() => setActiveNode("OrganizerChat")}
              className={`tree-node-btn ${activeNode === "OrganizerChat" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Organizer Chat</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("AttendeeChat")}
              className={`tree-node-btn ${activeNode === "AttendeeChat" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Attendee Chat</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("ChatHistory")}
              className={`tree-node-btn ${activeNode === "ChatHistory" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <History className="w-4 h-4 text-indigo-400" />
                <span className="node-title">Chat History</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("SendMessage")}
              className={`tree-node-btn ${activeNode === "SendMessage" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Send className="w-4 h-4 text-amber-400" />
                <span className="node-title">Send Message</span>
              </div>
            </button>

          </div>
        </div>

        {/* Right Dynamic Content Area / Workspace */}
        <div className="chat-workspace">
          
          {/* Conversation List Panel */}
          <div className="chat-list-panel">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {activeNode === "SendMessage" ? "Select Recipient" : activeNode.replace(/([A-Z])/g, ' $1')}
              </span>
              <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full font-semibold">
                {currentChatList.length}
              </span>
            </div>

            <div className="chat-items-scroll">
              {currentChatList.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs">
                  No active conversations found in this category.
                </div>
              ) : (
                currentChatList.map(chat => (
                  <div 
                    key={chat.id}
                    onClick={() => setSelectedChatId(chat.id)}
                    className={`chat-item-card ${selectedChatId === chat.id ? "active-chat" : ""}`}
                  >
                    <div className="chat-avatar">
                      {chat.avatar}
                      <span className={`status-dot ${chat.status === "Online" ? "online" : "offline"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-0.5">
                        <h4 className="text-white text-xs font-bold truncate">{chat.name}</h4>
                        <span className="text-[10px] text-slate-500">{chat.time}</span>
                      </div>
                      <p className="text-xs text-slate-400 truncate">{chat.lastMessage}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Active Messaging Box */}
          <div className="chat-window-panel">
            {activeChat ? (
              <>
                {/* Chat Header */}
                <div className="chat-window-header">
                  <div className="flex items-center gap-3">
                    <div className="chat-avatar sm">
                      {activeChat.avatar}
                    </div>
                    <div>
                      <h4 className="text-white text-sm font-bold flex items-center gap-2">
                        {activeChat.name}
                        <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-md font-normal border border-slate-700">
                          {activeChat.role}
                        </span>
                      </h4>
                      <p className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> {activeChat.status}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded-xl transition-all cursor-pointer" title="Voice Call">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded-xl transition-all cursor-pointer" title="Video Meeting">
                      <Video className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded-xl transition-all cursor-pointer" title="Options">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Messages Stream */}
                <div className="chat-messages-container">
                  {activeChat.messages.map(msg => (
                    <div 
                      key={msg.id} 
                      className={`message-row ${msg.isMe ? "sent" : "received"}`}
                    >
                      {!msg.isMe && (
                        <div className="chat-avatar xs">{activeChat.avatar}</div>
                      )}
                      <div className={`message-bubble ${msg.isMe ? "sent-bubble" : "received-bubble"}`}>
                        <p className="text-xs leading-relaxed">{msg.text}</p>
                        <div className={`message-time ${msg.isMe ? "sent-time" : "received-time"}`}>
                          <span>{msg.time}</span>
                          {msg.isMe && <CheckCheck className="w-3 h-3 text-cyan-300" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Send Message Input Bar */}
                <form onSubmit={handleSendMessage} className="chat-input-bar">
                  <button type="button" className="p-2.5 text-slate-400 hover:text-white bg-slate-800/60 rounded-xl transition-all cursor-pointer" title="Attach File">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <input 
                    type="text" 
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder={activeNode === "SendMessage" ? "Type secure message to recipient..." : "Type your message here..."}
                    className="chat-text-input"
                  />
                  <button type="button" className="p-2.5 text-slate-400 hover:text-white bg-slate-800/60 rounded-xl transition-all cursor-pointer" title="Emoji">
                    <Smile className="w-4 h-4" />
                  </button>
                  <button type="submit" className="send-btn">
                    <Send className="w-4 h-4" /> Send
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 text-xs">
                Select a conversation from the left panel to begin messaging.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}