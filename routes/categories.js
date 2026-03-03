const express = require("express");
const fs = require("fs");
const router = express.Router();

const getData = () => JSON.parse(fs.readFileSync("./data.json"));
const saveData = (data) => fs.writeFileSync("./data.json", JSON.stringify(data, null, 2));

router.get("/", (req, res) => {
  const data = getData();
  res.json(data.categories);
});

router.post("/", (req, res) => {
  const data = getData();
  const newCategory = {
    id: data.categories.length + 1,
    ...req.body
  };

  data.categories.push(newCategory);
  saveData(data);

  res.status(201).json(newCategory);
});


module.exports = router;