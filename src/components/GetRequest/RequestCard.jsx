import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, Clock, User } from "lucide-react";

const urgencyColors = {
  Low: "text-green-600 bg-green-100",
  Medium: "text-yellow-600 bg-yellow-100",
  High: "text-red-600 bg-red-100",
};

const RequestCard = ({ request, onAccept, onClick }) => {
  const itemNames =
    request.items.length > 3
      ? request.items.slice(0, 3).map((item) => item.name).join(", ") + " and more"
      : request.items.map((item) => item.name).join(", ");

  // Format createdAt date
  const createdAt = new Date(request.createdAt);
  const formattedDate = createdAt.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const formattedTime = createdAt.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 150, damping: 20 }}
      onClick={onClick}
      className="relative bg-gradient-to-bl from-orange-600 via-orange-400 to-orange-600 shadow-xl rounded-2xl p-5 cursor-pointer overflow-hidden"
    >
      {/* Status Badge */}
      <motion.span
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full bg-white text-orange-600 shadow-lg"
      >
        {request.status}
      </motion.span>

      {/* Hosteller Name */}
      <div className="flex items-center gap-2 mb-2">
        <User size={18} className="text-white/90" />
        <p className="text-lg font-semibold text-white tracking-wide drop-shadow">
          {request?.profile?.name || "Unknown User"}
        </p>
      </div>

      {/* Delivery Info */}
      <h2 className="text-lg font-bold text-white drop-shadow mb-1">
        {request.deliveryLocation}
      </h2>

      {/* Fee */}
      <p className="text-xl font-bold text-white mb-2">
        Fee: ₹{request.totalDeliveryFee}
      </p>

      {/* Items */}
      <p className="text-white font-medium text-sm mb-3">
        Items: {itemNames}
      </p>

      {/* Urgency */}
      <div
        className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${urgencyColors[request.urgency]}`}
      >
        {request.urgency === "High" ? (
          <AlertCircle size={14} className="mr-1" />
        ) : (
          <Clock size={14} className="mr-1" />
        )}
        {request.urgency}
      </div>

      {/* Posted On (Date & Time) */}
      <div className="absolute bottom-3 right-4 text-[11px] text-white/90 italic text-right">
        <p>📅 {formattedDate}</p>
        <p>⏰ {formattedTime}</p>
      </div>

      {/* Accept Button */}
      <div className="mt-4 flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          onClick={onAccept}
          className="bg-white text-orange-600 font-semibold px-5 py-2 rounded-lg shadow-md 
                     hover:shadow-lg hover:bg-orange-100 active:scale-95 
                     transition-all duration-200 ease-in-out text-sm"
        >
          Accept Order
        </motion.button>
      </div>
    </motion.div>
  );
};

export default RequestCard;
