require('dotenv').config();

const { MongoClient } = require('mongodb');

async function main() {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error('Set the MONGODB_URI environment variable before starting the app.');
    }

    const databaseName = process.env.MONGODB_DB || 'mernCourse';
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const database = client.db(databaseName);
        await database.command({ ping: 1 });
        console.log(`Connected to MongoDB database "${databaseName}".`);
    } finally {
        await client.close();
    }
}

main().catch((error) => {
    console.error('MongoDB setup failed:', error.message);
    process.exitCode = 1;
});
