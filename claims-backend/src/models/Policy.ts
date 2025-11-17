import mongoose from 'mongoose';

const policySchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  policyName: { type: String, required: true },
  totalPremium: { type: Number, required: true },
  coverType: { type: String, enum: ['Comprehensive', 'Third Party'], required: true },
  documentUrl: { type: String, required: true },
  vehicles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Policy', policySchema);
