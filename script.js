
/* =========================================================
   MEDIASSIST AI
   Complete JavaScript — Backend Integrated Version
   ========================================================= */

"use strict";

/* =========================================================
   1. CONFIGURATION AND HELPERS
   ========================================================= */

const API_BASE_URL = "http://localhost:5000/api";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const escapeHTML = (value = "") => {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
};

function normalize(value = "") {
    return String(value)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "");
}

function toArray(value) {
    if (Array.isArray(value)) return value;
    if (value === null || value === undefined || value === "") return [];
    return [value];
}

function formatValue(value) {
    if (Array.isArray(value)) {
        return value.length
            ? value.map(item => escapeHTML(item)).join(", ")
            : "Information not available.";
    }

    if (value && typeof value === "object") {
        return escapeHTML(value.name || JSON.stringify(value));
    }

    return value
        ? escapeHTML(value)
        : "Information not available.";
}

function makeSlug(value = "") {
    return String(value)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function getStored(key, fallback = []) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function saveStored(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

async function apiRequest(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        },
        ...options
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
}

function extractData(result) {
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.data)) return result.data;
    if (Array.isArray(result?.results)) return result.results;
    if (Array.isArray(result?.conditions)) return result.conditions;
    if (Array.isArray(result?.medicines)) return result.medicines;
    if (Array.isArray(result?.tests)) return result.tests;

    return [];
}

function listHTML(value) {
    const items = toArray(value);

    if (!items.length) {
        return "<li>Information not available.</li>";
    }

    return items.map(item => {
        const text = typeof item === "object"
            ? item.name || JSON.stringify(item)
            : item;

        return `<li>${escapeHTML(text)}</li>`;
    }).join("");
}

function detailSection(title, value) {
    if (!value || (Array.isArray(value) && !value.length)) {
        return "";
    }

    const content = Array.isArray(value)
        ? `<ul>${listHTML(value)}</ul>`
        : `<p>${formatValue(value)}</p>`;

    return `
        <div class="detail-section">
            <h3>${escapeHTML(title)}</h3>
            ${content}
        </div>
    `;
}


/* =========================================================
   2. APPLICATION DATA
   ========================================================= */

let conditions = [];
let medicineLibrary = [];
let medicalTests = [];

let selectedCategory = "All";

let savedConditions = getStored("mediassist_saved_conditions", []);

const pageTitles = {
    dashboard: "Dashboard",
    chat: "AI Health Chat",
    conditions: "Disease Library",
    symptoms: "Symptom Checker",
    medicines: "Medicine Library",
    tests: "Medical Tests",
    saved: "Saved Conditions",
    appointment: "Appointment Prep"
};


/* =========================================================
   3. PAGE NAVIGATION
   ========================================================= */

function openPage(pageName) {
    const target = document.getElementById(pageName);

    if (!target) return;

    $$(".page").forEach(page => {
        page.classList.remove("active");
    });

    target.classList.add("active");

    $$(".nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === pageName
        );
    });

    const title = $("#page-title");

    if (title) {
        title.textContent = pageTitles[pageName] || "MediAssist AI";
    }

    const sidebar = $("#sidebar");

    if (sidebar) {
        sidebar.classList.remove("open");
    }

    if (pageName === "saved") {
        renderSaved();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

$$(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        openPage(link.dataset.page);
    });
});

$$("[data-go]").forEach(element => {
    element.addEventListener("click", () => {
        openPage(element.dataset.go);
    });
});

$("#menu-toggle")?.addEventListener("click", () => {
    $("#sidebar")?.classList.toggle("open");
});


/* =========================================================
   4. DARK MODE AND SETTINGS
   ========================================================= */

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");

    const icon = $("#theme-toggle i");

    if (icon) {
        icon.className = theme === "dark"
            ? "fa-solid fa-sun"
            : "fa-solid fa-moon";
    }

    localStorage.setItem("mediassist_theme", theme);
}

function toggleTheme() {
    const newTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    applyTheme(newTheme);
}

applyTheme(localStorage.getItem("mediassist_theme") || "light");

$("#theme-toggle")?.addEventListener("click", toggleTheme);
$("#modal-theme-toggle")?.addEventListener("click", toggleTheme);

$("#settings-btn")?.addEventListener("click", () => {
    $("#settings-modal")?.classList.remove("hidden");
});

