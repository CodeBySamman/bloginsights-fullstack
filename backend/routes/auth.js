import express from "express";
const router = express.Router();
import User from "../models/User.js";
import fetchuser from "../middleware/fetchuser.js";
import { body, validationResult } from "express-validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import dotenv from "dotenv";
dotenv.config({ path: './backend/.env' })

const JWT_SECRET = process.env.JWT_SECRET;


// route:1 create user no login required
router.post(
  "/createuser",
  [
    body("name")
      .isLength({ min: 3 })
      .withMessage("Name minLength is 3 characters"),
    body("email").isEmail().withMessage("Enter valid email"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password minLength is 8 characters"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      let user = await User.findOne({ email: req.body.email });
      if (user) {
        return res.status(400).json({
          error: "Sorry a user with this email already exists",
        });
      }

      const salt = await bcrypt.genSalt(10);
      const secPassword = await bcrypt.hash(req.body.password, salt);

      user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secPassword,
      });
      const data = {
        user: {
          id: user.id,
        },
      };

      const authtoken = jwt.sign(data, JWT_SECRET);
  
      res.json({
        ok: true,
        authtoken,
      });
    } catch (error) {
      console.log(error.message);
      res.status(500).send("Some error occured");
    }
  },
);



// Route:2 Authenticate a user using :Post "/api/auth/login No login required
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Enter valid email"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password minLength is 8 characters"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    let { email, password } = req.body;

    try {
      let user = await User.findOne({ email });
      if (!user) {
        return res
          .status(400)
          .json({ error: "Please try to login with correct Credentials" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res
          .status(400)
          .json({ error: "Please try to login with correct Credentials" });
      }

      const data = {
        user: {
          id: user.id,
        },
      };
      const authtoken = jwt.sign(data, JWT_SECRET);

      res.json({
        ok: true,
        authtoken,
      });
    } catch (error) {
      console.log(error.message);
      res.status(500).send("Some error occured");
    }
  },
);



// Route:3  Get logged in user detail "/api/auth/getuser  login required
router.get("/getuser", fetchuser, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    res.send(user);
  } catch (error) {
    console.log(error.message);
    res.status(500).send("Some error occured");
  }
});
export default router;
