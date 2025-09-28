const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  busNo: String,
  driverName: String,
  driverNo: String,
  category: { type: String, enum: ["trip", "route"], default: "trip" },
  availability: { type: Boolean, default: true },
});

module.exports = mongoose.model("Bus", busSchema);
