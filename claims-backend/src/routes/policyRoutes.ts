import express, { Request, Response } from 'express';
import Policy from '../models/Policy';

const router = express.Router();

// POST /api/policies
router.post('/', async (req: Request, res: Response) => {
  try {
    const policy = new Policy(req.body);
    const saved = await policy.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Failed to save policy:', err);
    res.status(500).json({ error: 'Failed to save policy', details: err });
  }
});

// GET /api/policies/:clientId
router.get('/:clientId', async (req: Request, res: Response) => {
  try {
    const policies = await Policy.find({ clientId: req.params.clientId }).populate('vehicles');
    res.json(policies);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch policies', details: err });
  }
});

export default router;
