const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors'); // To allow Excel to connect to our server

// --- CONFIGURATION ---
// I've filled these in based on your screenshot.
const MONGO_URI = "mongodb://localhost:27017"; 
const DATABASE_NAME = "scholoraDB"; 
const PORT = 3005; 

const app = express();
app.use(cors());

// A reusable function to fetch data from any collection
const fetchData = async (collectionName, res) => {
  let client;
  try {
    client = new MongoClient(MONGO_URI);
    await client.connect();
    const db = client.db(DATABASE_NAME);
    const collection = db.collection(collectionName);
    const data = await collection.find({}).toArray();
    console.log(`✅  Successfully fetched ${data.length} documents from '${collectionName}' collection.`);
    res.json(data);
  } catch (error) {
    console.error(`❌  ERROR fetching data from '${collectionName}':`, error);
    res.status(500).json({ success: false, message: `Server error fetching ${collectionName}.` });
  } finally {
    if (client) await client.close();
  }
};

// --- API ENDPOINTS ---
// Endpoint for Students
app.get('/api/students', (req, res) => {
  fetchData('students', res);
});

// Endpoint for Teachers
app.get('/api/teachers', (req, res) => {
  fetchData('teachers', res);
});

// Start the server
app.listen(PORT, () => {
  console.log(`----------------------------------------------------------`);
  console.log(`✅ Excel Data Server is running on http://localhost:${PORT}`);
  console.log(`   - Students URL: http://localhost:${PORT}/api/students`);
  console.log(`   - Teachers URL: http://localhost:${PORT}/api/teachers`);
  console.log(`----------------------------------------------------------`);
});