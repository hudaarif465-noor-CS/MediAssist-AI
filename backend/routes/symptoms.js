const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
    const { symptoms, duration } = req.body;

    if (!symptoms || !symptoms.trim()) {
        return res.status(400).json({
            success: false,
            message: "Please enter your symptoms."
        });
    }

    res.status(200).json({
        success: true,
        message: "Symptoms received successfully.",
        data: {
            symptoms,
            duration: duration || "Not specified",
            notice: "Educational information only. Not a medical diagnosis."
        }
    });
});

module.exports = router;