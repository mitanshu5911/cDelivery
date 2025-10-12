// frontend/src/components/RequestModal.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import ChatBox from "../Chat/ChatBox";
import {
  X,
  MapPin,
  Clock,
  DollarSign,
  Info,
  ShoppingBag,
  Loader,
  Phone,
  MessageSquare,
  HelpCircle,
  UserCircle2,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function RequestModal({ isOpen, onClose, request, profile }) {
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (profile) setLoadingProfile(false);
    else setLoadingProfile(true);
  }, [profile]);

  if (!isOpen || !request) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-md flex justify-center items-center z-40 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg px-8 py-4 relative overflow-hidden"
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 text-red-500 hover:text-red-600 transition"
                onClick={onClose}
              >
                <X size={24} />
              </button>

              {/* Header */}
              <h2 className="text-2xl font-extrabold mb-6 text-gray-800 flex items-center gap-2">
                <ShoppingBag className="text-blue-500" size={28} />
                Request Details
              </h2>

              {/* Request Info */}
              <div className="space-y-4 text-gray-700">
                <p className="flex items-center gap-2">
                  <MapPin className="text-green-500" size={20} />
                  <strong>Delivery Location:</strong> {request.deliveryLocation}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="text-yellow-500" size={20} />
                  <strong>Urgency:</strong> {request.urgency}
                </p>
                <p className="flex items-center gap-2">
                  <DollarSign className="text-purple-500" size={20} />
                  <strong>Delivery Fee:</strong> ₹{request.totalDeliveryFee}
                </p>
                <p className="flex items-center gap-2">
                  <Info className="text-blue-500" size={20} />
                  <strong>Instructions:</strong> {request.instructions || "None"}
                </p>
              </div>

              {/* Items List */}
              <div className="mt-6">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <ShoppingBag className="text-pink-500" size={22} /> Items:
                </h3>
                <ul className="list-disc ml-6 space-y-1 text-gray-800">
                  {request.items.map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      {item.quantity} {item.unit} of {item.name} (Est: ₹
                      {item.estimatedPrice})
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Status Section */}
              <div className="mt-6 p-4 rounded-xl bg-gray-100 flex items-center gap-2 justify-between">
                <div className="flex items-center gap-2">
                  <Loader className="animate-spin text-indigo-500" size={20} />
                  <p className="text-gray-800">
                    <strong>Status:</strong> {request.status}
                  </p>
                </div>

                {request.status.toLowerCase() === "accepted" && (
                  <div className="flex gap-4">
                    <button
                      className="p-2 bg-green-100 rounded-full hover:bg-green-200 transition"
                      title="Call"
                    >
                      <Phone className="text-green-600" size={22} />
                    </button>
                    <button
                      onClick={() => setChatOpen(true)}
                      className="p-2 bg-blue-100 rounded-full hover:bg-blue-200 transition"
                      title="Message"
                    >
                      <MessageSquare className="text-blue-600" size={22} />
                    </button>
                  </div>
                )}
              </div>

              {/* Profile Section */}
              {request.status.toLowerCase() !== "pending" && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-100 rounded-xl p-5 shadow-inner"
                >
                  {loadingProfile ? (
                    <div className="flex justify-center items-center py-4">
                      <Loader className="animate-spin text-blue-600" size={26} />
                    </div>
                  ) : profile ? (
                    <div className="flex items-center gap-4">
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="w-16 h-16 rounded-full bg-white flex justify-center items-center shadow-md"
                      >
                        <UserCircle2 size={40} className="text-blue-600" />
                      </motion.div>

                      <div>
                        <h4 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                          {profile?.name}
                          <ShieldCheck
                            size={18}
                            className="text-blue-500"
                            title="Verified User"
                          />
                        </h4>
                        <p className="text-gray-600 capitalize">
                          Role: {profile?.role || "Student"}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-center text-gray-600">
                      No profile data available.
                    </p>
                  )}
                </motion.div>
              )}

              {/* Help Section */}
              <div className="mt-6 flex justify-center">
                <button className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition">
                  <HelpCircle size={20} /> Need Help?
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ChatBox */}
      <ChatBox
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        requestId={request._id}
        currentUser={user}
      />
    </>
  );
}

export default RequestModal;
