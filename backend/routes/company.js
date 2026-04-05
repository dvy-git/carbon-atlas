const router = require("express").Router();

router.get("/", (req, res) => {
  res.send("Company route working");
});

module.exports = router;