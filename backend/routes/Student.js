const express = require('express');
const router = express.Router();
const StudentProfile = require('../models/StudentProfile');
const { connected } = require('process');

router.post("/createprofile", async (req, res) => {
  try {
    const { 
      userId, 
      role, 
      name, 
      email, 
      phone, 
      idCardUrl, 
      hostelInfo, 
      dayScholarInfo 
    } = req.body;


    const profile = new StudentProfile({
      userId,
      role,
      name,
      email,
      phone,
      idCardUrl,
      hostelInfo,
      dayScholarInfo
    });

    await profile.save();

    res.status(201).json(profile); 
    console.log("done");
  } catch (error) {
    console.error('Error :', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

router.get("/getProfileData", async (req,res) =>{
  try {
    console.log("getProfileData API called");
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ msg: "userId is required" });
    }

    const profileData = await StudentProfile.findOne({ userId });

    if (!profileData) {
      return res.status(404).json({ msg: "Profile not found" });
    }

    res.status(200).json(profileData);
    console.log(profileData);
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

router.put("/updateProfile", async (req,res) =>{
  console.log("calling update");
  try {
    const { 
      userId, 
      role, 
      name, 
      email, 
      phone, 
      idCardUrl, 
      hostelInfo, 
      dayScholarInfo 
    } = req.body;

  const profile = await StudentProfile.findOne({ email });
  
  if(!profile) return res.status(400).json("Profile is not created");


  profile.role=role;
  profile.phone=phone;
  profile.idCardUrl=idCardUrl;
  profile.hostelInfo=hostelInfo;
  profile.dayScholarInfo=dayScholarInfo;

  await profile.save();
  res.status(200).json({ msg: "Profile updated successfully", profile });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ msg: "Server error" });
  }

});


module.exports = router;