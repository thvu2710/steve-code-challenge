import express from 'express';
import mongoose from 'mongoose';
import * as ProductController from './controllers/product.controller';

const app = express();
app.use(express.json());

const MONGO_URI = "mongodb://localhost:27017/product_db"; 
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("DB Connection Error:", err));

// Routes config
app.post('/products', ProductController.createProduct);
app.get('/products', ProductController.listProducts);
app.get('/products/:id', ProductController.getProductById);
app.put('/products/:id', ProductController.updateProduct);
app.delete('/products/:id', ProductController.deleteProduct);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});