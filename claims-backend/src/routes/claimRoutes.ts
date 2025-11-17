import express from 'express';
import Claim from '../models/Claim';

const router = express.Router();

// Create a new claim
router.post('/', async (req, res) => {
  try {
    const claim = new Claim(req.body);
    const savedClaim = await claim.save();
    res.status(201).json(savedClaim);
  } catch (err) {
    console.error('Failed to create claim:', err);
    res.status(500).json({ error: 'Failed to create claim' });
  }
});

// Get all claims
router.get('/', async (req, res) => {
  try {
    const claims = await Claim.find().sort({ createdAt: -1 });
    res.status(200).json(claims);
  } catch (err) {
    console.error('Failed to fetch claims:', err);
    res.status(500).json({ error: 'Failed to fetch claims' });
  }
});

// Get single claim by ID
router.get('/:id', async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id);
    if (!claim) return res.status(404).json({ error: 'Claim not found' });
    res.status(200).json(claim);
  } catch (err) {
    console.error('Error fetching claim:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ PATCH route to update claim status or any field
router.patch('/:id', async (req, res) => {
  try {
    const updatedClaim = await Claim.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedClaim) return res.status(404).json({ error: 'Claim not found' });
    res.json(updatedClaim);
  } catch (err) {
    console.error('Failed to update claim:', err);
    res.status(500).json({ error: 'Failed to update claim' });
  }
});

export default router;
