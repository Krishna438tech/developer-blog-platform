const express = require("express");
const router = express.Router();

const protect = require("../middlewares/authMiddleware");

const {
  createPost,
  getPostsList,
  getPostByID,
  updatePost,
  deletePost
} = require("../controllers/postControllers");

router.post("/", protect, createPost);
router.get("/", getPostsList);
router.get("/:id", getPostByID);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;