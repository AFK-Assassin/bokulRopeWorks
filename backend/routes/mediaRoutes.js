import express from 'express';
import {
  getMedia,
  getMediaFile,
  createMedia,
  uploadMediaFile,
  deleteMedia,
  handleSingleUpload,
} from '../controllers/mediaController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getMedia);
router.get('/file/:id', getMediaFile);
router.post('/', protect, createMedia);
router.post('/upload', protect, handleSingleUpload, uploadMediaFile);
router.delete('/:id', protect, deleteMedia);

export default router;
