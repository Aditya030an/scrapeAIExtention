import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import scrapeRoutes from './routes/scrapeRoutes.js';
import qaRoutes from './routes/qaRoutes.js';

dotenv.config();
const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json({ limit: "10mb" }));


await connectDB();

app.use('/api', scrapeRoutes);
app.use('/api', qaRoutes);

app.get("/" , (req, res) => {
    res.send("Hello from backend new");
})

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on ${port}`));
