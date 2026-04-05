const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.post("/test", (req, res) => {
  res.send("TEST WORKING");
});
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/carbonDB")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));
app.use("/auth", require("./routes/auth"));
// app.use("/company", require("./routes/company"));
app.use("/emission", require("./routes/emission"));
// app.use("/credits", require("./routes/credits"));

app.listen(5000, () => console.log("Server running on port 5000"));