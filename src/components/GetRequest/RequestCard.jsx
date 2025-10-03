import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, Clock } from "lucide-react";

const urgencyColors = {
  Low: "text-green-600 bg-green-100",
  Medium: "text-yellow-600 bg-yellow-100",
  High: "text-red-600 bg-red-100",
};

const RequestCard = ({ request, onAccept }) => {
  const itemNames =
    request.items.length > 3
      ? request.items.slice(0, 3).map((item) => item.name).join(", ") + " and more"
      : request.items.map((item) => item.name).join(", ");
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 150, damping: 20 }}
      className="relative bg-gradient-to-bl from-orange-600 via-orange-400 to-orange-600 shadow-2xl rounded-2xl p-6 cursor-pointer overflow-hidden"
    >
      {/* Animated Status Badge */}
      <motion.span
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="absolute top-4 right-4 px-3 py-1 text-xs font-semibold rounded-full bg-white text-orange-600 shadow-lg"
      >
        {request.status}
      </motion.span>

      {/* Delivery Info */}
      <h2 className="text-xl font-extrabold text-white drop-shadow mb-2">
        {request.deliveryLocation}
      </h2>

      {/* Fee */}
      <p className="text-2xl font-bold text-white mb-3">
        Fee: ₹{request.totalDeliveryFee}
      </p>

      {/* Items */}
      <p className="text-white font-medium mb-1">
        Items: {itemNames}
      </p>
      <p className="text-white/90 text-sm mb-4">
        Total Items: {request.items.length}
      </p>

      {/* Urgency */}
      <div
        className={`inline-flex items-center px-2.5 py-1.5 rounded-lg text-sm font-semibold ${urgencyColors[request.urgency]}`}
      >
        {request.urgency === "High" ? (
          <AlertCircle size={16} className="mr-1" />
        ) : (
          <Clock size={16} className="mr-1" />
        )}
        {request.urgency}
      </div>

      {/* Date */}
      <p className="absolute bottom-4 right-4 text-xs text-white/80 italic">
        {request.date}
      </p>

      {/* Accept Button */}
      <div className="mt-6 flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          onClick={onAccept}
          className="bg-white text-orange-600 font-semibold px-6 py-2 rounded-xl shadow-md 
                     hover:shadow-lg hover:bg-orange-100 active:scale-95 
                     transition-all duration-200 ease-in-out"
        >
          Accept Order
        </motion.button>
      </div>
    </motion.div>
  );
};

export default RequestCard;
