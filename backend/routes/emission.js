const express = require("express");
const router = express.Router();

const Emission = require("../models/Emission");
const Company = require("../models/Company");

// ✅ Test route (optional)
router.get("/", (req, res) => {
  res.send("Emission route working");
});

// ✅ Actual logic
router.post("/add", async (req, res) => {
  const { companyId, amount } = req.body;

  const emission = new Emission({ companyId, amount });
  await emission.save();

  await Company.findByIdAndUpdate(companyId, {
    $inc: { credits: -amount }
  });

  res.json("Emission added & credits updated");
});

module.exports = router;