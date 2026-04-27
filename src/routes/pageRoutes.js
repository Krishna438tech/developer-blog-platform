const express = require("express");
const router = express.Router();

const {
  showRegisterPage,
  showLoginPage,
  registerUserPage,
  loginUserPage,
  showDashboardPage,
  showCreatePostPage,
  createPostPage,
  showSinglePostPage,
  logoutUser,
  showProfilePage,
  updateProfilePage,
  showEditPostPage,
  updatePostPage,
  deletePostPage,
  likePostPage,
  addCommentPage
} = require("../controllers/pageController");

router.get("/register", showRegisterPage);
router.get("/login", showLoginPage);

router.post("/register", registerUserPage);
router.post("/login", loginUserPage);

router.get("/dashboard", showDashboardPage);
router.get("/posts/create", showCreatePostPage);
router.post("/posts/create", createPostPage);

router.get("/posts/:id", showSinglePostPage);

router.get("/profile", showProfilePage);
router.get("/logout", logoutUser);

router.post("/profile", updateProfilePage);

router.get("/posts/:id/edit", showEditPostPage);
router.post("/posts/:id/edit", updatePostPage);
router.post("/posts/:id/delete", deletePostPage);

router.post("/posts/:id/like", likePostPage);
router.post("/posts/:id/comment", addCommentPage);


module.exports = router;