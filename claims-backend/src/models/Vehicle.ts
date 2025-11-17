import mongoose, { Schema, Document, Types } from 'mongoose';

export interface VehicleDocument extends Document {
  clientId: Types.ObjectId;
  assetNumber: string;
  inceptionDate: string;
  vehicleType: string;
  subVehicleType: string;
  vehicleMake: string;
  vehicleModel: string;
  year: string;
  regNo: string;
  vin: string;
  engineNo: string;
  fleetNo: string;
  sumInsured: string;
  grossPremium: string;
  discountLoading: string;
  premium: string;
  sasria: string;
  sasriaType: string;
}

const VehicleSchema = new Schema<VehicleDocument>(
  {
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true },
    assetNumber: String,
    inceptionDate: String,
    vehicleType: String,
    subVehicleType: String,
    vehicleMake: String,
    vehicleModel: String,
    year: String,
    regNo: String,
    vin: String,
    engineNo: String,
    fleetNo: String,
    sumInsured: String,
    grossPremium: String,
    discountLoading: String,
    premium: String,
    sasria: String,
    sasriaType: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<VehicleDocument>('Vehicle', VehicleSchema);
