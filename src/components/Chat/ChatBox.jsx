import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getSocket } from "../../utils/socketClient";
import axios from "axios";
import { X, Send, Loader, User } from "lucide-react";

export default function ChatBox({
  open,
  onClose,
  requestId,
  currentUser,
  initialPosition = "bottom-right",
}) {
  const socket = getSocket();
  const [messages, setMessages] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [typing, setTyping] = useState(false);
  const lastEmittedTyping = useRef(0);
  const typingTimeout = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!requestId) return;
    let mounted = true;
    setLoading(true);

    (async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/chat/getchat", {
          params: { requestId },
        });
        const chat = res.data?.data || { messages: [], participants: [] };
        if (mounted) {
          setMessages(chat.messages || []);
          setParticipants(chat.participants || []);
        }
      } catch (err) {
        console.error("Chat load error:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    socket.emit("joinRoom", requestId);

    socket.on("receiveMessage", (msg) => {
      if (String(msg.sender) === String(currentUser._id)) return;
      setMessages((prev) => {
        if (prev.some((m) => m.timestamp === msg.timestamp && m.text === msg.text))
          return prev;
        return [...prev, msg];
      });
    });

    socket.on("typing", ({ userId }) => {
      if (userId !== currentUser._id) {
        setTyping(true);
        clearTimeout(typingTimeout.current);
        typingTimeout.current = setTimeout(() => setTyping(false), 1200);
      }
    });

    return () => {
      mounted = false;
      socket.off("receiveMessage");
      socket.off("typing");
    };
  }, [requestId, socket, currentUser]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = () => {
    if (!text.trim()) return;
    setSending(true);
    const optimisticMsg = {
      sender: currentUser._id,
      text: text.trim(),
      timestamp: new Date(),
    };
    setMessages((m) => [...m, optimisticMsg]);
    setText("");
    socket.emit("sendMessage", {
      requestId,
      sender: currentUser._id,
      text: optimisticMsg.text,
    });
    setSending(false);
  };

  const handleTyping = (value) => {
    setText(value);
    const now = Date.now();
    if (now - lastEmittedTyping.current > 700) {
      socket.emit("typing", { requestId, userId: currentUser._id });
      lastEmittedTyping.current = now;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 40 }}
          transition={{ duration: 0.3 }}
          className={`fixed z-50 ${
            initialPosition === "bottom-right"
              ? "bottom-6 right-6"
              : "inset-0 flex items-center justify-center"
          }`}
        >
          <motion.div
            layout
            className="w-[370px] md:w-[440px] max-h-[75vh] bg-gradient-to-b from-[#fff9f3] to-white border border-orange-200 shadow-xl rounded-3xl overflow-hidden flex flex-col font-[Inter]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#ffae42] via-[#ff7a00] to-[#ff5200] text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <User size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold">Campus Chat</div>
                  <div className="text-xs opacity-80 truncate max-w-[180px]">
                    {participants
                      ?.filter((p) => p._id !== currentUser._id)
                      .map((p) => p.name)
                      .join(", ") || "Loading..."}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {loading ? (
                  <div className="text-xs flex items-center gap-1">
                    <Loader className="animate-spin" size={14} /> Loading
                  </div>
                ) : typing ? (
                  <motion.div
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="text-xs text-white"
                  >
                    Typing…
                  </motion.div>
                ) : null}
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/20 transition"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-auto p-4 space-y-3 relative bg-gradient-to-b from-white to-[#fff3e0]"
            >
              {/* Emoji background */}
              <div className="absolute inset-0 pointer-events-none opacity-10 grid grid-cols-6 gap-4 p-4">
                {["💬", "📚", "🎓", "👋", "📝", "🔥"].map((emoji, i) => (
                  <span key={i} className="text-3xl select-none">
                    {emoji}
                  </span>
                ))}
              </div>

              {messages.length === 0 && !loading && (
                <div className="text-center text-sm text-gray-400 mt-8 z-10 relative">
                  No messages yet. Say hi 👋
                </div>
              )}

              {messages.map((m, idx) => {
                const isMine = String(m.sender?._id || m.sender) === String(currentUser._id);

                const msgDate = new Date(m.timestamp);
                const prevMsgDate = idx > 0 ? new Date(messages[idx - 1].timestamp) : null;
                const showDate = !prevMsgDate || msgDate.toDateString() !== prevMsgDate.toDateString();

                return (
                  <React.Fragment key={idx}>
                    {showDate && (
                      <div className="flex justify-center my-2 z-10 relative">
                        <div className="bg-gray-200 text-gray-500 text-xs px-3 py-1 rounded-full z-10 relative">
                          {msgDate.toLocaleDateString([], {
                            weekday: "short",
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </div>
                      </div>
                    )}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                      className={`flex ${isMine ? "justify-end" : "justify-start"} z-10 relative`}
                    >
                      <div
                        className={`relative max-w-[78%] px-4 py-2 rounded-2xl text-sm shadow-md transition transform hover:scale-[1.02] ${
                          isMine
                            ? "bg-gradient-to-br from-[#ff7a00] to-[#ff5200] text-white rounded-br-none"
                            : "bg-white text-gray-800 rounded-bl-none border border-orange-100 shadow-sm"
                        }`}
                      >
                        <div className="leading-snug break-words">{m.text}</div>
                        <div
                          className={`text-[10px] mt-1 text-right ${
                            isMine ? "text-white/70" : "text-gray-500"
                          }`}
                        >
                          {msgDate.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                    </motion.div>
                  </React.Fragment>
                );
              })}
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t bg-white/80 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <motion.input
                  value={text}
                  onChange={(e) => handleTyping(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Write a message..."
                  whileFocus={{ boxShadow: "0 0 8px #ff7a00" }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 rounded-xl px-4 py-2 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-sm bg-white/70"
                />
                <motion.button
                  onClick={handleSend}
                  disabled={sending || !text.trim()}
                  whileTap={{ scale: 0.9 }}
                  animate={
                    text.trim()
                      ? { scale: [1, 1.05, 1], transition: { repeat: Infinity, duration: 1.8 } }
                      : {}
                  }
                  className={`ml-1 inline-flex items-center gap-2 px-3 py-2 rounded-xl font-semibold transition ${
                    text.trim()
                      ? "bg-gradient-to-r from-[#ffae42] to-[#ff7a00] text-white shadow-md hover:shadow-lg"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <Send size={16} />
                  <span className="hidden sm:inline">Send</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
