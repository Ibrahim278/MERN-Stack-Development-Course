const mongoose = require('mongoose');

async function connectToDatabase() {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error('Set the MONGODB_URI environment variable before starting the app.');
    }

    const databaseName = process.env.MONGODB_DB || 'mernCourse';
    await mongoose.connect(uri, { dbName: databaseName });
    return mongoose.connection;
}

module.exports = connectToDatabase;
