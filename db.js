const mongoose = require('mongoose');

const DB_URI = "mongodb://localhost:27017/notes";


async function connectMongo() {
    try {
        await mongoose.connect(DB_URI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.log("Error in connecting mongodb ", error);
    }
}


module.exports = connectMongo;