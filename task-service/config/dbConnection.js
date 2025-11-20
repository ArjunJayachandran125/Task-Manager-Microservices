import mongoose from "mongoose";

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database Connection Successful");
    } catch(error) {
        console.log("Database Connection Unsuccessful");
        process.exit(1);
    }
};

export default dbConnect;