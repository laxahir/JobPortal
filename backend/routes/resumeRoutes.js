const express = require("express");
const auth = require("../middleware/auth");
const { upload, uploadResume } = require("../controllers/resumeController");

const router = express.Router();

router.post("/upload", auth, upload.single("resume"), uploadResume);

module.exports = router;
