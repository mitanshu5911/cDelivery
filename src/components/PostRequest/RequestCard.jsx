import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react"; // icon imports

function RequestCard({ request, onEdit, onDelete, onClick }) {
  // Format item names (max 3 + "and more")
  const itemNames =
    request.items.length > 3
      ? request.items.slice(0, 3).map((item) => item.name).join(", ") + " and more"
      : request.items.map((item) => item.name).join(", ");

  // Format created date
  const createdDate = new Date(request.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <motion.div
      className="relative bg-white rounded-2xl shadow-md p-6 mb-6 cursor-pointer 
                 border border-orange-200 hover:shadow-xl transition-all duration-300 flex flex-col"
      onClick={onClick}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Status Badge (top-right) */}
      <span
        className="absolute top-3 right-4 px-3 py-1 text-xs font-semibold 
                   bg-orange-100 text-orange-700 rounded-full shadow-sm"
      >
        {request.status}
      </span>

      {/* Header */}
      <h3 className="text-xl font-bold text-orange-600 my-4">
        Delivery: {request.deliveryLocation}
      </h3>

      {/* Details */}
      <div className="space-y-2 text-gray-700 text-base flex-1">
        <p>
          <strong className="text-orange-500">Items:</strong> {itemNames}
        </p>
        <p>
          <strong className="text-orange-500">Delivery Fee:</strong> ₹
          {request.totalDeliveryFee}
        </p>
        <p>
          <strong className="text-orange-500">Urgency:</strong> {request.urgency}
        </p>
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center mt-6">
        {request.status.toLowerCase() === "pending" && (
          <div className="flex gap-6 mb-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-orange-500 hover:text-orange-600 border border-orange-500 p-2 rounded-xl"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(request);
              }}
            >
              <Pencil className="w-6 h-6" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-red-500 hover:text-red-600 border border-red-500 p-2 rounded-xl"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(request._id);
              }}
            >
              <Trash2 className="w-6 h-6" />
            </motion.button>
          </div>
        )}

        <p className="text-xs text-gray-500 absolute bottom-2 right-4">Posted: {createdDate}</p>
      </div>
    </motion.div>
  );
}

export default RequestCard;
