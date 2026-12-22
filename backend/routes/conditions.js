
const express = require("express");
const router = express.Router();

// Import shared databases
const conditions = require("../data/conditionsData");
const medicines = require("../data/medicinesData");
const medicalTests = require("../data/testsData");

// Normalize text for accurate matching
function normalize(value) {
    return String(value)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

// Explicit name matching for known variations
const medicineAliases = {
    "oralrehydrationsaltsors": "ors"
};

const testAliases = {
    "urineexamination": "urineroutineexamination",
    "cbc": "completebloodcountcbc"
};

// Find related medicines and tests
function enrichCondition(condition) {

    const relatedMedicines = medicines.filter(medicine => {

        const medicineNames = [
            medicine.name,
            ...(medicine.aliases || [])
        ].map(name => normalize(name));

        const conditionMedicineNames = condition.medicines.map(name => {
            const normalized = normalize(name);
            return medicineAliases[normalized] || normalized;
        });

        const listedInCondition = conditionMedicineNames.some(name =>
            medicineNames.includes(name)
        );

        const listedForCondition = (medicine.conditions || []).some(name =>
            normalize(name) === normalize(condition.name)
        );

        return listedInCondition || listedForCondition;
    });

    const relatedTests = medicalTests.filter(test => {

        const testName = normalize(test.name);

        const listedInCondition = condition.tests.some(name => {
            const normalized = normalize(name);
            const mappedName = testAliases[normalized] || normalized;

            return mappedName === testName;
        });

        const listedForCondition = (
            test.relatedConditions || []
        ).some(name =>
            normalize(name) === normalize(condition.name)
        );

        return listedInCondition || listedForCondition;
    });

    const matchedMedicineNames = relatedMedicines.flatMap(medicine => [
        normalize(medicine.name),
        ...(medicine.aliases || []).map(normalize)
    ]);

    const unavailableMedicines = condition.medicines.filter(name => {
        const normalized = normalize(name);
        const mappedName = medicineAliases[normalized] || normalized;

        return !matchedMedicineNames.includes(mappedName);
    });

    const matchedTestNames = relatedTests.map(test =>
        normalize(test.name)
    );

    const unavailableTests = condition.tests.filter(name => {
        const normalized = normalize(name);
        const mappedName = testAliases[normalized] || normalized;

        return !matchedTestNames.includes(mappedName);
    });

    return {
        ...condition,
        relatedMedicines,
        unavailableMedicines,
        relatedTests,
        unavailableTests
    };
}

// GET all conditions
router.get("/", (req, res) => {

    const data = conditions.map(enrichCondition);

    res.json({
        success: true,
        count: data.length,
        data
    });
});

// SEARCH condition by name, symptoms or keyword
router.get("/search", (req, res) => {

    const keyword = (req.query.q || "").trim().toLowerCase();

    if (!keyword) {
        return res.status(400).json({
            success: false,
            message: "Please enter a disease name or keyword."
        });
    }

    const results = conditions.filter(condition => {

        const searchableFields = [
            condition.name,
            condition.category,
            condition.description,
            ...condition.symptoms,
            ...condition.causes,
            ...condition.medicines,
            ...condition.tests
        ];

        return searchableFields.some(value =>
            value.toLowerCase().includes(keyword)
        );
    });

    const data = results.map(enrichCondition);

    res.json({
        success: true,
        search: keyword,
        count: data.length,
        data,
        message: data.length
            ? "Matching health condition information found."
            : "No matching condition found in the current database."
    });
});

// GET condition by ID
router.get("/:id", (req, res) => {

    const condition = conditions.find(
        item => item.id === Number(req.params.id)
    );

    if (!condition) {
        return res.status(404).json({
            success: false,
            message: "Condition not found."
        });
    }

    res.json({
        success: true,
        data: enrichCondition(condition)
    });
});

module.exports = router;
