const express = require("express");
const { check, validationResult } = require("express-validator");
const Todo = require("../models/Todo");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Ambil semua todo milik user
router.get("/", auth, async (req, res) => {
  const todos = await Todo.find({ user: req.user.id });
  res.json(todos);
});

// Tambah todo
router.post(
  "/",
  [auth, check("text", "Text is required").not().isEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const todo = new Todo({ text: req.body.text, user: req.user.id });
    await todo.save();
    res.json(todo);
  }
);

// Update todo (toggle completed)
router.patch("/:id", auth, async (req, res) => {
  const todo = await Todo.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { $set: { completed: req.body.completed } },
    { new: true }
  );
  res.json(todo);
});

// Hapus todo
router.delete("/:id", auth, async (req, res) => {
  await Todo.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ msg: "Todo deleted" });
});

module.exports = router;
