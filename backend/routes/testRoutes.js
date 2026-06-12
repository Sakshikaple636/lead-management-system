const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get(
  "/manager-dashboard",
  authMiddleware,
  roleMiddleware("manager"),
  (req, res) => {
    res.json({
      message: "Welcome Manager",
    });
  }
);

router.get(
  "/agent-dashboard",
  authMiddleware,
  roleMiddleware("agent"),
  (req, res) => {
    res.json({
      message: "Welcome Agent",
    });
  }
);

module.exports = router;