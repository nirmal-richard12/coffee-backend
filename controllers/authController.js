const User = require("../models/User");
 // Why: use User table

const bcrypt = require("bcryptjs");
 // Why: encrypt password

const jwt = require("jsonwebtoken");
 // Why: create login token

// REGISTER
const register = async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
   // Why: secure password

  const user = await User.create({
    name,
    email,
    password: hashedPassword
  });
   // Why: save user in DB

  res.json(user);
};

// LOGIN
const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
   // Why: find user by email

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
   // Why: check password

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid password" });
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
   // Why: generate token

  res.json({ message: "Login successful", token });
};

module.exports = { register, login };
 // Why: export functions