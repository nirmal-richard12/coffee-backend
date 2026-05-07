const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Product = sequelize.define("Product", {
  name: DataTypes.STRING,
  price: DataTypes.FLOAT,
  image: DataTypes.STRING,
  description: DataTypes.TEXT,
  category: DataTypes.STRING,       // coffee / cold / dessert
  subcategory: DataTypes.STRING,    // latte / espresso
  tags: DataTypes.JSON              // ["sweet","milk","strong"]
});
module.exports = Product;