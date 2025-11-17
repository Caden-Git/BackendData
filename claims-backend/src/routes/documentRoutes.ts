import express from 'express';
import multer from 'multer';
import path from 'path';
import Document from '../models/Document';

const router = express.Router();

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

// POST /api/documents/upload
router.post('/upload', upload.single('file'), async (req, res) => {
  const { clientId, category } = req.body;
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const document = new Document({
    clientId,
    name: req.file.originalname,
    url: `/uploads/${req.file.filename}`,
    category
  });

  try {
    const saved = await document.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save document', details: err });
  }
});

// GET /api/documents/client/:clientId
router.get('/client/:clientId', async (req, res) => {
  try {
    const docs = await Document.find({ clientId: req.params.clientId });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch documents', details: err });
  }
});

export default router;
