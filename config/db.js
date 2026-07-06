const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000,
        });

        console.log("MongoDB Connected");
        return mongoose.connection;
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
        throw err;
    }
};

module.exports = connectDB;