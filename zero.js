const express = require("express");

const app = express();

const usersRoute = require("./routes/users");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server utama aktif 🔥");
});

app.use("/users", usersRoute);

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});