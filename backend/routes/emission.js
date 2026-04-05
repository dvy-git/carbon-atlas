const router = require("express").Router();
const Emission = require("../models/Emission");

router.post("/add", async (req, res) => {
  try {
    const newEmission = new Emission({
      electricity: req.body.electricity,
      fuel: req.body.fuel,
      employees: req.body.employees,
      transport: req.body.transport,
      totalEmission: req.body.totalEmission
    });

    const saved = await newEmission.save();
    res.json(saved);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;