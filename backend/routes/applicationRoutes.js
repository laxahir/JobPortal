const express = require("express");
const auth = require("../middleware/auth");
const { getApplications } = require("../controllers/applicationController");

const router = express.Router();

router.get("/", auth, getApplications);

module.exports = router;
