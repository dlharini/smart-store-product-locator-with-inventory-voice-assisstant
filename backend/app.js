const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 3009;

mongoose.connect('mongodb://localhost:27017/retailstore', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

app.use(cors());
app.use(express.json());

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  color: String,
  quantity: Number,
  location: {
    column: Number,
    rack: Number,
    row: Number
  }
});

const Product = mongoose.model('Product', productSchema, 'products');

app.get('/products/:name', async (req, res) => {
  try {
    const name = req.params.name.trim();
    console.log('🔍 Searching for product:', name);

    const product = await Product.findOne({ name: new RegExp(`^${name}$`, 'i') });

    console.log('📦 Product found:', product);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({
      message: `Yes! ${product.name} is available in category '${product.category}', color '${product.color}', quantity '${product.quantity}', locatedd at Rack ${product.location.rack}, Row ${product.location.row}, Column ${product.location.column}.`,
      data: product
    });
  } catch (err) {
    console.error('❌ Server error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
