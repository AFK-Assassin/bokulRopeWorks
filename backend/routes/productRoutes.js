import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { protect, optionalAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes for buyers (optionalAuth allows logged-in admins to also view drafts)
router.get('/', optionalAuth, getProducts);
router.get('/:id', getProductById);

// Protected routes for Owner/Admin catalog management
router.post('/', protect, createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, deleteProduct);

export default router;
