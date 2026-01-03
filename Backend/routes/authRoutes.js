// const router = require("express").Router();
// const ctrl = require("../controllers/authController");
// const auth = require("../middleware/authMiddleware");

// router.post("/register", ctrl.register);
// router.post("/login", ctrl.login);
// router.get("/dashboard", auth, ctrl.dashboard);

// module.exports = router;



const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../controllers/authControllers");

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;
