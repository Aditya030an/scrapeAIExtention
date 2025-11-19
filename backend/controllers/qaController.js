import ScrapedData from "../models/ScrapedData.js";
import { getEmbeddingGemini, simpleVector } from "../utils/embeddings.js";
import { searchVectors } from "../utils/vectorStore.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const ask = async (req, res) => {
  try {
    const { question } = req.body;
    console.log("question form " , question);
    let qVec;
    try {
      qVec = await getEmbeddingGemini(question);
    } catch (e) {
      qVec = simpleVector(question);
    }

    console.log("qVec , , ,  , , , ,  ," , qVec);
    

    const all = await ScrapedData.find({ embeddings: { $exists: true, $ne: [] } });

    const hits = searchVectors(qVec, all, 5);

    const context = hits
      .map(h => `URL: ${h.url}\nTitle: ${h.title}\n${h.text.slice(0, 2000)}`)
      .join("\n\n");

      
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

   const prompt = `
You are an AI assistant. Answer the user's question using ONLY the context provided.
Follow these rules:

1. Provide a **clear, concise answer** (3–5 lines).
2. If the context does not contain the answer, reply:  
   "The provided context does not include the required information."
3. After the answer, provide a **References** section listing only the URLs found in the context.
4. Do NOT add any URLs that are not in the context.

--------------------------
Context:
${context}
--------------------------

Question:
${question}

Now provide:

Answer:
References:
`;


    const result = await model.generateContent(prompt);

    const answer = result.response.text();

    console.log("answer" , answer);

    console.log("hits" , hits);

    res.json({
      answer,
      references: hits.map(h => h.url),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
