// RequestDetails.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  CheckCircle,
  X,
  XCircle,
  Truck,
  Package,
  Clock,
  User,
  Calendar,
  MessageSquare,
  Mail,
} from "lucide-react";

import ChatBox from "../Chat/ChatBox"; // <-- Import ChatBox

const RequestDetails = ({ request: initialRequest, onClose, onUpdate }) => {
  const [request, setRequest] = useState(initialRequest);
  const [loadingAction, setLoadingAction] = useState(false);
  const [error, setError] = useState("");
  const [chatOpen, setChatOpen] = useState(false); // <-- Chat state
  const { user } = useAuth();
  const reqId = request._id;
  const reqUserId = user._id;

  useEffect(() => {
    setRequest(initialRequest);
  }, [initialRequest]);

  const formatDateTime = (dateStr) => {
    if (!dateStr) return "--";
    const d = new Date(dateStr);
    const date = d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const time = d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return { date, time };
  };

  const applyLocalStatus = (newStatus) => {
    setRequest((r) => ({ ...r, status: newStatus }));
  };

  const updateStatus = async (newStatus) => {
    setLoadingAction(true);
    setError("");
    const prev = request.status;
    applyLocalStatus(newStatus);
    try {
      const res = await axios.patch(
        `http://localhost:5000/api/updateStatus`,
        { status: newStatus, Id: reqId, userId: reqUserId }
      );
      if (!res.data?.success) throw new Error(res.data?.message || "Failed to update");
      if (res.data.data) setRequest(res.data.data);
      if (onUpdate) onUpdate(res.data.data || { ...request, status: newStatus });
    } catch (err) {
      console.error(err);
      setError("Could not update status — try again.");
      applyLocalStatus(prev);
    } finally {
      setLoadingAction(false);
    }
  };

  const handleAccept = async () => updateStatus("Accepted");
  const handleDelivered = async () => updateStatus("Delivered");
  const handleCompleted = async () => updateStatus("Completed");
  const handleCancel = async () => {
    const ok = window.confirm(
      "Are you sure you want to cancel this order and set it to Pending?"
    );
    if (!ok) return;
    await updateStatus("Pending");
  };

  const created = formatDateTime(request.createdAt);
  const posted = `${created.date} • ${created.time}`;

  // Modern Status Pill
  const StatusPill = ({ status }) => {
    const map = {
      Pending: "bg-orange-300/30 text-orange-900",
      Accepted: "bg-orange-400/40 text-white",
      Delivered: "bg-orange-500/50 text-white",
      Completed: "bg-green-500/50 text-white",
    };
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-md shadow-md ${map[status]}`}
      >
        <Clock size={14} />
        <span>{status}</span>
      </motion.div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 170, damping: 22 }}
        className="relative bg-gradient-to-br from-orange-100 via-orange-200 to-orange-300 p-6 rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Status Pill */}
        <div className="absolute bottom-10 left-50">
          <StatusPill status={request.status} />
        </div>

        {/* Close Button */}
        <div className="absolute top-4 right-4 flex items-center gap-3 z-20">
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white text-orange-600 shadow hover:shadow-lg transition"
            aria-label="Close"
          >
            <X size={18} />
          </motion.button>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left: Items */}
          <div className="rounded-xl bg-white/70 p-4 flex flex-col backdrop-blur-sm">
            <h4 className="text-orange-700 font-semibold mb-3 flex items-center gap-2">
              <Package size={18} /> Items
            </h4>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {Array.isArray(request.items) && request.items.length ? (
                request.items.map((it, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-orange-100 p-3 rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    <div>
                      <div className="font-medium text-orange-800">{it.name}</div>
                      <div className="text-xs text-orange-600">
                        Qty: {it.quantity} {it.unit}
                      </div>
                    </div>
                    <div className="text-sm font-bold text-orange-700">
                      ₹{it.estimatedPrice}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-orange-700/70 text-sm">No items listed</p>
              )}
            </div>
          </div>

          {/* Right: User & Delivery */}
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-orange-200 flex items-center justify-center shadow">
                <User size={32} className="text-orange-700" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-orange-900 text-lg font-bold truncate">
                  {request?.profile?.name || "Unknown User"}
                </h3>
                <p className="text-sm text-orange-700 truncate">
                  {request?.profile?.hostelInfo?.hostelName ||
                    request?.profile?.email}
                </p>
                {/* Contact Icons */}
                <div className="mt-3 flex items-center gap-3">
                  {request?.profile?.phone && (
                    <a
                      href={`tel:${request.profile.phone}`}
                      className="p-2 rounded-full bg-orange-300/40 hover:bg-orange-400/60 text-orange-900 shadow transition"
                    >
                      <Phone size={16} />
                    </a>
                  )}
                  {request?.profile?.phone && (
                    <button
                      onClick={() => setChatOpen(true)} // <-- Open chat
                      className="p-2 rounded-full bg-orange-300/40 hover:bg-orange-400/60 text-orange-900 shadow transition"
                    >
                      <MessageSquare size={16} />
                    </button>
                  )}
                  {request?.profile?.email && (
                    <a
                      href={`mailto:${request.profile.email}`}
                      className="p-2 rounded-full bg-orange-300/40 hover:bg-orange-400/60 text-orange-900 shadow transition"
                    >
                      <Mail size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="rounded-xl bg-white/70 p-4 flex flex-col gap-3 backdrop-blur-sm shadow">
              <div>
                <h4 className="text-sm text-orange-800 font-semibold">
                  Delivery Location
                </h4>
                <p className="text-orange-900 text-sm">{request.deliveryLocation}</p>
              </div>
              <div>
                <h4 className="text-sm text-orange-800 font-semibold">
                  Delivery Fee
                </h4>
                <p className="text-orange-900 font-bold">
                  ₹{request.totalDeliveryFee}
                </p>
              </div>
              <div>
                <h4 className="text-sm text-orange-800 font-semibold">
                  Urgency
                </h4>
                <div
                  className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-bold ${
                    request.urgency === "High"
                      ? "bg-red-500 text-white"
                      : request.urgency === "Medium"
                      ? "bg-yellow-400 text-black"
                      : "bg-green-400 text-white"
                  }`}
                >
                  {request.urgency}
                </div>
              </div>
              <div>
                <h4 className="text-sm text-orange-800 font-semibold">
                  Instructions
                </h4>
                <p className="text-orange-900 text-sm">
                  {request.instructions || "No instructions provided."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 text-orange-800 text-sm">
            <Calendar size={14} />
            <span>{posted}</span>
          </div>

          <div className="flex items-center gap-3">
            <AnimatePresence mode="wait">
              {request.status === "Pending" ? (
                <motion.button
                  key="accept"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAccept}
                  disabled={loadingAction}
                  className="flex items-center gap-2 bg-orange-600 text-white px-5 py-2 rounded-full font-semibold shadow hover:bg-orange-700 transition"
                >
                  <CheckCircle size={18} /> Accept
                </motion.button>
              ) : (
                <motion.div
                  key="accepted-actions"
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  className="flex items-center gap-3 flex-wrap"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDelivered}
                    disabled={loadingAction}
                    className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-full font-semibold shadow hover:bg-orange-600 transition"
                  >
                    <Truck size={18} /> Delivered
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCompleted}
                    disabled={loadingAction}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full font-semibold shadow hover:bg-green-700 transition"
                  >
                    <CheckCircle size={18} /> Completed
                  </motion.button>

                  {/* Cancel only when status === Accepted */}
                  {request.status === "Accepted" && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCancel}
                      disabled={loadingAction}
                      className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full font-semibold shadow hover:bg-red-600 transition"
                    >
                      <XCircle size={18} /> Cancel
                    </motion.button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Error + Loader */}
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm text-red-500">{error}</div>
          <div className="text-sm text-orange-700">
            {loadingAction ? "Updating..." : ""}
          </div>
        </div>
      </motion.div>

      {/* ChatBox */}
      {chatOpen && (
        <ChatBox
          open={chatOpen}
          onClose={() => setChatOpen(false)}
          requestId={request._id}
          currentUser={{ _id: user._id, name: user.name }}
          initialPosition="bottom-right"
        />
      )}
    </div>
  );
};

export default RequestDetails;
