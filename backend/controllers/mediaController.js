import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import multer from 'multer';
import Media from '../models/Media.js';
import ActivityLog from '../models/ActivityLog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Legacy disk upload directories (kept only for cleaning up old /uploads/ files)
const backendUploadDir = path.join(__dirname, '..', 'uploads');
const frontendUploadDir = path.join(__dirname, '..', '..', 'frontend', 'public', 'uploads');

// Map safe extensions to canonical MIME types (handles mobile browsers sending empty or octet-stream MIME)
const EXT_TO_MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.jfif': 'image/jpeg',
  '.pjpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.bmp': 'image/bmp',
  '.tif': 'image/tiff',
  '.tiff': 'image/tiff',
  '.avif': 'image/avif',
  '.heic': 'image/heic',
  '.heif': 'image/heif',
  '.pdf': 'application/pdf',
};

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/pjpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/bmp',
  'image/x-ms-bmp',
  'image/tiff',
  'image/avif',
  'image/heic',
  'image/heif',
  'application/pdf',
]);

const resolveContentType = (file) => {
  const ext = path.extname(file.originalname || '').toLowerCase();
  const mime = (file.mimetype || '').toLowerCase();

  if (mime === 'image/jpg' || mime === 'image/pjpeg') return 'image/jpeg';
  if (mime === 'image/x-ms-bmp') return 'image/bmp';
  if (ALLOWED_MIME_TYPES.has(mime)) return mime;
  if (EXT_TO_MIME[ext]) return EXT_TO_MIME[ext];
  return null;
};

// Store uploads in memory so they can be persisted directly in MongoDB (survives Render restarts & works with Vercel)
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const resolved = resolveContentType(file);
  if (resolved) {
    file.resolvedContentType = resolved;
    cb(null, true);
  } else {
    const err = new Error(
      'Invalid file type. Please upload an image (JPG, JPEG, PNG, WEBP, GIF, BMP, TIFF, AVIF, HEIC) or PDF.'
    );
    err.statusCode = 400;
    cb(err, false);
  }
};

export const upload = multer({
  storage,
  limits: { fileSize: 12 * 1024 * 1024 }, // 12MB limit (MongoDB document max is 16MB)
  fileFilter,
});

// Express wrapper so Multer errors return clear 400 JSON instead of generic 500
export const handleSingleUpload = (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (!err) return next();
    const message =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'File is too large. Please upload an image smaller than 12MB.'
        : err.message || 'File upload failed.';
    return res.status(400).json({ success: false, message });
  });
};

export const getMedia = async (req, res, next) => {
  try {
    const { search, fileType } = req.query;
    let query = {};
    if (fileType) query.fileType = fileType;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { filename: { $regex: search, $options: 'i' } },
      ];
    }

    let items = await Media.find(query).sort({ createdAt: -1 });

    // If empty, populate existing mill image assets
    if (items.length === 0 && !search && !fileType) {
      const defaultMedia = [
        { title: 'BRW Mill Circular Logo', filename: 'BRW-logo.webp', url: '/images/BRW-logo.webp', fileType: 'image' },
        { title: 'Bokul Rope Works Mill Hero', filename: 'bokul_rope_works_hero.webp', url: '/images/bokul_rope_works_hero.webp', fileType: 'image' },
        { title: 'Manufacturing Process Facility', filename: 'bokul_rope_works_process.webp', url: '/images/bokul_rope_works_process.webp', fileType: 'image' },
        { title: 'Mill Machinery & High-Torque Twister', filename: 'Mill_2.webp', url: '/images/Mill_2.webp', fileType: 'image' },
        { title: '20mm Manila Rope Batch', filename: '20mm-manila-rope-250x250.webp', url: '/images/20mm-manila-rope-250x250.webp', fileType: 'image' },
        { title: '2000 Tex Natural Sisal Yarn', filename: '2000-tex-single-ply-natural-sisal-yarn-250x250.webp', url: '/images/2000-tex-single-ply-natural-sisal-yarn-250x250.webp', fileType: 'image' },
        { title: '10 Lbs Jute Twine Sutli', filename: '10lbs-jute-twine-sutli-250x250.webp', url: '/images/10lbs-jute-twine-sutli-250x250.webp', fileType: 'image' },
        { title: '2mm Jute Baan Cordage', filename: '2mm-jute-ban-250x250.webp', url: '/images/2mm-jute-ban-250x250.webp', fileType: 'image' },
        { title: '3-Ply Jute Line Ropes', filename: '3-ply-jute-line-250x250.webp', url: '/images/3-ply-jute-line-250x250.webp', fileType: 'image' },
        { title: 'High-Density Coiling Section', filename: 'Coil_mc.webp', url: '/images/Coil_mc.webp', fileType: 'image' },
        { title: 'Bulk Burlap Sacks & Packaging Unit', filename: 'Packaging.webp', url: '/images/Packaging.webp', fileType: 'image' },
        { title: 'Spun Jute Yarn Coils', filename: 'jute_yarn.webp', url: '/images/jute_yarn.webp', fileType: 'image' },
      ];

      try {
        await Media.insertMany(defaultMedia);
        items = await Media.find(query).sort({ createdAt: -1 });
      } catch (seedErr) {
        console.warn('Media auto-seed note:', seedErr.message);
      }
    }

    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

