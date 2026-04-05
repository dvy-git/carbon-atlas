const mongoose = require("mongoose");

const EmissionSchema = new mongoose.Schema({
  companyId: String,
  amount: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Emission", EmissionSchema);