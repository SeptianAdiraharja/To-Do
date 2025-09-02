const mongoose = require("mongoose");

// Schema untuk todo
const TodoSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // relasi ke user
  text: { type: String, required: true }, // isi todo
  completed: { type: Boolean, default: false }, // status selesai/belum
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Todo", TodoSchema);
