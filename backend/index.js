const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
const port = 3002;

app.use(cors());
app.use(express.json());

// MongoDB Connection URI
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

// Connect to MongoDB
async function connectDB() {
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err);
  }
}
connectDB();

// Endpoint to receive product name and return its location
app.post('/get-product-location', async (req, res) => {
  const { product } = req.body;

  try {
    const db = client.db('mydb');
    const collection = db.collection('products');

    const found = await collection.findOne({ name: product.toLowerCase() });

    if (found) {
      res.json({
        message: `✅ ${product} is available at column ${found.column}, rack ${found.rack}`
      });
    } else {
      res.json({ message: `❌ Sorry, ${product} is not found in the store.` });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Start the backend server
app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});
