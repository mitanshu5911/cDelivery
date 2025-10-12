// pages/GetYourPostRequest.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import RequestCard from "./RequestCard";
import RequestModal from "./RequestModal";
import { motion, AnimatePresence } from "framer-motion";

function GetYourPostRequest() {
  const { studentProfile, user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [dayScholarProfile,setDayScholarProfile] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    if (!studentProfile) {
      navigate("/profile");
      return;
    }
    if (studentProfile?.role !== "hosteller") {
      alert(
        "You are not a hosteller. (If you are, please update your profile)"
      );
      navigate("/");
      return;
    }
    fetchRequests(studentProfile?.userId);
  }, [studentProfile, navigate]);

  const fetchRequests = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/fetchRequest`, {
        params: { user: userId },
      });
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch requests");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?"))
      return;
    try {
      await axios.delete(`http://localhost:5000/api/deleteRequest`, {
        data: { id },
      });
      setRequests(requests.filter((r) => r._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete request");
    }
  };

  const handleEdit = (request) => {
    navigate("/edit-request", { state: { request } });
  };

  const fetchDayScholarProfile = async (id) => {
  if (!id) return null;
  try {
    const res = await axios.get("http://localhost:5000/api/getProfileData", {
      params: { userId: id },
    });
    return res.data || null;
  } catch (error) {
    console.error("Error fetching profile:", error);
    return null;
  }
};

const handleCardClick = async (request) => {
  // show the modal right away and show spinner (since profile will be null initially)
  setSelectedRequest(request);
  setDayScholarProfile(null); // ensures modal shows loading state
  setModalOpen(true);

  // fetch profile (only if an acceptedBy id exists)
  if (request?.acceptedBy) {
    const profileData = await fetchDayScholarProfile(request.acceptedBy);
    setDayScholarProfile(profileData);
  } else {
    // no accepter (order not accepted) -> keep profile null
    setDayScholarProfile(null);
  }
};


  const filteredRequests =
    statusFilter === "All"
      ? requests
      : requests.filter(
          (req) => req.status.toLowerCase() === statusFilter.toLowerCase()
        );

  return (
    <div
      className="min-h-screen  bg-gradient-to-b from-orange-300 via-orange-400 to-orange-500 
           py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Page Title */}
        <motion.h1
          className="text-4xl font-extrabold text-white text-center mb-10 drop-shadow-lg"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          My Requests
        </motion.h1>

        {/* 🔹 Filter Box */}
        <div className="flex justify-center mb-8">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 rounded-lg shadow-md border border-gray-300 focus:ring-2 
                       focus:ring-orange-500 focus:outline-none text-gray-700 font-medium"
          >
            <option value="All">Filter </option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Delivered">Delivered</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Requests Grid */}
        {filteredRequests.length === 0 && (
          <motion.p
            className="text-center text-white/90 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No requests found.
          </motion.p>
        )}

        <AnimatePresence>
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredRequests.map((request, index) => (
              <motion.div
                key={request._id}
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <RequestCard
                  request={request}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onClick={() => handleCardClick(request)}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal */}
      <RequestModal
        isOpen={modalOpen}
        request={selectedRequest}
        profile={dayScholarProfile}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default GetYourPostRequest;