$("#close-settings")?.addEventListener("click", () => {
    $("#settings-modal")?.classList.add("hidden");
});

$("#settings-modal")?.addEventListener("click", event => {
    if (event.target.id === "settings-modal") {
        $("#settings-modal").classList.add("hidden");
    }
});


/* =========================================================
   5. DISEASE LIBRARY
   ========================================================= */

function conditionCard(condition) {
    const id = makeSlug(condition.name);
    const isSaved = savedConditions.includes(id);

    return `
        <div class="condition-card">

            <span class="category-tag">
                ${escapeHTML(condition.category || "General")}
            </span>

            <h3>${escapeHTML(condition.name)}</h3>

            <p>
                ${escapeHTML(condition.description || "Explore condition information.")}
            </p>

            <div class="card-actions">

                <button
                    class="text-btn"
                    data-condition-detail="${escapeHTML(condition.name)}"
                >
                    View Details →
                </button>

                <button
                    class="save-btn"
                    data-save="${escapeHTML(condition.name)}"
                    title="${isSaved ? "Remove saved condition" : "Save condition"}"
                >
                    <i class="${isSaved ? "fa-solid" : "fa-regular"} fa-bookmark"></i>
                </button>

            </div>

        </div>
    `;
}

function renderConditions() {
    const grid = $("#condition-grid");
    if (!grid) return;

    const search = normalize($("#condition-search")?.value || "");

    const filtered = conditions.filter(condition => {
        const matchesSearch =
            normalize(condition.name).includes(search) ||
            normalize(condition.category).includes(search) ||
            normalize(condition.description).includes(search);

        const matchesCategory =
            selectedCategory === "All" ||
            condition.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (!filtered.length) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-magnifying-glass"></i>
                <h3>No diseases found</h3>
                <p>Try another disease name.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(conditionCard).join("");
}

function renderCategoryFilters() {
    const container = $("#category-filters");
    if (!container) return;

    const categories = [
        "All",
        ...new Set(
            conditions
                .map(item => item.category)
                .filter(Boolean)
        )
    ];

    container.innerHTML = categories.map(category => `
        <button
            class="filter ${selectedCategory === category ? "active" : ""}"
            data-category="${escapeHTML(category)}"
        >
            ${escapeHTML(category)}
        </button>
    `).join("");
}

$("#category-filters")?.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    selectedCategory = button.dataset.category;

    renderCategoryFilters();
    renderConditions();
});

$("#condition-search")?.addEventListener("input", renderConditions);

function findCondition(name) {
    const target = normalize(name);

    return conditions.find(item =>
        normalize(item.name) === target ||
        normalize(item.name).includes(target) ||
        target.includes(normalize(item.name))
    );
}

function renderRelatedMedicines(items) {
    if (!items?.length) {
        return "<p>No linked medicine records are currently available in the database.</p>";
    }

    return items.map(medicine => `
        <div class="medicine-info-block">
            <h4>
                <i class="fa-solid fa-pills"></i>
                ${escapeHTML(medicine.name || "Medicine")}
            </h4>

            <p>${formatValue(medicine.uses)}</p>

            <button
                class="text-btn"
                data-medicine-detail="${escapeHTML(medicine.name || "")}"
            >
                View Medicine Details →
            </button>
        </div>
    `).join("");
}

function renderRelatedTests(items) {
    if (!items?.length) {
        return "<p>No linked medical test records are currently available in the database.</p>";
    }

    return items.map(test => `
        <div class="medicine-info-block">
            <h4>
                <i class="fa-solid fa-flask-vial"></i>
                ${escapeHTML(test.name || "Medical Test")}
            </h4>

            <p>${formatValue(test.purpose)}</p>

            <button
                class="text-btn"
                data-test-detail="${escapeHTML(test.name || "")}"
            >
                View Test Details →
            </button>
        </div>
    `).join("");
}

