// import express from "express";
// import cors from "cors";

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Backend is running...");
// });

// app.listen(5000, () => console.log("Server running on http://localhost:5000"));
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import eventsRoutes from './routes/events';
import rsvpRoutes from './routes/rsvp';

dotenv.config();
const app = express();
const FRONTEND = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({ origin: FRONTEND }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/rsvp', rsvpRoutes);

app.get('/', (req, res) => res.send('EventEase backend running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
