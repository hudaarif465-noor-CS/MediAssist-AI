const conditions = [
    {
        id: 1,
        name: "Common Cold",
        category: "Respiratory",
        description: "A common viral infection affecting the nose and throat.",

        symptoms: [
            "Runny nose",
            "Sneezing",
            "Sore throat",
            "Cough",
            "Nasal congestion",
            "Mild fever"
        ],

        causes: [
            "Rhinoviruses and other respiratory viruses",
            "Contact with infected respiratory droplets",
            "Touching contaminated surfaces and then the face"
        ],

        riskFactors: [
            "Close contact with infected people",
            "Weakened immune system",
            "Frequent exposure to respiratory viruses"
        ],

        diagnosis: "Usually identified through symptoms and medical history. Testing is not routinely needed for an uncomplicated cold.",

        tests: [
            "Usually no specific test is required",
            "Respiratory virus testing may be considered in selected cases"
        ],

        medicines: [
            "Paracetamol",
            "Cetirizine"
        ],

        treatment: [
            "Rest and adequate fluids",
            "Symptom relief when appropriate",
            "Saline nasal spray may help congestion"
        ],

        prevention: [
            "Wash hands regularly",
            "Avoid close contact with sick people",
            "Cover coughs and sneezes"
        ],

        whenToSeeDoctor: "Seek medical advice for breathing difficulty, persistent high fever, dehydration or symptoms that worsen or do not improve."
    },

    {
        id: 2,
        name: "Asthma",
        category: "Respiratory",
        description: "A long-term condition in which the airways become inflamed and narrowed, causing breathing difficulties.",

        symptoms: [
            "Wheezing",
            "Coughing",
            "Shortness of breath",
            "Chest tightness",
            "Night-time coughing"
        ],

        causes: [
            "Airway inflammation",
            "Genetic and environmental factors",
            "Exposure to asthma triggers"
        ],

        riskFactors: [
            "Family history of asthma",
            "Allergies",
            "Air pollution",
            "Tobacco smoke exposure"
        ],

        diagnosis: "A doctor evaluates symptoms and medical history. Lung function testing can help confirm asthma.",

        tests: [
            "Spirometry",
            "Peak Expiratory Flow Test",
            "Allergy Testing (when indicated)"
        ],

        medicines: [
            "Salbutamol"
        ],

        treatment: [
            "Follow an individualized asthma action plan",
            "Use prescribed inhalers correctly",
            "Identify and avoid personal triggers",
            "Regular medical follow-up"
        ],

        prevention: [
            "Avoid smoke and known triggers",
            "Reduce exposure to air pollution",
            "Follow the prescribed asthma management plan"
        ],

        whenToSeeDoctor: "Severe breathing difficulty or symptoms not responding to the prescribed reliever require emergency medical attention."
    },

    {
        id: 3,
        name: "Migraine",
        category: "Neurological",
        description: "A neurological condition that causes recurring headache attacks, sometimes with nausea and sensitivity to light.",

        symptoms: [
            "Moderate to severe headache",
            "Throbbing head pain",
            "Nausea",
            "Vomiting",
            "Sensitivity to light",
            "Sensitivity to sound"
        ],

        causes: [
            "Complex changes in brain and nerve signalling",
            "Genetic factors",
            "Changes in nervous system activity"
        ],

        riskFactors: [
            "Family history",
            "Sleep disruption",
            "Stress",
            "Hormonal changes"
        ],

        diagnosis: "Usually diagnosed through symptom history and neurological assessment. Other tests may be needed if warning signs are present.",

        tests: [
            "Neurological Examination",
            "Brain MRI (when clinically indicated)",
            "CT Scan (when clinically indicated)"
        ],

        medicines: [
            "Paracetamol",
            "Ibuprofen"
        ],

        treatment: [
            "Rest in a quiet and dark room",
            "Identify personal migraine triggers",
            "Discuss suitable acute or preventive treatment with a doctor"
        ],

        prevention: [
            "Maintain regular sleep",
            "Stay hydrated",
            "Keep a headache diary",
            "Manage stress"
        ],

        whenToSeeDoctor: "A sudden extremely severe headache, weakness, confusion or new neurological symptoms require urgent medical assessment."
    },

    {
        id: 4,
        name: "Type 2 Diabetes",
        category: "Endocrine",
        description: "A condition in which the body does not use insulin effectively, leading to elevated blood glucose levels.",

        symptoms: [
            "Increased thirst",
            "Frequent urination",
            "Increased hunger",
            "Fatigue",
            "Blurred vision",
            "Slow-healing wounds"
        ],

        causes: [
            "Insulin resistance",
            "Reduced ability of the pancreas to produce sufficient insulin",
            "Genetic and environmental factors"
        ],

        riskFactors: [
            "Family history",
            "Excess body weight",
            "Physical inactivity",
            "History of gestational diabetes"
        ],

        diagnosis: "Diagnosed using blood glucose tests and clinical assessment.",

        tests: [
            "HbA1c Test",
            "Fasting Blood Glucose",
            "Random Blood Glucose",
            "Oral Glucose Tolerance Test"
        ],

        medicines: [
            "Metformin"
        ],

        treatment: [
            "Individualized nutrition plan",
            "Regular physical activity",
            "Blood glucose monitoring when advised",
            "Medicines prescribed by a healthcare professional"
        ],

        prevention: [
            "Maintain a balanced diet",
            "Regular physical activity",
            "Maintain a healthy weight",
            "Attend recommended health screenings"
        ],

        whenToSeeDoctor: "Seek medical assessment for symptoms of high blood sugar. Vomiting, confusion or deep rapid breathing with high glucose requires urgent care."
    },

    {
        id: 5,
        name: "Acid Reflux (GERD)",
        category: "Digestive",
        description: "A digestive condition in which stomach contents repeatedly flow back into the oesophagus.",

        symptoms: [
            "Heartburn",
            "Acid taste in the mouth",
            "Regurgitation",
            "Chest discomfort",
            "Difficulty swallowing"
        ],

        causes: [
            "Weakness or inappropriate relaxation of the lower oesophageal sphincter",
            "Factors that increase pressure inside the abdomen"
        ],

        riskFactors: [
            "Excess body weight",
            "Smoking",
            "Certain foods or drinks",
            "Large meals before bedtime"
        ],

        diagnosis: "Often assessed through symptoms and medical history. Further investigations may be needed for persistent symptoms.",

        tests: [
            "Upper GI Endoscopy",
            "Oesophageal pH Monitoring",
            "Oesophageal Manometry (when indicated)"
        ],

        medicines: [
            "Omeprazole"
        ],

        treatment: [
            "Avoid lying down soon after meals",
            "Eat smaller meals if helpful",
            "Identify personal food triggers",
            "Medical treatment when indicated"
        ],

        prevention: [
            "Maintain a healthy weight",
            "Avoid smoking",
            "Avoid meals immediately before sleeping"
        ],

        whenToSeeDoctor: "Chest pain needs proper medical assessment. Difficulty swallowing, vomiting blood or unexplained weight loss require prompt evaluation."
    },

    {
        id: 6,
        name: "Anemia",
        category: "Blood",
        description: "A condition in which the blood has insufficient healthy red blood cells or haemoglobin to carry adequate oxygen.",

        symptoms: [
            "Fatigue",
            "Weakness",
            "Pale skin",
            "Dizziness",
            "Shortness of breath",
            "Headache"
        ],

        causes: [
            "Iron deficiency",
            "Vitamin B12 or folate deficiency",
            "Blood loss",
            "Chronic diseases",
            "Inherited blood disorders"
        ],

        riskFactors: [
            "Poor dietary iron intake",
            "Heavy menstrual bleeding",
            "Pregnancy",
            "Certain chronic conditions"
        ],

        diagnosis: "A doctor evaluates symptoms and blood test results to identify the type and cause of anemia.",

        tests: [
            "Complete Blood Count (CBC)",
            "Ferritin Test",
            "Iron Studies",
            "Vitamin B12 Test",
            "Folate Test"
        ],

        medicines: [
            "Iron supplements (when prescribed)",
            "Vitamin B12 supplements (when indicated)"
        ],

        treatment: [
            "Treatment depends on the underlying cause",
            "Correct diagnosed nutritional deficiencies",
            "Investigate and treat blood loss when present"
        ],

        prevention: [
            "Eat a balanced diet",
            "Include iron-rich foods",
            "Maintain adequate vitamin B12 and folate intake"
        ],

        whenToSeeDoctor: "Persistent fatigue, fainting, chest pain or significant breathlessness should be medically assessed."
    },

    {
        id: 7,
        name: "High Blood Pressure",
        category: "Cardiovascular",
        description: "A condition in which blood pressure remains consistently higher than recommended levels.",

        symptoms: [
            "Often no noticeable symptoms",
            "Sometimes headache",
            "Sometimes dizziness"
        ],

        causes: [
            "Genetic factors",
            "Age-related changes",
            "Kidney or hormonal conditions",
            "Lifestyle factors"
        ],

        riskFactors: [
            "High salt intake",
            "Physical inactivity",
            "Smoking",
            "Excess body weight",
            "Family history"
        ],

        diagnosis: "Diagnosed using repeated and properly measured blood pressure readings.",

        tests: [
            "Blood Pressure Measurement",
            "Kidney Function Test",
            "Lipid Profile",
            "Blood Glucose Test",
            "Urine Examination"
        ],

        medicines: [
            "Blood pressure medicines selected by a doctor"
        ],

        treatment: [
            "Reduce excess dietary salt",
            "Regular physical activity",
            "Take prescribed medicines",
            "Monitor blood pressure"
        ],

        prevention: [
            "Maintain a healthy weight",
            "Limit salt intake",
            "Avoid tobacco",
            "Maintain regular exercise"
        ],

        whenToSeeDoctor: "A very high blood pressure reading with chest pain, severe headache, weakness, vision changes or breathing difficulty requires emergency assessment."
    },

    {
        id: 8,
        name: "Diarrhea",
        category: "Digestive",
        description: "A condition involving frequent loose or watery stools.",

        symptoms: [
            "Loose or watery stools",
            "Abdominal cramps",
            "Nausea",
            "Vomiting",
            "Urgent bowel movements"
        ],

        causes: [
            "Viral infections",
            "Bacterial or parasitic infections",
            "Food intolerance",
            "Certain medicines"
        ],

        riskFactors: [
            "Contaminated food or water",
            "Poor hand hygiene",
            "Exposure to infected individuals"
        ],

        diagnosis: "Usually assessed through symptoms, hydration status and medical history. Additional tests may be needed in selected cases.",

        tests: [
            "Stool Examination",
            "Stool Culture (when indicated)",
            "Electrolyte Blood Test (when indicated)"
        ],

        medicines: [
            "Oral Rehydration Salts (ORS)"
        ],

        treatment: [
            "Replace lost fluids and electrolytes",
            "Continue suitable food as tolerated",
            "Medical evaluation for persistent or severe diarrhea"
        ],

        prevention: [
            "Wash hands regularly",
            "Drink safe water",
            "Prepare food hygienically"
        ],

        whenToSeeDoctor: "Blood in stool, severe abdominal pain, signs of dehydration or persistent diarrhea require medical assessment."
    },

    {
        id: 9,
        name: "Influenza (Flu)",
        category: "Respiratory",
        description: "A contagious respiratory infection caused by influenza viruses.",

        symptoms: [
            "Fever",
            "Cough",
            "Sore throat",
            "Muscle aches",
            "Headache",
            "Fatigue",
            "Runny nose"
        ],

        causes: [
            "Influenza viruses",
            "Respiratory droplets and particles from infected people"
        ],

        riskFactors: [
            "Close contact with infected people",
            "Older age",
            "Pregnancy",
            "Certain chronic health conditions"
        ],

        diagnosis: "Often assessed through symptoms. Influenza testing may be used when the result affects treatment decisions.",

        tests: [
            "Rapid Influenza Diagnostic Test",
            "Influenza Molecular Test"
        ],

        medicines: [
            "Paracetamol"
        ],

        treatment: [
            "Rest and adequate fluids",
            "Symptom management",
            "Antiviral treatment may be considered by a doctor for eligible patients"
        ],

        prevention: [
            "Annual influenza vaccination when recommended",
            "Hand hygiene",
            "Avoid close contact when sick"
        ],

        whenToSeeDoctor: "Breathing difficulty, chest pain, confusion or severe dehydration require urgent medical care."
    },

    {
        id: 10,
        name: "Hypothyroidism",
        category: "Endocrine",
        description: "A condition in which the thyroid gland does not produce enough thyroid hormones.",

        symptoms: [
            "Fatigue",
            "Weight gain",
            "Feeling cold",
            "Constipation",
            "Dry skin",
            "Slow heart rate"
        ],

        causes: [
            "Autoimmune thyroid disease",
            "Thyroid surgery or treatment",
            "Certain medicines",
            "Iodine imbalance"
        ],

        riskFactors: [
            "Family history",
            "Previous thyroid disease",
            "Certain autoimmune conditions"
        ],

        diagnosis: "Diagnosed using thyroid hormone blood tests and medical assessment.",

        tests: [
            "Thyroid Function Test (TSH)",
            "Free T4 Test",
            "Thyroid Antibody Test (when indicated)"
        ],

        medicines: [
            "Levothyroxine (when prescribed)"
        ],

        treatment: [
            "Thyroid hormone replacement when indicated",
            "Regular monitoring of thyroid levels"
        ],

        prevention: [
            "Maintain balanced nutrition",
            "Avoid unnecessary iodine supplements",
            "Attend recommended thyroid monitoring"
        ],

        whenToSeeDoctor: "Persistent fatigue, unexplained weight changes or other ongoing symptoms should be evaluated by a doctor."
    }
];
module.exports = conditions;