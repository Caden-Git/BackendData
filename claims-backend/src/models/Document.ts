import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Client' },
  name: { type: String, required: true }, // original filename
  url: { type: String, required: true },  // path to the uploaded file
  category: { type: String, required: true }, // e.g. "Fleet List"
  uploadedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Document', documentSchema);
