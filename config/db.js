const { Sequelize } = require("sequelize");
 // Why: import Sequelize

require("dotenv").config();
 // Why: read .env values

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql"
  }
);
 // Why: connect Node → MySQL

module.exports = sequelize;
 // Why: export connection