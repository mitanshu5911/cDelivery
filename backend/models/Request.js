const mongoose= require('mongoose');

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  unit: { 
    type: String, 
    enum: ["piece", "kg", "g", "liter", "ml", "pack"], 
    default: "piece" 
  },
  estimatedPrice: { type: Number, required: true }
});

const requestSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  items: { type: [itemSchema], required: true },
  deliveryLocation: { type: String, required: true },
  totalDeliveryFee: { type: Number, default: 0 },
  urgency: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
  instructions: { type: String },
  status: { type: String, enum: ["Pending", "Accepted", "Delivered", "Completed"], default: "Pending" },
  acceptedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  createdAt: { type: Date, default: Date.now }
});

const Request = mongoose.model("Request", requestSchema);

module.exports= Request;
