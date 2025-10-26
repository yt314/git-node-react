const express = require("express");
const router = express.Router();
const userControllre = require("../controllers/userController");

router.post("/login",userControllre.loginUser);
router.post("/register",userControllre.registerUser);

module.exports = router
