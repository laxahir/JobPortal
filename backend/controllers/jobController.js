const Job = require("../models/Job");
const mongoose = require("mongoose");
const Application = require("../models/Application");

// Create Job
const createJob = async (req, res) => {
    try {
        const { title, company, description } = req.body;

        if (!title || !company || !description) {
            return res.status(400).json({ msg: "All fields are required" });
        }

        const job = new Job({ title, company, description });
        await job.save();

        res.json({ msg: "Job created successfully", job });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: "Server error" });
    }
};


//  Get all jobs (only for logged-in users)
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find();
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ msg: "Server error" });
    }
};

const applyToJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(jobId)) {
            return res.status(400).json({ msg: "Invalid job ID" });
        }

        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ msg: "Job not found" });

        if (!req.user.resume) {
            return res.status(400).json({ msg: "Please upload resume first" });
        }

        const exists = await Application.findOne({ user: req.user._id, job: jobId });
        if (exists) {
            return res.status(400).json({ msg: "Already applied to this job" });
        }

        const application = new Application({
            user: req.user._id,
            job: jobId,
            resume: req.user.resume,
        });
        await application.save();

        res.json({ msg: "Applied successfully", application });
    } catch (err) {
        console.error("Apply job error:", err);
        res.status(500).json({ msg: "Server error", error: err.message });
    }
};

module.exports = { getJobs, applyToJob, createJob };
