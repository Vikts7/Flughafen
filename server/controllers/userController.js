const { User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const {
      username,
      password,
      email,
      firstName,
      lastName,
      egn,
      address,
      phone,
    } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const usersCount = await User.count();

    let role = "employee";

    if (usersCount === 0) {
      role = "admin";
    }

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      firstName,
      lastName,
      egn,
      address,
      phone,
      role,
    });

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ where: { username } });

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(400).json({ message: "Wrong password" });
  }

  const token = jwt.sign({ id: user.id, role: user.role }, "SECRET_KEY", {
    expiresIn: "1h",
  });

  // Send back token, role, and user info
  res.json({
    token,
    role: user.role,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    },
  });
};

exports.getUsers = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      email,
      username,
      firstName,
      lastName,
    } = req.query;

    const offset = (page - 1) * limit;

    // Only include filters if they are provided
    const where = {};
    if (email) where.email = email;
    if (username) where.username = username;
    if (firstName) where.firstName = firstName;
    if (lastName) where.lastName = lastName;

    const users = await User.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      total: users.count,
      pages: Math.ceil(users.count / limit),
      data: users.rows,
    });
  } catch (err) {
    res.status(500).json(err);
  }
};