function showCondition(name) {
    const condition = findCondition(name);
    const detail = $("#condition-detail");

    if (!condition || !detail) {
        showToast("Condition information not found.");
        return;
    }

    const causes = condition.causes;
    const medicines = condition.relatedMedicines || [];
    const tests = condition.relatedTests || [];

    detail.innerHTML = `
        <div class="detail-card">

            <div class="detail-top">
                <span class="category-tag">
                    ${escapeHTML(condition.category || "General")}
                </span>

                <button class="detail-close" id="close-condition-detail">
                    <i class="fa-solid fa-xmark"></i> Close
                </button>
            </div>

            <h2>${escapeHTML(condition.name)}</h2>

            <p>${formatValue(condition.description)}</p>

            ${detailSection("Symptoms", condition.symptoms)}
            ${detailSection("Causes", causes)}
            ${detailSection("Risk Factors", condition.riskFactors)}
            ${detailSection("Diagnosis", condition.diagnosis)}
            ${detailSection("Recommended Tests", condition.tests)}
            ${detailSection("Treatment", condition.treatment)}
            ${detailSection("Prevention", condition.prevention)}
            ${detailSection("When to See a Doctor", condition.whenToSeeDoctor)}

            <div class="detail-section">
                <h3>Related Medicines</h3>
                ${renderRelatedMedicines(medicines)}
            </div>

            <div class="detail-section">
                <h3>Related Medical Tests</h3>
                ${renderRelatedTests(tests)}
            </div>

            ${
                condition.unavailableMedicines?.length
                ? detailSection("Medicines not yet in database", condition.unavailableMedicines)
                : ""
            }

            ${
                condition.unavailableTests?.length
                ? detailSection("Tests not yet in database", condition.unavailableTests)
                : ""
            }

            <div class="form-disclaimer">
                <i class="fa-solid fa-circle-info"></i>
                <p>
                    This information is for educational purposes only.
                    It is not a diagnosis or a personal treatment plan.
                    Consult a qualified healthcare professional.
                </p>
            </div>

        </div>
    `;

    detail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

$("#condition-grid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-condition-detail]");
    if (!button) return;

    showCondition(button.dataset.conditionDetail);
});

$("#condition-detail")?.addEventListener("click", event => {
    if (event.target.closest("#close-condition-detail")) {
        $("#condition-detail").innerHTML = "";
    }
});


/* =========================================================
   6. SAVED CONDITIONS
   ========================================================= */

function toggleSavedCondition(name) {
    const id = makeSlug(name);

    if (savedConditions.includes(id)) {
        savedConditions = savedConditions.filter(item => item !== id);
        showToast("Condition removed from saved list.");
    } else {
        savedConditions.push(id);
        showToast("Condition saved successfully.");
    }

    saveStored("mediassist_saved_conditions", savedConditions);

    renderConditions();
    renderSaved();
}

function renderSaved() {
    const grid = $("#saved-grid");
    if (!grid) return;

    const saved = conditions.filter(condition =>
        savedConditions.includes(makeSlug(condition.name))
    );

    if (!saved.length) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-bookmark"></i>
                <h3>No saved conditions yet</h3>
                <p>Save diseases from the Disease Library to see them here.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = saved.map(conditionCard).join("");
}

$("#condition-grid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-save]");
    if (!button) return;

    toggleSavedCondition(button.dataset.save);
});

$("#saved-grid")?.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    const detailButton = event.target.closest("[data-condition-detail]");

    if (saveButton) {
        toggleSavedCondition(saveButton.dataset.save);
    }

    if (detailButton) {
        showCondition(detailButton.dataset.conditionDetail);
    }
});


/* =========================================================
   7. MEDICINE LIBRARY
   ========================================================= */

function medicineCard(medicine) {
    return `
        <div class="medicine-card">

            <div class="medicine-card-top">
                <span class="medicine-category">
                    ${escapeHTML(medicine.category || "Medicine")}
                </span>

                <div class="medicine-icon">
                    <i class="fa-solid fa-pills"></i>
                </div>
            </div>

            <h3>${escapeHTML(medicine.name)}</h3>

            <div class="medicine-info-block">
                <h4><i class="fa-solid fa-circle-info"></i> Uses</h4>
                <p>${formatValue(medicine.uses)}</p>
            </div>

            <button
                class="text-btn"
                data-medicine-detail="${escapeHTML(medicine.name)}"
            >
                View Full Details →
            </button>

        </div>
    `;
}

