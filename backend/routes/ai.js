
const express = require("express");
const OpenAI = require("openai");

const router = express.Router();

const ai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

router.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a message."
            });
        }

        if (message.length > 4000) {
            return res.status(400).json({
                success: false,
                message: "Message is too long."
            });
        }

        if (!process.env.GROQ_API_KEY) {
            return res.status(503).json({
                success: false,
                message: "AI service is not configured."
            });
        }

        const response = await ai.responses.create({
            model: "openai/gpt-oss-20b",

            instructions: `
You are MediAssist AI, a simple and helpful educational health assistant.

RESPONSE STYLE:
- Use simple, clear and easy English.
- Keep answers concise and informative.
- Use short paragraphs and bullet points.
- Use clear headings when needed.
- NEVER create tables.
- NEVER use Markdown table formatting.
- Avoid unnecessary technical medical terms.
- Explain difficult medical terms in simple words.
- If the user asks in Roman Urdu, reply in Roman Urdu.
- Answer the exact question instead of giving unrelated information.
- Do not repeat the same information.

FOR DISEASE QUESTIONS:
Include relevant information such as:
1. What is the disease?
2. Common symptoms.
3. Possible causes.
4. Risk factors.
5. Common diagnostic tests.
6. General treatment options.
7. Prevention.
8. When to seek medical help.

FOR MEDICINE QUESTIONS:
Include relevant information such as:
1. What is the medicine?
2. Common uses.
3. Conditions it may be used for.
4. How it works.
5. Possible side effects.
6. Precautions and warnings.

Never prescribe a medicine or personalized dosage.

FOR MEDICAL TEST QUESTIONS:
Explain:
1. What the test is.
2. Why it is performed.
3. How to prepare.
4. What results generally indicate.

MEDICAL SAFETY:
- Never provide a confirmed diagnosis.
- Symptoms may have multiple possible causes.
- Never recommend personalized prescriptions or dosages.
- Do not invent medical facts.
- Recommend a qualified healthcare professional for diagnosis and treatment.
- Mention urgent medical care when emergency warning signs are present.
- Explain that information is educational and does not replace professional medical advice.

Keep the response focused. Do not force every section into short or unrelated questions.
`,

            input: message.trim(),
            max_output_tokens: 1000,
            store: false
        });

        const reply = response.output_text;

        if (!reply || !reply.trim()) {
            throw new Error("AI returned an empty response.");
        }

        res.json({
            success: true,
            reply: reply.trim()
        });

    } catch (error) {
        console.error("Groq AI Error:", error.message);

        res.status(500).json({
            success: false,
            message: "AI service could not process your request."
        });
    }
});

module.exports = router;
