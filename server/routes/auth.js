// Week 11 · /api/auth
// F1 · Read writes POST /login. F2 · Write writes POST /signup.
// Switch it on in server.js: app.use("/api/auth", require("./routes/auth"));
// Needs: npm install bcrypt jsonwebtoken, and JWT_SECRET in .env
const express = require("express");
const notBuilt = require("./notBuilt");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// const User = require("../models/User");

const router = express.Router();

// F2 · POST /api/auth/signup
//  name 3+ characters · email not already used (else 409) · password 8+ characters with a letter and a number
//  passwordHash = await bcrypt.hash(password, 10) · role is always "WRITER"
//  reply 201 with { _id, name, email, role } (NEVER passwordHash)
router.post("/signup", notBuilt("F2", "POST /api/auth/signup"));

// F1 · POST /api/auth/login
//  find the user by email · bcrypt.compare(password, user.passwordHash)
//  wrong email OR wrong password -> the same 401 "Email or password is incorrect"
//  token = jwt.sign({ _id, role, name }, process.env.JWT_SECRET, { expiresIn: "8h" })
//  reply { token, name, role }  (full code on handbook page 33)
router.post("/login", notBuilt("F1", "POST /api/auth/login"));

module.exports = router;
