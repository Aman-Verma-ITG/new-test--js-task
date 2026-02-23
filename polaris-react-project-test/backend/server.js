import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(cors());

const {
  SHOPIFY_API_KEY,
  SHOPIFY_API_PASSWORD,
  SHOPIFY_STORE_NAME,
  SHOPIFY_API_VERSION,
  PORT
} = process.env;


app.get('/orders', async (req, res) => {
  try {
    const response = await axios.get(
      `https://${SHOPIFY_API_KEY}:${SHOPIFY_API_PASSWORD}@${SHOPIFY_STORE_NAME}.myshopify.com/admin/api/${SHOPIFY_API_VERSION}/orders.json?status=any`
    );
    res.json(response.data.orders);
  } catch (error) {
    console.error('Error fetching orders:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});
app.get('/products', async (req, res) => {
  try {
    const response = await axios.get(
      `https://${SHOPIFY_API_KEY}:${SHOPIFY_API_PASSWORD}@${SHOPIFY_STORE_NAME}.myshopify.com/admin/api/${SHOPIFY_API_VERSION}/products.json`
    );
    res.json(response.data.products);
  } catch (error) {
    console.error('Error fetching products:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});
app.get('/discounts', async (req, res) => {
  try {
    const response = await axios.get(
      `https://${SHOPIFY_API_KEY}:${SHOPIFY_API_PASSWORD}@${SHOPIFY_STORE_NAME}.myshopify.com/admin/api/${SHOPIFY_API_VERSION}/price_rules.json`
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching discounts:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch discounts' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
