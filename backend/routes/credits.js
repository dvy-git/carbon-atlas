const router = require("express").Router();

router.get("/", (req, res) => {
  res.send("Emission route working");
});

module.exports = router;