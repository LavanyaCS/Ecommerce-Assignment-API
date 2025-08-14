const express = require("express");
const { registerUser, loginUser, allUsers } = require("../controller/UserController");
const router = express.Router();

router.post("/auth/register",registerUser);
router.post("/auth/login",loginUser);
router.get("/users/",allUsers);


module.exports = router;