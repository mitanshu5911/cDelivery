import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Clock, DollarSign, Info, ShoppingBag, Loader, Phone, MessageSquare, HelpCircle } from "lucide-react";

function RequestModal({ isOpen, onClose, request }) {
  // const [showHelp, setShowHelp] = useState(false);

  if (!isOpen || !request) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/30 backdrop-blur-md flex justify-center items-center z-50 p-4 "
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

            {/* Details */}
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

            {/* Items */}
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
                    {item.quantity} {item.unit} of {item.name} (Est: ₹{item.estimatedPrice})
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Status */}
            <div className="mt-4 p-4 rounded-xl bg-gray-100 flex items-center gap-2 justify-between">
              <div className="flex items-center gap-2">
                <Loader className="animate-spin text-indigo-500" size={20} />
                <p className="text-gray-800"><strong>Status:</strong> {request.status}</p>
              </div>

              {/* Interactive Features if Accepted */}
              {request.status.toLowerCase() === "accepted" && (
                <div className="flex gap-4">
                  <button className="p-2 bg-green-100 rounded-full hover:bg-green-200 transition" title="Call">
                    <Phone className="text-green-600" size={22} />
                  </button>
                  <button className="p-2 bg-blue-100 rounded-full hover:bg-blue-200 transition" title="Message">
                    <MessageSquare className="text-blue-600" size={22} />
                  </button>
                </div>
              )}
            </div>

            {/* Need Help Section */}
            <div className="mt-6 flex justify-center">
              <button
                // onClick={() => setShowHelp(!showHelp)}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition"
              >
                <HelpCircle size={20} /> Need Help?
              </button>
            </div>

           
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default RequestModal;