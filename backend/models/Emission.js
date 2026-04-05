const mongoose = require("mongoose");

const EmissionSchema = new mongoose.Schema({
  electricity: Number,
  fuel: Number,
  employees: Number,
  transport: Number,
  totalEmission: Number
});

module.exports = mongoose.model("Emission", EmissionSchema);