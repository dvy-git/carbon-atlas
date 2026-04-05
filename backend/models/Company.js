const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  credits: { type: Number, default: 1000 }
});

module.exports = mongoose.model("Company", CompanySchema);