const { DataTypes } = require("sequelize");
 // Why: define table structure

const sequelize = require("../config/db");
 // Why: connect to DB

const User = sequelize.define("User", {
  name: DataTypes.STRING,
   // Why: store user name

  email: {
    type: DataTypes.STRING,
    unique: true
  },
   // Why: email must be unique

  password: DataTypes.STRING
   // Why: store encrypted password
});

module.exports = User;
 // Why: export model