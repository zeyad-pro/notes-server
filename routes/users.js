import express from 'express'
// const { register, login } = require("../controllers/user");
import { register, login } from "../controllers/user.js";
const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);

export default router;