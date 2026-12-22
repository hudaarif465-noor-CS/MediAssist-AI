
const express = require("express");
const router = express.Router();

/*
  MEDIASSIST AI
  Medicine Information Database
*/

const medicines = [
    {
        id: 1,
        name: "Paracetamol",
        aliases: ["Acetaminophen", "Panadol", "Calpol"],
        category: "Pain Relief",
        uses: ["Fever", "Headache", "Toothache", "Mild pain"],
        conditions: ["Fever", "Common Cold", "Influenza", "Headache"],
        howItWorks: "Helps reduce fever and relieve pain.",
        whenUsed: "Generally used when fever or mild to moderate pain occurs.",
        howToTake: "Follow the product label or healthcare professional's instructions. Do not exceed the recommended amount.",
        sideEffects: ["Nausea", "Skin rash (uncommon)"],
        precautions: [
            "Avoid taking multiple products containing paracetamol.",
            "Seek medical advice if you have liver disease.",
            "Overdose can cause serious liver damage."
        ],
        warnings: "Seek urgent medical help if an overdose is suspected."
    },
    {
        id: 2,
        name: "Cetirizine",
        aliases: ["Zyrtec"],
        category: "Antihistamine",
        uses: ["Allergy symptoms", "Sneezing", "Runny nose", "Itching"],
        conditions: ["Allergic Rhinitis", "Hay Fever", "Urticaria"],
        howItWorks: "Blocks histamine, a substance involved in allergic reactions.",
        whenUsed: "Generally used for allergy symptoms such as sneezing, itching and runny nose.",
        howToTake: "Follow the product label or medical advice.",
        sideEffects: ["Drowsiness", "Dry mouth", "Fatigue"],
        precautions: [
            "May cause drowsiness.",
            "Avoid alcohol if it increases drowsiness.",
            "Ask a doctor about use if you have kidney problems."
        ],
        warnings: "Seek medical help for severe allergic reactions or breathing difficulty."
    },
    {
        id: 3,
        name: "Omeprazole",
        aliases: ["Losec"],
        category: "Acid Reducer",
        uses: ["Heartburn", "Acid reflux", "Stomach acid reduction"],
        conditions: ["GERD", "Acid Reflux", "Peptic Ulcer"],
        howItWorks: "Reduces the amount of acid produced by the stomach.",
        whenUsed: "Used for certain acid-related stomach and oesophagus conditions.",
        howToTake: "Often taken before a meal, according to the product instructions or medical advice.",
        sideEffects: ["Headache", "Nausea", "Abdominal pain", "Diarrhea"],
        precautions: [
            "Tell your doctor about other medicines you use.",
            "Long-term use requires appropriate medical review."
        ],
        warnings: "Persistent swallowing difficulty, unexplained weight loss or vomiting blood needs medical assessment."
    },
    {
        id: 4,
        name: "Metformin",
        aliases: ["Glucophage"],
        category: "Antidiabetic",
        uses: ["Blood glucose control"],
        conditions: ["Type 2 Diabetes"],
        howItWorks: "Helps lower blood glucose by reducing glucose production in the liver and improving insulin response.",
        whenUsed: "Commonly prescribed for Type 2 Diabetes.",
        howToTake: "Usually taken with meals when prescribed. Follow the exact prescription.",
        sideEffects: ["Nausea", "Diarrhea", "Stomach discomfort"],
        precautions: [
            "Kidney function should be assessed by a healthcare professional.",
            "Tell your doctor about other medicines.",
            "Do not start or stop it without medical advice."
        ],
        warnings: "Severe weakness, breathing difficulty or unusual muscle pain requires urgent medical assessment."
    },
    {
        id: 5,
        name: "Ibuprofen",
        aliases: ["Brufen", "Advil", "Motrin"],
        category: "NSAID Pain Relief",
        uses: ["Pain", "Fever", "Inflammation"],
        conditions: ["Headache", "Arthritis", "Muscle Pain", "Period Pain"],
        howItWorks: "Reduces substances involved in pain, fever and inflammation.",
        whenUsed: "Used for certain types of pain, fever and inflammation.",
        howToTake: "Follow the product label or prescription. Taking it with food may reduce stomach irritation.",
        sideEffects: ["Stomach pain", "Nausea", "Heartburn"],
        precautions: [
            "May not be suitable for people with stomach ulcers or kidney disease.",
            "Avoid combining with other NSAIDs unless advised.",
            "Ask a doctor before use during pregnancy."
        ],
        warnings: "Can increase the risk of stomach bleeding and kidney problems."
    },
    {
        id: 6,
        name: "Amoxicillin",
        aliases: ["Amoxil"],
        category: "Antibiotic",
        uses: ["Treatment of certain bacterial infections"],
        conditions: ["Certain Bacterial Infections", "Some Respiratory Infections", "Some Ear Infections"],
        howItWorks: "An antibiotic that works by interfering with bacterial cell wall formation.",
        whenUsed: "Only when prescribed for a bacterial infection that it can treat.",
        howToTake: "Take exactly as prescribed. Follow the prescribed schedule and course.",
        sideEffects: ["Diarrhea", "Nausea", "Skin rash"],
        precautions: [
            "Tell your doctor if you have a penicillin allergy.",
            "Do not use leftover antibiotics.",
            "Does not treat viral infections such as common cold or flu."
        ],
        warnings: "Swelling of the face or throat and breathing difficulty may indicate a serious allergic reaction."
    },
    {
        id: 7,
        name: "Salbutamol",
        aliases: ["Albuterol", "Ventolin"],
        category: "Bronchodilator",
        uses: ["Relief of bronchospasm", "Wheezing", "Breathing difficulty"],
        conditions: ["Asthma", "COPD"],
        howItWorks: "Relaxes airway muscles to help improve airflow.",
        whenUsed: "Used as a prescribed reliever for certain breathing symptoms.",
        howToTake: "Use the inhaler or other prescribed form according to the doctor's instructions.",
        sideEffects: ["Tremor", "Fast heartbeat", "Headache"],
        precautions: [
            "Follow your asthma treatment plan.",
            "Tell your doctor if you need the reliever more frequently than usual."
        ],
        warnings: "Severe or worsening breathing difficulty requires urgent medical care."
    },
    {
        id: 8,
        name: "Oral Rehydration Salts (ORS)",
        aliases: ["Oral Rehydration Solution"],
        category: "Rehydration",
        uses: ["Replacing fluids and electrolytes"],
        conditions: ["Diarrhea", "Dehydration"],
        howItWorks: "Helps the intestine absorb water and electrolytes.",
        whenUsed: "Used to help prevent or treat dehydration caused by fluid loss.",
        howToTake: "Mix with exactly the amount of safe water stated on the packet.",
        sideEffects: ["Vomiting may occur in some cases"],
        precautions: [
            "Do not make the solution more concentrated or diluted than instructed.",
            "Seek medical advice for severe dehydration or persistent symptoms."
        ],
        warnings: "Severe dehydration, confusion or inability to drink requires urgent medical attention."
    }
];

