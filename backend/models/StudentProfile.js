const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },

  role: {
    type: String,
    enum: ["hosteller", "day_scholar"],
    required: true,
  },

  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    lowercase: true,
    unique: true
  },

  phone: {
    type: String,
    required: true,
    unique: true,
  },

  hostelInfo: {
    roomNumber: { type: String },
    hostelName: { type: String },
  },


  dayScholarInfo: {
    location: { type: String },     // e.g., address near campus
    availableTime: { type: String } // e.g., "5pm - 8pm"
  },

  
  idCardUrl: {
    type: String,
    default: "",
  },
},{timestamps: true});

const StudentProfile= mongoose.model("StudentProfile", studentProfileSchema);
module.exports =StudentProfile;
