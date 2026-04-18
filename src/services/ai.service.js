const fs = require("fs");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMENI_KEY,
});

async function generateCaptionFromImage(imagePath) {
  try {
    const imageBuffer = fs.readFileSync(imagePath);

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash", // ✅ latest working
      contents: [
        {
          role: "user",
          parts: [
            {
              text: "Generate a short aesthetic Instagram caption with emojis and 5 relevant hashtags. Keep it trendy and modern.",
            },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: imageBuffer.toString("base64"),
              },
            },
          ],
        },
      ],
    });

    return response.text;
  } catch (err) {
    console.log("Gemini Error:", err);
    throw new Error("AI generation failed");
  }
}

module.exports = { generateCaptionFromImage };