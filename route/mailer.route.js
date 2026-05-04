const express = require("express");

const router = express.Router();
const mailSender = require("../controller/mailSender.controller");

router.route("/").post(mailSender);

module.exports = router;
