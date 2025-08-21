const express = require("express");
const { getJobs, applyToJob, createJob } = require("../controllers/jobController");
const auth = require("../middleware/auth");

const router = express.Router();

// Get all jobs (login required)
router.get("/", auth, getJobs);

// Apply to job (login required)
router.post("/apply/:jobId", auth, applyToJob);

// Create a new job (only logged-in user can create)
router.post("/", auth, createJob);

module.exports = router;
