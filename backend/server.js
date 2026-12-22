require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;
// Import API routes
const conditionRoutes = require("./routes/conditions");
const medicineRoutes = require("./routes/medicines");
const symptomRoutes = require("./routes/symptoms");
const testRoutes = require("./routes/tests");
const aiRoutes = require("./routes/ai");
// CORS Middleware
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

// JSON Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "MediAssist AI Backend is Running!"
    });
});

// API routes
app.use("/api/conditions", conditionRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/ai", aiRoutes);
// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found."
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`MediAssist AI server running on port ${PORT}`);
});