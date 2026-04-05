const express = require("express");
const router = express.Router();
const Company = require("../models/Company");
const bcrypt = require("bcryptjs");

// register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const company = new Company({
    name,
    email,
    password: hashed
  });

  await company.save();
  res.json(company);
});

// login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await Company.findOne({ email });
  if (!user) return res.status(400).json("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json("Wrong password");

  res.json(user);
});

module.exports = router;