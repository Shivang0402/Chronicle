const express = require("express");
const router = express.Router();
const { getAvatar } = require("../controllers/avatarController");

router.get("/", getAvatar);

module.exports = router;
