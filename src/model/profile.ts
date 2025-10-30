// models/Profile.js
const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: String,
  img: {
    data: Buffer,
    contentType: String,
  },
});

module.exports = mongoose.model("Profile", profileSchema);
