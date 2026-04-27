const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/userModel");
const Post = require("../models/postModel");

const showRegisterPage = (req, res) => {
  res.render("pages/register", { error: null });
};

const showLoginPage = (req, res) => {
  res.render("pages/login", { error: null });
};

const registerUserPage = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const oldUser = await User.findOne({ email });

    if (oldUser) {
      return res.render("pages/register", {
        error: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.redirect("/login");
  } catch (error) {
    res.render("pages/register", {
      error: "Something went wrong"
    });
  }
};

const loginUserPage = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.render("pages/login", {
        error: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.render("pages/login", {
        error: "Invalid password"
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true
    });

    res.redirect("/dashboard");
  } catch (error) {
    res.render("pages/login", {
      error: "Login failed"
    });
  }
};

const getUserFromToken = async (req) => {
  const token = req.cookies.token;

  if (!token) {
    return null;
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id).select("-password");

  return user;
};

const showDashboardPage = async (req, res) => {
  try {
    const user = await getUserFromToken(req);

    if (!user) return res.redirect("/login");

    const search = req.query.search || "";
    const page = Number(req.query.page) || 1;
    const limit = 3;
    const skip = (page - 1) * limit;

    const query = {
      title: { $regex: search, $options: "i" }
    };

    const posts = await Post.find(query)
      .populate("author", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPosts = await Post.countDocuments(query);
    const totalPages = Math.ceil(totalPosts / limit);

    res.render("pages/dashboard", {
      user,
      posts,
      search,
      page,
      totalPages
    });
  } catch (error) {
    res.redirect("/login");
  }
};

const showCreatePostPage = async (req, res) => {
  const user = await getUserFromToken(req);

  if (!user) {
    return res.redirect("/login");
  }

  res.render("pages/createPost", { user, error: null });
};

const createPostPage = async (req, res) => {
  try {
    const user = await getUserFromToken(req);

    if (!user) {
      return res.redirect("/login");
    }

    const { title, content } = req.body;

    await Post.create({
      title,
      content,
      author: user._id
    });

    res.redirect("/dashboard");
  } catch (error) {
    res.render("pages/createPost", {
      user: null,
      error: "Post creation failed"
    });
  }
};

const showSinglePostPage = async (req, res) => {
  try {
    const user = await getUserFromToken(req);

    const post = await Post.findById(req.params.id)
      .populate("author", "name email")
      .populate("comments.user", "name email");

    if (!post) {
      return res.send("Post not found");
    }

    res.render("pages/post", { post, user });
  } catch (error) {
    res.send("Something went wrong");
  }
};

const showProfilePage = async (req, res) => {
  try {
    const user = await getUserFromToken(req);

    if (!user) {
      return res.redirect("/login");
    }

    res.render("pages/profile", { user });
  } catch (error) {
    res.redirect("/login");
  }
};

const updateProfilePage = async (req, res) => {
  try {
    const user = await getUserFromToken(req);

    if (!user) return res.redirect("/login");

    const { name, bio } = req.body;

    await User.findByIdAndUpdate(user._id, {
      name,
      bio
    });

    res.redirect("/profile");
  } catch (error) {
    res.redirect("/profile");
  }
};

const showEditPostPage = async (req, res) => {
  const user = await getUserFromToken(req);

  if (!user) return res.redirect("/login");

  const post = await Post.findById(req.params.id);

  if (!post) return res.send("Post not found");

  if (post.author.toString() !== user._id.toString()) {
    return res.send("You cannot edit this post");
  }

  res.render("pages/editPost", { post, user });
};

const updatePostPage = async (req, res) => {
  const user = await getUserFromToken(req);

  if (!user) return res.redirect("/login");

  const post = await Post.findById(req.params.id);

  if (!post) return res.send("Post not found");

  if (post.author.toString() !== user._id.toString()) {
    return res.send("You cannot update this post");
  }

  post.title = req.body.title;
  post.content = req.body.content;

  await post.save();

  res.redirect("/dashboard");
};

const deletePostPage = async (req, res) => {
  const user = await getUserFromToken(req);

  if (!user) return res.redirect("/login");

  const post = await Post.findById(req.params.id);

  if (!post) return res.send("Post not found");

  if (post.author.toString() !== user._id.toString()) {
    return res.send("You cannot delete this post");
  }

  await post.deleteOne();

  res.redirect("/dashboard");
};

const likePostPage = async (req, res) => {
  const user = await getUserFromToken(req);

  if (!user) return res.redirect("/login");

  const post = await Post.findById(req.params.id);

  const alreadyLiked = post.likes.includes(user._id);

  if (alreadyLiked) {
    post.likes.pull(user._id);
  } else {
    post.likes.push(user._id);
  }

  await post.save();

  res.redirect(`/posts/${post._id}`);
};

const addCommentPage = async (req, res) => {
  const user = await getUserFromToken(req);

  if (!user) return res.redirect("/login");

  const post = await Post.findById(req.params.id);

  post.comments.push({
    text: req.body.text,
    user: user._id
  });

  await post.save();

  res.redirect(`/posts/${post._id}`);
};

const logoutUser = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};

module.exports = {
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
};