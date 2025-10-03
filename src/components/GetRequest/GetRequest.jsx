import React, { useEffect, useState } from "react";
import axios from "axios";
import RequestCard from "./RequestCard";
import RequestModal from "./RequestModal";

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

  
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {requests.map((request) => (
        <RequestCard
          key={request._id}
          request={request}
          onClick={() => setSelectedRequest(request)}
        />
      ))}

      {selectedRequest && (
        <RequestModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </div>
  );
};

export default GetRequest;
