const express = require("express");
const router = express.Router();

const users = require("../data/usersData");

router.get("/", (req, res) => {
  res.json(users);
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User tidak ditemukan"
    });
  }

  res.json(user);
});

router.post("/", (req, res) => {
  const { nama, umur, status } = req.body;

  const userBaru = {
    id: users.length + 1,
    nama,
    umur,
    status
  };

  users.push(userBaru);

  res.status(201).json({
    message: "User berhasil ditambahkan",
    data: userBaru
  });
});

module.exports = router;