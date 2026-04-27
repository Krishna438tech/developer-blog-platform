const express = require("express");
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");


const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postsRoutes");
const pageRoutes = require("./routes/pageRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

app.get("/", (req, res) => {
  res.redirect("/login");
});

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

app.use("/", pageRoutes);

module.exports = app;


// const express = require("express");
// const cors = require("cors");
// const postsRouter = require("./routes/postsRoutes");
// const commentRouter = require("./routes/commentRoutes");
// const app = express();

// //app.use(express.json());
// //app.use(cors());

// app.get("/", (req, res) => {
//   res.send("Server is running ");
// });

// //app.use("/posts", postsRouter); 

// //app.use("/comments", commentRouter);

// module.exports = app;

// const express = require("express");
// const cors = require("cors");

// const app = express();

// // app.use(cors());
// app.use(express.json());
// const users = [];

// function generateToken() {
//   let options = [
//     'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p',
//     'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
//     'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P',
//     'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
//     '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'
//   ];

//   let token = "";

//   for (let i = 0; i < 32; i++) {
//     token += options[Math.floor(Math.random() * options.length)];
//   }

//   return token;
// }

// app.get("/", (req, res) => {
//   res.send("Server is running");
// });

// app.post("/signup", (req, res) => {
//   const username = req.body.username;
//   const password = req.body.password;

//   users.push({
//     username,
//     password
//   });

//   res.send({
//     message: "You have signed up"
//   });
// });

// app.post("/signin", (req, res) => {
//   const username = req.body.username;
//   const password = req.body.password;

//   const user = users.find(
//     user => user.username === username && user.password === password
//   );

//   if (user) {
//     const token = generateToken();
//     user.token = token;

//     res.send({
//       token
//     });

//     console.log(users);
//   } else {
//     res.status(403).send({
//       message: "Invalid username or password"
//     });
//   }
// });

// module.exports = app;