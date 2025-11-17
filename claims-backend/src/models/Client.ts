import mongoose, { Schema, Document } from 'mongoose';

interface KeyPerson {
  name: string;
  phone: string;
  role: string;
}

export interface ClientDocument extends Document {
  companyName: string;
  numPolicies: number;
  abbreviation: string;
  contactNumber: string;
  email: string;
  vatNumber: string;
  address: string;
  totalPremium: number;
  industry: string;
  broker: string;
  profileImage?: string;
  keyPeople: KeyPerson[];
  status: string; // default: "Active"
}

const KeyPersonSchema = new Schema<KeyPerson>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    role: { type: String, required: true },
  },
  { _id: false }
);

const ClientSchema = new Schema<ClientDocument>({
  companyName: { type: String, required: true },
  numPolicies: { type: Number, default: 0 },
  abbreviation: { type: String },
  contactNumber: { type: String },
  email: { type: String },
  vatNumber: { type: String },
  address: { type: String },
  totalPremium: { type: Number },
  industry: { type: String },
  broker: { type: String },
  profileImage: { type: String },
  keyPeople: { type: [KeyPersonSchema], default: [] },
  status: { type: String, default: 'Active' }, // Optional future toggling
});

export default mongoose.model<ClientDocument>('Client', ClientSchema);
