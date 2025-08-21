const Application = require("../models/Application");

const getApplications = async (req, res) => {
    try {
        // applications for the logged-in user
        const applications = await Application.find({ user: req.user.id })
            .populate("job");
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
};

module.exports = { getApplications };
