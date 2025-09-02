const mongoose = require("mongoose");

// Schema untuk user
const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true }, // email unik
  password: { type: String, required: true } // password disimpan hash
});

module.exports = mongoose.model("User", UserSchema);
