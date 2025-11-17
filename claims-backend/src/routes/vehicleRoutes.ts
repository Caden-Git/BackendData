import express from 'express';
import Vehicle from '../models/Vehicle';

const router = express.Router();

// POST /api/vehicles - Add one manually
router.post('/', async (req, res) => {
  try {
    const newVehicle = new Vehicle(req.body);
    const saved = await newVehicle.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save vehicle', details: err });
  }
});

// POST /api/vehicles/bulk - Add many (CSV import)
router.post('/bulk', async (req, res) => {
  try {
    const savedVehicles = await Vehicle.insertMany(req.body);
    res.status(201).json(savedVehicles);
  } catch (err) {
    res.status(500).json({ error: 'Bulk insert failed', details: err });
  }
});

// GET /api/vehicles/client/:clientId - Fetch all vehicles for a client
router.get('/client/:clientId', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ clientId: req.params.clientId });
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch vehicles', details: err });
  }
});
// DELETE /api/vehicles/:id - Delete a vehicle
router.delete('/:id', async (req, res) => {
    try {
      const deleted = await Vehicle.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Vehicle not found' });
      }
      res.json({ message: 'Vehicle deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: 'Failed to delete vehicle', details: err });
    }
  });
  // PUT /api/vehicles/:id - Update a vehicle
router.put('/:id', async (req, res) => {
    try {
      const updated = await Vehicle.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!updated) {
        return res.status(404).json({ error: 'Vehicle not found' });
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: 'Failed to update vehicle', details: err });
    }
  });
  

export default router;