// GET all medicines
router.get("/", (req, res) => {
    res.json({
        success: true,
        count: medicines.length,
        data: medicines
    });
});

// SEARCH medicine OR disease by keyword
router.get("/search", (req, res) => {
    const keyword = (req.query.q || "").trim().toLowerCase();

    if (!keyword) {
        return res.status(400).json({
            success: false,
            message: "Please enter a medicine or disease name."
        });
    }

    const results = medicines.filter(medicine => {
        const searchableFields = [
            medicine.name,
            medicine.category,
            medicine.howItWorks,
            medicine.whenUsed,
            ...medicine.aliases,
            ...medicine.uses,
            ...medicine.conditions
        ];

        return searchableFields.some(value =>
            value.toLowerCase().includes(keyword)
        );
    });

    res.json({
        success: true,
        search: keyword,
        count: results.length,
        data: results,
        message: results.length
            ? "Matching medicine information found."
            : "No matching medicine found in the current database."
    });
});

// GET medicine by ID
router.get("/:id", (req, res) => {
    const medicine = medicines.find(
        item => item.id === Number(req.params.id)
    );

    if (!medicine) {
        return res.status(404).json({
            success: false,
            message: "Medicine not found."
        });
    }

    res.json({
        success: true,
        data: medicine
    });
});

module.exports = router;
