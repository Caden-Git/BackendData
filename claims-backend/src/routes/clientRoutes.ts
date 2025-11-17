import express, { Request, Response } from 'express';
import Client from '../models/Client';

const router = express.Router();

// Create new client
router.post('/', async (req: Request, res: Response) => {
  try {
    const newClient = new Client(req.body);
    const savedClient = await newClient.save();
    res.status(201).json(savedClient);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create client', details: err });
  }
});

// Get all clients
router.get('/', async (_req: Request, res: Response) => {
  try {
    const clients = await Client.find();
    res.json(clients);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch clients' });
  }
});

// ✅ Get single client by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const client = await Client.findById(id);

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json(client);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch client', details: err });
  }
});

export default router;