function renderMedicines() {
    const grid = $("#medicine-grid");
    if (!grid) return;

    const search = normalize($("#medicine-search")?.value || "");

    const filtered = medicineLibrary.filter(medicine => {
        const searchable = [
            medicine.name,
            medicine.category,
            ...toArray(medicine.aliases),
            ...toArray(medicine.uses),
            ...toArray(medicine.conditions)
        ].join(" ");

        return normalize(searchable).includes(search);
    });

    if (!filtered.length) {
        grid.innerHTML = `
            <div class="medicine-empty">
                <i class="fa-solid fa-pills"></i>
                <h3>No medicine found</h3>
                <p>Try another medicine name or spelling.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(medicineCard).join("");
}

function showMedicine(name) {
    const medicine = medicineLibrary.find(item =>
        normalize(item.name) === normalize(name) ||
        toArray(item.aliases).some(alias =>
            normalize(alias) === normalize(name)
        )
    );

    if (!medicine) {
        showToast("Medicine information not found.");
        return;
    }

    const grid = $("#medicine-grid");

    grid.innerHTML = `
        <div class="detail-card">

            <div class="detail-top">
                <span class="category-tag">
                    ${escapeHTML(medicine.category || "Medicine")}
                </span>

                <button class="detail-close" id="close-medicine-detail">
                    <i class="fa-solid fa-arrow-left"></i> Back to Medicines
                </button>
            </div>

            <h2>${escapeHTML(medicine.name)}</h2>

            ${detailSection("Other Names / Aliases", medicine.aliases)}
            ${detailSection("Uses", medicine.uses)}
            ${detailSection("Conditions", medicine.conditions)}
            ${detailSection("How It Works", medicine.howItWorks)}
            ${detailSection("When It Is Used", medicine.whenUsed)}
            ${detailSection("General Information on How to Take It", medicine.howToTake)}
            ${detailSection("Possible Side Effects", medicine.sideEffects)}
            ${detailSection("Precautions", medicine.precautions)}
            ${detailSection("Warnings", medicine.warnings)}

            <div class="form-disclaimer">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <p>
                    Medicine information is educational only.
                    Do not start, stop or change a medicine or its dose
                    without advice from a qualified healthcare professional.
                </p>
            </div>

        </div>
    `;

    grid.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

$("#medicine-search")?.addEventListener("input", renderMedicines);

$("#medicine-grid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-medicine-detail]");

    if (button) {
        showMedicine(button.dataset.medicineDetail);
    }

    if (event.target.closest("#close-medicine-detail")) {
        renderMedicines();
    }
});


/* =========================================================
   8. MEDICAL TESTS LIBRARY
   ========================================================= */

function testCard(test) {
    return `
        <div class="test-card">

            <span class="test-category">
                ${escapeHTML(test.category || "Medical Test")}
            </span>

            <h3>${escapeHTML(test.name)}</h3>

            <p>${formatValue(test.purpose)}</p>

            <button
                class="text-btn"
                data-test-detail="${escapeHTML(test.name)}"
            >
                View Test Details →
            </button>

        </div>
    `;
}

function renderTests() {
    const grid = $("#test-grid");
    if (!grid) return;

    const search = normalize($("#test-search")?.value || "");

    const filtered = medicalTests.filter(test => {
        const searchable = [
            test.name,
            test.category,
            ...toArray(test.relatedConditions),
            test.purpose
        ].join(" ");

        return normalize(searchable).includes(search);
    });

    if (!filtered.length) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-flask-vial"></i>
                <h3>No medical test found</h3>
                <p>Try another test name or related condition.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(testCard).join("");
}

function showTest(name) {
    const test = medicalTests.find(item =>
        normalize(item.name) === normalize(name)
    );

    if (!test) {
        showToast("Medical test information not found.");
        return;
    }

    const detail = $("#test-detail");

    detail.innerHTML = `
        <div class="test-detail-card">

            <div class="detail-top">
                <span class="test-category">
                    ${escapeHTML(test.category || "Medical Test")}
                </span>

                <button class="detail-close" id="close-test-detail">
                    <i class="fa-solid fa-xmark"></i> Close
                </button>
            </div>

            <h2>${escapeHTML(test.name)}</h2>

            ${detailSection("Related Conditions", test.relatedConditions)}
            ${detailSection("Purpose of the Test", test.purpose)}
            ${detailSection("Why It Is Recommended", test.whyRecommended)}
            ${detailSection("Preparation Before the Test", test.preparation)}
            ${detailSection("General Result Information", test.resultInfo)}

            <div class="test-notice">
                <p>
                    Test results must be interpreted by a qualified healthcare
                    professional using your symptoms, history and other findings.
                    This information is educational, not a diagnosis.
                </p>
            </div>

        </div>
    `;

    detail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

$("#test-search")?.addEventListener("input", renderTests);

$("#test-grid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-test-detail]");
    if (!button) return;

    showTest(button.dataset.testDetail);
});

$("#test-detail")?.addEventListener("click", event => {
    if (event.target.closest("#close-test-detail")) {
        $("#test-detail").innerHTML = "";
    }
});


/* =========================================================
   9. SYMPTOM CHECKER
   ========================================================= */

const symptomAliases = {
    "high temperature": "fever",
    "raised temperature": "fever",
    "runny nose": "runny nose",
    "blocked nose": "nasal congestion",
    "stuffy nose": "nasal congestion",
    "shortness of breath": "breathing difficulty",
    "difficulty breathing": "breathing difficulty",
    "stomach pain": "abdominal pain",
    "belly pain": "abdominal pain",
    "tired": "fatigue",
    "weakness": "fatigue",
    "throwing up": "vomiting",
    "feeling sick": "nausea"
};

function normalizeSymptom(symptom) {
    const value = String(symptom).toLowerCase().trim();

    return symptomAliases[value] || value;
}

function getEnteredSymptoms() {
    const input = $("#symptom-input")?.value || "";

    return input
        .split(/[,;\n]+/)
        .map(item => normalizeSymptom(item))
        .filter(Boolean);
}

function findRelatedConditions(symptoms) {
    return conditions.map(condition => {
        const conditionSymptoms = toArray(condition.symptoms)
            .map(item => normalizeSymptom(item));

        const matched = symptoms.filter(symptom =>
            conditionSymptoms.some(item =>
                item.includes(symptom) || symptom.includes(item)
            )
        );

        return {
            condition,
            matched: [...new Set(matched)]
        };
    })
    .filter(item => item.matched.length > 0)
    .sort((a, b) => b.matched.length - a.matched.length);
}

function renderSymptomResults(matches, symptoms) {
    const result = $("#symptom-result");
    if (!result) return;

    if (!matches.length) {
        result.innerHTML = `
            <div class="result-box">
                <h3>No clear matches found</h3>
                <p>
                    The entered symptoms did not match the available
                    condition records. Try different symptom wording
                    or consult a healthcare professional.
                </p>
            </div>
        `;
        return;
    }

    result.innerHTML = `
        <div class="result-box">

            <h3>Potentially Related Conditions</h3>

            <p>
                Your entered symptoms:
                ${symptoms.map(escapeHTML).join(", ")}
            </p>

            ${matches.map(item => `
                <div class="medicine-info-block">

                    <h4>${escapeHTML(item.condition.name)}</h4>

                    <p>
                        Matching symptoms:
                        ${item.matched.map(escapeHTML).join(", ")}
                    </p>

                    <button
                        class="text-btn"
                        data-condition-detail="${escapeHTML(item.condition.name)}"
                    >
                        Explore Condition →
                    </button>

                </div>
            `).join("")}

            <div class="form-disclaimer">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <p>
                    These are possible associations, not a diagnosis.
                    Symptoms can have many causes. Seek medical advice
                    for proper evaluation.
                </p>
            </div>

        </div>
    `;
}

$("#check-symptoms")?.addEventListener("click", async () => {
    const symptoms = getEnteredSymptoms();

    if (!symptoms.length) {
        showToast("Please enter at least one symptom.");
        return;
    }

    const button = $("#check-symptoms");
    const originalHTML = button.innerHTML;

    button.disabled = true;
    button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking...';

    try {
        const duration = $("#symptom-duration")?.value || "Not specified";

        let matches = [];

        try {
            const response = await apiRequest("/symptoms", {
                method: "POST",
                body: JSON.stringify({
                    symptoms,
                    duration
                })
            });

            const apiMatches = extractData(response);

            if (apiMatches.length) {
                matches = apiMatches.map(item => ({
                    condition: findCondition(item.name) || item,
                    matched: toArray(item.matchedSymptoms || item.matched || symptoms)
                }));
            }
        } catch (error) {
            console.warn("Symptom API unavailable. Using local matching.", error);
        }

        if (!matches.length) {
            matches = findRelatedConditions(symptoms);
        }

        renderSymptomResults(matches, symptoms);

    } catch (error) {
        console.error(error);
        showToast("Unable to check symptoms.");
    } finally {
        button.disabled = false;
        button.innerHTML = originalHTML;
    }
});


/* =========================================================
   10. AI HEALTH CHAT — LIVE GROQ AI INTEGRATION
   ========================================================= */

// Safely format AI Markdown responses for the chat.
function formatChatText(message) {
    let safeText = escapeHTML(message);

    // Headings
    safeText = safeText.replace(
        /^#{1,6}\s+(.+)$/gm,
        "<strong>$1</strong>"
    );

    // Bold text
    safeText = safeText.replace(
        /\*\*(.*?)\*\*/g,
        "<strong>$1</strong>"
    );

    // Italic text
    safeText = safeText.replace(
        /\*(.*?)\*/g,
        "<em>$1</em>"
    );

    // Bullet points
    safeText = safeText.replace(
        /^[\s]*[-*]\s+(.+)$/gm,
        "• $1"
    );

    // Horizontal separators
    safeText = safeText.replace(
        /^---+$/gm,
        "──────────────"
    );

    return safeText.replace(/\n/g, "<br>");
}


// Display messages in the chat window.
function addChatMessage(message, sender = "assistant") {
    const container = $("#chat-messages");
    if (!container) return null;

    const isUser = sender === "user";

    const messageElement = document.createElement("div");

    messageElement.className = isUser
        ? "message user-message"
        : "message assistant-message";

    messageElement.innerHTML = `
        <div class="message-avatar">
            <i class="fa-solid ${isUser ? "fa-user" : "fa-robot"}"></i>
        </div>

        <div class="message-content">
            <p style="white-space: pre-wrap;">${isUser
                ? escapeHTML(message)
                : formatChatText(message)
            }</p>
        </div>
    `;

    container.appendChild(messageElement);
    container.scrollTop = container.scrollHeight;

    return messageElement;
}


// Send the user's question to the live AI backend.
async function sendMessageToAI(question) {
    const response = await fetch(`${API_BASE_URL}/ai/chat`, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: question
        })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(
            data.message || "AI service is currently unavailable."
        );
    }

    if (!data.reply) {
        throw new Error("AI returned an empty response.");
    }

    return data.reply;
}


// Handle chat form submission.
$("#chat-form")?.addEventListener("submit", async event => {
    event.preventDefault();

    const input = $("#user-input");
    const form = $("#chat-form");

    const question = input?.value.trim();

    if (!question) {
        showToast("Please enter your question.");
        return;
    }

    if (question.length > 4000) {
        showToast("Your question is too long. Please shorten it.");
        return;
    }

    // Prevent multiple submissions.
    if (form.dataset.loading === "true") return;

    form.dataset.loading = "true";

    const submitButton = form.querySelector(
        'button[type="submit"]'
    );

    const originalButtonHTML = submitButton?.innerHTML;

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i>';
    }

    // Display user message.
    addChatMessage(question, "user");

    input.value = "";

    // Display temporary loading message.
    const loadingMessage = addChatMessage(
        "MediAssist AI is thinking...",
        "assistant"
    );

    if (loadingMessage) {
        loadingMessage.classList.add("ai-loading");
    }

    try {
        // Get actual AI response from Groq.
        const aiReply = await sendMessageToAI(question);

        // Replace loading message with actual AI response.
        if (loadingMessage) {
            loadingMessage.classList.remove("ai-loading");

            const content = loadingMessage.querySelector(
                ".message-content"
            );

            if (content) {
                content.innerHTML = `
                    <p style="white-space: pre-wrap;">
                        ${formatChatText(aiReply)}
                    </p>
                `;
            }
        }

    } catch (error) {
        console.error("AI Chat Error:", error);

        const errorMessage =
            "Sorry, I could not connect to the AI service. " +
            "Please check your backend server and try again.";

        if (loadingMessage) {
            loadingMessage.classList.remove("ai-loading");

            const content = loadingMessage.querySelector(
                ".message-content"
            );

            if (content) {
                content.innerHTML = `
                    <p>${escapeHTML(errorMessage)}</p>
                `;
            }
        }

        showToast("AI service connection failed.");

    } finally {
        form.dataset.loading = "false";

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonHTML;
        }

        input?.focus();
    }
});


// Handle suggested questions.
$$(".suggestion-btn").forEach(button => {
    button.addEventListener("click", () => {
        const input = $("#user-input");

        if (!input) return;

        input.value = button.textContent.trim();

        $("#chat-form")?.requestSubmit();
    });
});

/* =========================================================
   11. APPOINTMENT PREPARATION
   ========================================================= */

$("#prepare-btn")?.addEventListener("click", () => {
    const topic = $("#appointment-topic")?.value.trim();

    if (!topic) {
        showToast("Please describe your health concern first.");
        return;
    }

    const result = $("#appointment-result");

    result.innerHTML = `
        <div class="result-box">

            <h3>Appointment Preparation Notes</h3>

            <p><strong>Your health concern:</strong></p>
            <p>${escapeHTML(topic)}</p>

            <h3>Questions to Discuss with Your Doctor</h3>

            <ul>
                <li>What could be causing these symptoms?</li>
                <li>Do I need any medical tests?</li>
                <li>What treatment options are appropriate?</li>
                <li>Are there any precautions I should follow?</li>
                <li>When should I schedule a follow-up?</li>
            </ul>

            <h3>Information to Bring</h3>

            <ul>
                <li>List of current medicines.</li>
                <li>Previous medical reports, if available.</li>
                <li>Allergies and relevant medical history.</li>
                <li>When the symptoms started and how they changed.</li>
            </ul>

        </div>
    `;

    showToast("Appointment notes prepared.");
});


/* =========================================================
   12. BACKEND DATA LOADING
   ========================================================= */

async function loadConditionsFromAPI() {
    try {
        const response = await apiRequest("/conditions");

        conditions = extractData(response);

        renderCategoryFilters();
        renderConditions();
        renderSaved();

        console.log("Conditions loaded:", conditions.length);

    } catch (error) {
        console.error("Conditions API error:", error);

        const grid = $("#condition-grid");

        if (grid) {
            grid.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <h3>Unable to load diseases</h3>
                    <p>Check whether your backend server is running.</p>
                </div>
            `;
        }
    }
}

