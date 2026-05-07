const Product = require("../models/Product");
const { Op } = require("sequelize");

// ✅ GET all products
const getProducts = async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
};


// ✅ ADD product (UPDATED STRUCTURE)
const addProduct = async (req, res) => {
  const { name, price, image, description, category, subcategory, tags } = req.body;

  const product = await Product.create({
    name,
    price,
    image,
    description,
    category,
    subcategory,
    tags
  });

  // 🔔 realtime alert (your existing feature)
  if (req.io) {
    req.io.emit("new_product_alert", {
      name: product.name,
      message: "Fresh coffee just added!"
    });
  }

  res.json(product);
};


// ✅ GET product by ID
const getProductById = async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  res.json(product);
};


// ✅ SEARCH (UPGRADED 🔥)
const searchProducts = async (req, res) => {
  const keyword = req.query.q || "";

  const products = await Product.findAll({
    where: {
      [Op.or]: [
        { name: { [Op.like]: `%${keyword}%` } },
        { category: { [Op.like]: `%${keyword}%` } },
        { subcategory: { [Op.like]: `%${keyword}%` } }
      ]
    }
  });

  res.json(products);
};


// ✅ CATEGORY FILTER
const getProductsByCategory = async (req, res) => {
  const category = req.query.category;

  const products = await Product.findAll({
    where: { category }
  });

  res.json(products);
};


// ✅ UPDATE product
const updateProduct = async (req, res) => {
  const product = await Product.findByPk(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  await product.update(req.body);
  res.json(product);
};


// ✅ DELETE product
const deleteProduct = async (req, res) => {
  const product = await Product.findByPk(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  await product.destroy();
  res.json({ message: "Product deleted" });
};


module.exports = {
  getProducts,
  addProduct,
  getProductById,
  searchProducts,
  getProductsByCategory,
  updateProduct,
  deleteProduct
};