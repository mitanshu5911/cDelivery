const express = require('express');
const router = express.Router();
const Request = require('../models/Request');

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

    // Basic validation
    if (!userId || !items || items.length === 0 || !deliveryLocation) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Create new request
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
//For personal 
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
//Fetch all the requests
router.get("/fetchAllRequests", async (req, res) => {
  try {
    const data = await Request.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error fetching all requests:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

router.put("/updateStatus",async(req,res)=>{
  console.log("update it");
  try {
    const {status,requestId} = req.body;
    const data = await Request.findById(requestId);
    data.status = status;
    await data.save();
  } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
  }
});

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

router.put("/editrequest", async (req,res) =>{
  try {
     const { updatedData, id } = req.body;

     if (!id || !updatedData) {
      return res
        .status(400)
        .json({ success: false, message: "ID and updated data are required" });
    }

    const updatedRequest = await Request.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true } // return updated document
    );

     if (!updatedRequest) {
      return res
        .status(404)
        .json({ success: false, message: "Request not found" });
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