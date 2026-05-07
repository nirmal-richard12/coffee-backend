const express = require("express");
const router = express.Router();


const { 
  getProducts, 
  addProduct, 
  getProductById, 
  searchProducts, 
  getProductsByCategory,
  deleteProduct, 
  updateProduct 
} = require("../controllers/productController");

router.get("/search", searchProducts);
router.get("/category", getProductsByCategory);

router.get("/:id", getProductById);

router.post("/", addProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

router.get("/", getProducts);

module.exports = router;