import ScrapedData from "../models/ScrapedData.js";
import { getEmbeddingGemini, simpleVector } from "../utils/embeddings.js";

export const scrape = async (req, res) => {
  try {
    const { title, text, url } = req.body;
    console.log("req body scrap controller title , ,,  , ,  , , ," , title);
    console.log("req body scrap controller text , ,,  , ,  , , ," , text);
    console.log("req body scrap controller url , ,,  , ,  , , ," , url);

    let embedding;

    try {
      embedding = await getEmbeddingGemini(text.slice(0, 2000)); // Gemini embeddings
    } catch (err) {
      console.warn("Gemini failed, using fallback vector" , err);
      embedding = simpleVector(text); // fallback
    }

    const doc = await ScrapedData.create({
      title,
      text,
      url,
      embeddings: embedding,
    });

    console.log("doc inside the scrap controller" , doc); 

    res.json({ success: true, doc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
