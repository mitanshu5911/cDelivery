import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const RequestModal = ({ request, onClose }) => {
  const navigate = useNavigate();
  const requestId = request._id;
  const [currentStatus, setCurrentStatus] = useState(request.status);
  const handleUpdateStatus = async (status) => {
    try {
      await axios.put(`http://localhost:5000/api/updateStatus`, {
        status,
        requestId,
      });
      alert("Request marked as ${status}");
      onClose();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-96 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500"
        >
          ✖
        </button>

        <h2 className="text-xl font-semibold mb-4">Request Details</h2>

        <p>
          <strong>Location:</strong> {request.deliveryLocation}
        </p>
        <p>
          <strong>Status:</strong> {currentStatus}
        </p>
        <p>
          <strong>Urgency:</strong> {request.urgency}
        </p>
        <p>
          <strong>Fee:</strong> ₹{request.totalDeliveryFee}
        </p>

        <h3 className="mt-4 font-semibold">Items:</h3>
        <ul className="list-disc ml-6">
          {request.items.map((item, idx) => (
            <li key={idx}>
              {item.quantity} {item.unit} {item.name} - ₹{item.estimatedPrice}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => {
              handleUpdateStatus("Accepted");
              setCurrentStatus("Accepted");
            }}
            className="bg-green-500 text-white px-4 py-2 rounded-lg"
          >
            Accept
          </button>
           <button
            onClick={() =>{ handleUpdateStatus("Pending"); setCurrentStatus("Pending");}}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Pending
          </button>
          <button
            onClick={() =>{ handleUpdateStatus("Delivered"); setCurrentStatus("Delivered");}}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Delivered
          </button>
          <button
            onClick={() => navigate(`/requests/${request._id}`)}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg"
          >
            View Detail
          </button>
          <button className="bg-purple-500 text-white px-4 py-2 rounded-lg">
            Chat
          </button>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
            Call
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequestModal;
