
const express = require("express");
const router = express.Router();

const medicalTests = [
    {
        id: 1,
        name: "HbA1c Test",
        category: "Diabetes",
        relatedConditions: ["Type 2 Diabetes"],
        purpose: "Measures average blood sugar levels over approximately 2–3 months.",
        whyRecommended: "Helps screen for or monitor diabetes.",
        preparation: "Usually no fasting is required.",
        resultInfo: "Results are interpreted using laboratory reference ranges and clinical context."
    },
    {
        id: 2,
        name: "Fasting Blood Glucose",
        category: "Diabetes",
        relatedConditions: ["Type 2 Diabetes"],
        purpose: "Measures blood glucose after fasting.",
        whyRecommended: "Helps screen for or monitor blood sugar problems.",
        preparation: "Follow laboratory instructions, commonly at least 8 hours of fasting.",
        resultInfo: "Results are assessed against established clinical thresholds."
    },
    {
        id: 3,
        name: "Complete Blood Count (CBC)",
        category: "Blood",
        relatedConditions: ["Anemia", "Influenza (Flu)"],
        purpose: "Measures red blood cells, white blood cells, hemoglobin and platelets.",
        whyRecommended: "May help investigate anemia, infections and blood-related conditions.",
        preparation: "Usually no special preparation is required.",
        resultInfo: "Blood cell measurements are interpreted together."
    },
    {
        id: 4,
        name: "Lipid Profile",
        category: "Heart Health",
        relatedConditions: ["High Blood Pressure"],
        purpose: "Measures cholesterol and triglyceride levels.",
        whyRecommended: "Helps assess cardiovascular risk.",
        preparation: "Fasting requirements depend on laboratory instructions.",
        resultInfo: "Results are assessed alongside other cardiovascular risk factors."
    },
    {
        id: 5,
        name: "Thyroid Function Test (TSH)",
        category: "Thyroid",
        relatedConditions: ["Hypothyroidism"],
        purpose: "Measures thyroid-stimulating hormone.",
        whyRecommended: "May help investigate thyroid problems.",
        preparation: "Usually no fasting is required.",
        resultInfo: "TSH may be interpreted alongside T3 and T4 tests."
    },
    {
        id: 6,
        name: "Urine Routine Examination",
        category: "Urine",
        relatedConditions: ["Diarrhea"],
        purpose: "Examines urine for signs of infection and other abnormalities.",
        whyRecommended: "May help investigate urinary symptoms and hydration concerns.",
        preparation: "Follow sample collection instructions.",
        resultInfo: "Results are interpreted with symptoms and other findings."
    }
];

// GET all medical tests
router.get("/", (req, res) => {
    res.json({
        success: true,
        count: medicalTests.length,
        data: medicalTests
    });
});

// SEARCH medical tests
router.get("/search", (req, res) => {
    const keyword = (req.query.q || "").trim().toLowerCase();

    if (!keyword) {
        return res.status(400).json({
            success: false,
            message: "Please enter a medical test name or condition."
        });
    }

    const results = medicalTests.filter(test => {
        const fields = [
            test.name,
            test.category,
            test.purpose,
            test.whyRecommended,
            ...test.relatedConditions
        ];

        return fields.some(value =>
            value.toLowerCase().includes(keyword)
        );
    });

    res.json({
        success: true,
        search: keyword,
        count: results.length,
        data: results
    });
});

// GET medical test by ID
router.get("/:id", (req, res) => {
    const test = medicalTests.find(
        item => item.id === Number(req.params.id)
    );

    if (!test) {
        return res.status(404).json({
            success: false,
            message: "Medical test not found."
        });
    }

    res.json({
        success: true,
        data: test
    });
});

module.exports = router;
