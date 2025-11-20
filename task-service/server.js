import app from './app.js';
import dbConnect from './config/dbConnection.js';
import dotenv from 'dotenv';
import { connectQueue } from './utils/rabbit.js';

dotenv.config();

connectQueue();

const PORT = process.env.PORT;

dbConnect().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});