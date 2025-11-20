import app from "./app.js";
import dbConnect from "./config/dbConnection.js";
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

dbConnect().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running successfully on port ${PORT}`);
    });
});