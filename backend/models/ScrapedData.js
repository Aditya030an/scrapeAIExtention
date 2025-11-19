import mongoose from 'mongoose';

const ScrapedDataSchema = new mongoose.Schema({
  title: String,
  text: String,
  url: String,
  embeddings: { type: [Number], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('ScrapedData', ScrapedDataSchema);
