import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testModels() {
  console.log("Testing Gemini API...\n");

  // Test 1: Check if API key is set
  if (!process.env.GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY not found in .env file");
    return;
  }
  console.log("✅ API Key found");

  // Test 2: Try different models
  const modelsToTest = [
    "gemini-pro",
    "gemini-1.5-pro",
    "gemini-1.5-flash",
    "gemini-2.5-flash",
    "gemini-1.5-flash-latest",
  ];

  for (const modelName of modelsToTest) {
    try {
      console.log(`\nTesting model: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });
      
      const result = await model.generateContent("Say hello in one word");
      const response = await result.response;
      const text = response.text();
      
      console.log(`✅ ${modelName} works! Response: ${text}`);
    } catch (error) {
      console.log(`❌ ${modelName} failed: ${error.message}`);
    }
  }

  // Test 3: List available models (if supported)
  try {
    console.log("\n\nAttempting to list all available models...");
    const { models } = await genAI.listModels();
    console.log("Available models:");
    models.forEach(model => {
      console.log(`  - ${model.name}`);
    });
  } catch (error) {
    console.log("Could not list models:", error.message);
  }
}

testModels();