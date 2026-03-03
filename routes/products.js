const express = require("express");
const fs = require("fs");
const router = express.Router();

const getData = () => JSON.parse(fs.readFileSync("./data.json"));
const saveData = (data) => fs.writeFileSync("./data.json", JSON.stringify(data, null, 2));

// GET all
router.get("/", (req, res) => {
  const data = getData();
  res.json(data.products);
});

// GET by ID
router.get("/:id", (req, res) => {
  const data = getData();
  const product = data.products.find(p => p.id == req.params.id);

  if (!product) return res.status(404).json({ message: "Not found" });

  res.json(product);
});

// PUT
router.put("/:id", (req, res) => {
  const data = getData();
  const index = data.products.findIndex(p => p.id == req.params.id);

  if (index === -1) return res.status(404).json({ message: "Not found" });

  data.products[index] = { id: parseInt(req.params.id), ...req.body };
  saveData(data);

  res.json(data.products[index]);
});

// PATCH
router.patch("/:id", (req, res) => {
  const data = getData();
  const product = data.products.find(p => p.id == req.params.id);

  if (!product) return res.status(404).json({ message: "Not found" });

  Object.assign(product, req.body);
  saveData(data);

  res.json(product);
});

// DELETE
router.delete("/:id", (req, res) => {
  const data = getData();
  data.products = data.products.filter(p => p.id != req.params.id);
  saveData(data);

  res.json({ message: "Deleted" });
});

const productController = require("../controllers/productController");

router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.put("/:id", productController.replaceProduct);
router.patch("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

module.exports = router;