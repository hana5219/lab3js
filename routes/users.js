const express = require("express");
const fs = require("fs");
const router = express.Router();

const getData = () => JSON.parse(fs.readFileSync("./data.json"));
const saveData = (data) => fs.writeFileSync("./data.json", JSON.stringify(data, null, 2));

router.get("/", (req, res) => {
  const data = getData();
  res.json(data.users);
});

router.get("/:id", (req, res) => {
  const data = getData();
  const user = data.users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: "Not found" });

  res.json(user);
});

router.post("/", (req, res) => {
  const data = getData();
  const newUser = {
    id: data.users.length + 1,
    ...req.body
  };

  data.users.push(newUser);
  saveData(data);

  res.status(201).json(newUser);
});

router.patch("/:id", (req, res) => {
  const data = getData();
  const user = data.users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: "Not found" });

  user.password = req.body.password;
  saveData(data);

  res.json(user);
});

router.delete("/:id", (req, res) => {
  const data = getData();
  data.users = data.users.filter(u => u.id != req.params.id);
  saveData(data);

  res.json({ message: "Deleted" });
});

module.exports = router;