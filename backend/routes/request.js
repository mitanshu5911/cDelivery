const express = require('express');
const router = express.Router();
const Request = require('../models/Request');
const StudentProfile = require('../models/StudentProfile');
const Chat = require('../models/Chat'); // ✅ Import Chat model

// Create new request
router.post("/requests", async (req, res) => {
  console.log("requesting.........");
  try {
    const {
      userId,
      items,
      deliveryLocation,
      totalDeliveryFee,
      urgency,
      instructions,
      status,
      acceptedBy
    } = req.body;

    if (!userId || !items || items.length === 0 || !deliveryLocation) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newRequest = new Request({
      userId,
      items,
      deliveryLocation,
      totalDeliveryFee,
      urgency,
      instructions,
      status,
      acceptedBy
    });

    await newRequest.save();

    res.status(201).json({
      success: true,
      message: "Request created successfully",
      data: newRequest
    });
  } catch (error) {
    console.error("Error creating request:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// Fetch requests for a specific user
router.get("/fetchRequest", async (req, res) => {
  try {
    const userId = req.query.user;
    if (!userId) {
      return res.status(400).json({ success: false, message: "User ID is required" });
    }
    const data = await Request.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

// Fetch all requests (with profile info)
router.get("/fetchAllRequests", async (req, res) => {
  try {
    const requests = await Request.find().sort({ createdAt: -1 });

    const data = await Promise.all(
      requests.map(async (req) => {
        const profile = await StudentProfile.findOne({ userId: req.userId });
        return { ...req.toObject(), profile };
      })
    );

    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error fetching all requests:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// ✅ Update status (and create Chat if accepted)
router.patch("/updateStatus", async (req, res) => {
  console.log("Updating status...");
  try {
    const { status, Id, userId } = req.body;
    if (!Id) return res.status(400).json({ success: false, message: "Request ID missing" });

    const data = await Request.findById(Id);
    if (!data) return res.status(404).json({ success: false, message: "Request not found" });

    data.status = status;

    if (status !== "Pending") {
      data.acceptedBy = userId;
    } else {
      data.acceptedBy = null;
    }

    await data.save();

    // ✅ When accepted, create chat between request owner and accepter
    if (status === "Accepted") {
      const existingChat = await Chat.findOne({ requestId: data._id });

      if (!existingChat) {
        const newChat = new Chat({
          requestId: data._id,
          participants: [data.userId, data.acceptedBy],
          messages: [],
        });

        await newChat.save();
        console.log("💬 Chat created for request:", data._id);
      }
    }

    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// Delete a request
router.delete("/deleteRequest", async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "ID is required" });
    }

    const deletedRequest = await Request.findByIdAndDelete(id);

    if (!deletedRequest) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    res.json({
      success: true,
      message: "Request deleted successfully",
      data: deletedRequest,
    });
  } catch (error) {
    console.error("Error deleting request:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Edit a request
router.put("/editrequest", async (req, res) => {
  try {
    const { updatedData, id } = req.body;

    if (!id || !updatedData) {
      return res.status(400).json({ success: false, message: "ID and updated data are required" });
    }

    const updatedRequest = await Request.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true }
    );

    if (!updatedRequest) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    res.json({
      success: true,
      message: "Request updated successfully",
      data: updatedRequest,
    });

  } catch (error) {
    console.error("Error updating request:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
