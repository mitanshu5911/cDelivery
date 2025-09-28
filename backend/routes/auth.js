// routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

// const authenticateUser = require("../middlewares/auth"); // <- fixed import

const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    const salt = await bcrypt.genSalt(5);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({ name, email, password: hashedPassword });
    await user.save();

    res.status(201).json({ msg: "User Registered Successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ msg: "Server error" });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User does not exist" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const payload = { user: { id: user.id, email: user.email } };

    jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
      if (err) throw err;
      res.json({ token, user: { _id: user._id, email: user.email, name: user.name } });
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).send('Server error');
  }
});


router.put('/updatepassword', async (req,res)=>{
  try {
    console.log(req.body);
    const {email,currentPassword,newPassword} = req.body;
  const user = await User.findOne({ email });
    
    if(!user) return res.status(400).json({ msg: 'your account is deleted' });
   const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) return res.status(400).json({ msg: 'current password is wrong' });

   const salt = await bcrypt.genSalt(5);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ msg: "Password update successfully" });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ msg: "Server error" });
  }
});

router.delete("/deleteaccount",async (req,res) =>{
  try {
      let uid = req.body.uid;
      console.log(uid);
      await User.findByIdAndDelete(uid);
      await StudentProfile.deleteMany({ userId: uid });

      res.json({ msg: "User and related data deleted" });

  } catch (error) {
     console.log(error.message);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
