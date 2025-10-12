const express = require("express");
const router = express.Router();
const Chat = require("../models/Chat");

// 🧩 GET chat messages for a given request
router.get("/getchat", async (req, res) => {
  const { requestId } = req.query;
  console.log("🧠 Incoming requestId:", requestId);

  try {
    if (!requestId) {
      return res.status(400).json({ success: false, message: "requestId is required" });
    }

    const chat = await Chat.findOne({ requestId })
      .populate({
        path: "messages.sender",
        select: "name email",
      })
      .populate({
        path: "participants",
        select: "name email",
      });

    console.log("📦 Chat found:", chat ? "✅ yes" : "❌ no");

    if (!chat) {
      return res.json({
        success: true,
        data: { messages: [], participants: [] },
      });
    }

    res.json({
      success: true,
      data: {
        messages: chat.messages || [],
        participants: chat.participants || [],
      },
    });
  } catch (err) {
    console.error("❌ Error fetching chat:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// 🧱 Create or return existing chat for a given request
router.post("/", async (req, res) => {
  const { requestId, participants = [] } = req.body;

  try {
    if (!requestId) {
      return res.status(400).json({ success: false, message: "requestId is required" });
    }

    const chat = await Chat.findOneAndUpdate(
      { requestId },
      {
        $setOnInsert: { requestId, participants, messages: [] },
      },
      { upsert: true, new: true }
    ).populate({
      path: "participants",
      select: "name email",
    });

    console.log("💬 Chat initialized or found:", chat._id);

    res.json({ success: true, data: chat });
  } catch (err) {
    console.error("❌ Error creating chat:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