async function loadMedicinesFromAPI() {
    try {
        const response = await apiRequest("/medicines");

        medicineLibrary = extractData(response);

        renderMedicines();

        console.log("Medicines loaded:", medicineLibrary.length);

    } catch (error) {
        console.error("Medicines API error:", error);

        const grid = $("#medicine-grid");

        if (grid) {
            grid.innerHTML = `
                <div class="medicine-empty">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <h3>Unable to load medicines</h3>
                    <p>Check whether your backend server is running.</p>
                </div>
            `;
        }
    }
}

async function loadTestsFromAPI() {
    try {
        const response = await apiRequest("/tests");

        medicalTests = extractData(response);

        renderTests();

        console.log("Medical tests loaded:", medicalTests.length);

    } catch (error) {
        console.error("Medical Tests API error:", error);

        const grid = $("#test-grid");

        if (grid) {
            grid.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <h3>Unable to load medical tests</h3>
                    <p>Check whether your backend server is running.</p>
                </div>
            `;
        }
    }
}


/* =========================================================
   13. CROSS-LIBRARY NAVIGATION
   ========================================================= */

$("#condition-detail")?.addEventListener("click", event => {
    const medicineButton = event.target.closest("[data-medicine-detail]");
    const testButton = event.target.closest("[data-test-detail]");

    if (medicineButton) {
        const name = medicineButton.dataset.medicineDetail;

        openPage("medicines");
        showMedicine(name);
    }

    if (testButton) {
        const name = testButton.dataset.testDetail;

        openPage("tests");
        showTest(name);
    }
});

$("#symptom-result")?.addEventListener("click", event => {
    const button = event.target.closest("[data-condition-detail]");

    if (button) {
        openPage("conditions");
        showCondition(button.dataset.conditionDetail);
    }
});


/* =========================================================
   14. INITIALIZATION
   ========================================================= */

async function initializeApp() {
    openPage("dashboard");

    renderConditions();
    renderSaved();
    renderMedicines();
    renderTests();

    console.log("MediAssist AI is starting...");

    await Promise.all([
        loadConditionsFromAPI(),
        loadMedicinesFromAPI(),
        loadTestsFromAPI()
    ]);

    console.log("MediAssist AI initialized successfully.");
}

initializeApp();
