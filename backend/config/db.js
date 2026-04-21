const mongoose = require('mongoose');

let useInMemory = false;

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000, // Fail fast if MongoDB is not available
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.warn(`MongoDB Connection Failed: ${error.message}`);
        console.warn('Attempting In-Memory DB fallback...');
        try {
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongoServer = await MongoMemoryServer.create();
            const uri = mongoServer.getUri();
            const conn = await mongoose.connect(uri);
            useInMemory = true;
            console.log(`MongoDB In-Memory DB Connected: ${conn.connection.host}`);
        } catch (memError) {
            console.error(`Memory DB Failed: ${memError.message}`);
            console.warn('Server will continue running - contact form will use in-memory array fallback.');
        }
    }
};

module.exports = connectDB;