export const createMedia = async (req, res, next) => {
  try {
    const { title, filename, url, fileType, fileSize, altText } = req.body;
    if (!title || !url) {
      return res.status(400).json({ success: false, message: 'Title and URL are required' });
    }

    const item = await Media.create({
      title,
      filename: filename || url.split('/').pop() || 'asset',
      url,
      fileType: fileType || 'image',
      fileSize: fileSize || 0,
      altText: altText || title,
    });

    await ActivityLog.create({
      action: `Uploaded Media Asset: ${title}`,
      category: 'Media',
      adminEmail: req.user?.email || 'admin@bokulrope.com',
    });

    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

export const uploadMediaFile = async (req, res, next) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const contentType = req.file.resolvedContentType || resolveContentType(req.file);
    if (!contentType) {
      return res.status(400).json({ success: false, message: 'Unsupported file format.' });
    }

    const safeBase = path.basename(req.file.originalname || 'upload').replace(/[^a-zA-Z0-9.-]/g, '_');
    const ext = path.extname(safeBase).toLowerCase() || (contentType === 'application/pdf' ? '.pdf' : '.jpg');
    const nameWithoutExt = path.basename(safeBase, ext).slice(0, 50) || 'image';
    const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}-${nameWithoutExt}${ext}`;

    const title = req.body.title || req.file.originalname.replace(/\.[^/.]+$/, '');
    const altText = req.body.altText || title;
    const fileType = contentType.startsWith('image/') ? 'image' : 'pdf';

    // Pre-generate ID so URL points directly to the persistent MongoDB-backed file endpoint
    const mediaId = new mongoose.Types.ObjectId();
    const url = `/api/media/file/${mediaId}`;

    const item = await Media.create({
      _id: mediaId,
      title,
      filename,
      url,
      fileType,
      fileSize: req.file.size,
      contentType,
      data: req.file.buffer,
      altText,
    });

    await ActivityLog.create({
      action: `Uploaded File Asset: ${title} (${filename})`,
      category: 'Media',
      adminEmail: req.user?.email || 'admin@bokulrope.com',
    });

    // Return metadata without echoing the binary buffer
    res.status(201).json({
      success: true,
      data: {
        _id: item._id,
        title: item.title,
        filename: item.filename,
        url: item.url,
        fileType: item.fileType,
        fileSize: item.fileSize,
        contentType: item.contentType,
        altText: item.altText,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getMediaFile = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ success: false, message: 'Media file not found' });
    }

    const item = await Media.findById(id).select('+data contentType filename fileType');
    if (!item || !item.data || !item.data.length) {
      return res.status(404).json({ success: false, message: 'Media file not found' });
    }

    const mime = item.contentType || (item.fileType === 'pdf' ? 'application/pdf' : 'image/jpeg');
    res.set('Content-Type', mime);
    res.set('Content-Length', String(item.data.length));
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');
    // Each upload gets a unique immutable ObjectId, so long caching is safe and never serves stale replacements
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    return res.status(200).send(item.data);
  } catch (error) {
    next(error);
  }
};

export const deleteMedia = async (req, res, next) => {
  try {
    const item = await Media.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Media item not found' });
    }

    // Try deleting physical file if in uploads
    if (item.filename && item.url && item.url.startsWith('/uploads/')) {
      const filePath = path.join(backendUploadDir, item.filename);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (e) {
          console.warn('Physical file deletion warning:', e.message);
        }
      }
      const frontendFilePath = path.join(frontendUploadDir, item.filename);
      if (fs.existsSync(frontendFilePath)) {
        try {
          fs.unlinkSync(frontendFilePath);
        } catch (e) {
          console.warn('Frontend file deletion warning:', e.message);
        }
      }
    }

    await ActivityLog.create({
      action: `Deleted Media Asset: ${item.title}`,
      category: 'Media',
      adminEmail: req.user?.email || 'admin@bokulrope.com',
    });

    res.status(200).json({ success: true, message: 'Media removed from library' });
  } catch (error) {
    next(error);
  }
};
