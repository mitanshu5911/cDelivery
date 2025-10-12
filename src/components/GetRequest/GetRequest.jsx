import React, { useEffect, useState } from "react";
import axios from "axios";
import RequestCard from "./RequestCard";
import RequestDetails from "./RequestDetails";
import { motion, AnimatePresence } from "framer-motion";

const GetRequest = () => {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/fetchAllRequests");
        if (res.data.success) {
          setRequests(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching requests:", error);
      }
    };

    fetchRequests();
  }, []);

  // Refresh the requests after an update (accept/deliver/complete)
  const handleUpdate = (updatedRequest) => {
    setRequests((prev) =>
      prev.map((r) => (r._id === updatedRequest._id ? updatedRequest : r))
    );
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {requests.map((request) => (
        <RequestCard
          key={request._id}
          request={request}
          onClick={() => setSelectedRequest(request)}
        />
      ))}

      {/* Details Modal */}
      <AnimatePresence>
        {selectedRequest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            onClick={() => setSelectedRequest(null)} // close when clicking outside
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              className="w-[95%] max-w-3xl"
              onClick={(e) => e.stopPropagation()} // prevent close on content click
            >
              <RequestDetails
                request={selectedRequest}
                onClose={() => setSelectedRequest(null)}
                onUpdate={handleUpdate}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GetRequest;
