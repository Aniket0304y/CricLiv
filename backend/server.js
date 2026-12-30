import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import matchRoutes from './routes/Matchrouts.js';
const app = express();
import cors from "cors";

app.use(cors({
    origin: "http://localhost:3000"
}));
app.use(express.json());
app.use("/api", matchRoutes);
app.get('/', async (req, res) => {
    try {
        const response = await fetch(
            'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live',
            {
                headers: {
                    'X-RapidAPI-Key': process.env.RAPID_API_KEY,
                    'X-RapidAPI-Host': 'cricbuzz-cricket.p.rapidapi.com'
                }
            }
        );
        console.log("Status:", response.status);
        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching data" });
    }
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});