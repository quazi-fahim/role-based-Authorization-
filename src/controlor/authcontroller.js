const User = require("../model/usermodel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const backlist=require('../utils/backlist')

exports.Signup = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    const hashPasword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashPasword,
      role,
    });
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET
    );

    res
      .status(201)
      .json({ message: "Register And Login successfully", token, user });
  } catch (err) {
    res.status(404).json({ message: "Not Register yet please try again" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "user not found" });
    const ismatch = await bcrypt.compare(password, user.password);

    if (!ismatch)
      return res.status(400).json({ message: "Invalid Credentials" });
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1hr" }
    );
    const refreshToken = jwt.sign(
      {
        _id: user._id,
        role: user.role,
      },
      process.env.REFRESH_SECRET_KEY,
      { expiresIn: "1D" }
    );
    res.json({ token, user, refreshToken, message: "Logged in sucessfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.logout = (req, res) => {
  try {
    const auth = req.header[authorization];
    if (!auth)
      return res
        .status(403)
        .json({ message: "Authorized header missing", success: false });
    const token = auth;
    if (!token)
      return res.status(403).json({ message: "Token missing", success: false });
    backlist.push(token);
    res.json({ token, user, refreshToken, message: "Logout  sucessfully" });
  } catch (err) {
    res.status(500).json({ error: error.message });
  }
};

exports.RefreshTkn = async (req, res) => {
  try {
    const { token: refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token missing!" });
    }

    jwt.verify(refreshToken, process.env.REFRESH_SECRET_KEY, (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: "Invalid refresh token!" });
      }
      const accessToken = jwt.sign(
        {
          _id: decoded._id,
          role: decoded.role,
        },
        process.env.SECRET_KEY,
        { expiresIn: "1h" }
      );
      res.status(200).json({ accessToken });
    });
  } catch (err) {
    res.status(500).json({ error: error.message });
  }
};
