// src/components/AddVehicleOverlay.tsx
import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';

interface Props {
  onClose: () => void;
  clientId: string;
  onVehicleAdded: (vehicle: any) => void;
}

const fields = [
  'AssetNo',
  'Inception',
  'Vehicle Type',
  'Sub Vehicle Type',
  'Vehicle Make',
  'Vehicle Model',
  'Vehicle Year',
  'Vehicle RegNo',
  'VIN No',
  'Engine No',
  'Fleet No',
  'Sum Insured',
  'Gross Premium',
  'Discount/Loading',
  'Premium',
  'Sasria',
  'Sasria Type',
];

const keyMap: Record<string, string> = {
  'AssetNo': 'assetNumber',
  'Inception': 'inceptionDate',
  'Vehicle Type': 'vehicleType',
  'Sub Vehicle Type': 'subVehicleType',
  'Vehicle Make': 'vehicleMake',
  'Vehicle Model': 'vehicleModel',
  'Vehicle Year': 'year',
  'Vehicle RegNo': 'regNo',
  'VIN No': 'vin',
  'Engine No': 'engineNo',
  'Fleet No': 'fleetNo',
  'Sum Insured': 'sumInsured',
  'Gross Premium': 'grossPremium',
  'Discount/Loading': 'discountLoading',
  'Premium': 'premium',
  'Sasria': 'sasria',
  'Sasria Type': 'sasriaType',
};

const AddVehicleOverlay: React.FC<Props> = ({ onClose, clientId, onVehicleAdded }) => {
  const [form, setForm] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const transformToDbKeys = () => {
    const mapped: Record<string, string> = {};
    Object.entries(form).forEach(([k, v]) => {
      const dbKey = keyMap[k];
      if (dbKey) mapped[dbKey] = v;
    });
    return mapped;
  };

  const handleSave = async () => {
    const payload = { ...transformToDbKeys(), clientId };
    try {
      const response = await fetch('http://localhost:5173/api/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const newVehicle = await response.json();
      onVehicleAdded(newVehicle);
      onClose();
    } catch (err) {
      console.error('Failed to save vehicle:', err);
      alert('Failed to save vehicle');
    }
  };

  const handleNext = async () => {
    const payload = { ...transformToDbKeys(), clientId };
    try {
      const response = await fetch('http://localhost:5173/api/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const newVehicle = await response.json();
      onVehicleAdded(newVehicle);
      setForm({});
    } catch (err) {
      console.error('Failed to save vehicle:', err);
      alert('Failed to save vehicle');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl p-6 relative max-h-[90vh] overflow-y-auto font-lato">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black">
          <FaTimes size={20} />
        </button>

        <h2 className="text-2xl font-bold text-black mb-6">Add Vehicle</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field}>
              <label className="block font-medium text-black">{field}</label>
              <input
                type="text"
                name={field}
                value={form[field] || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg text-black"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={handleNext}
            className="bg-psgblue text-white px-6 py-2 rounded-xl font-bold shadow"
          >
            Next Vehicle
          </button>
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-6 py-2 rounded-xl font-bold shadow"
          >
            Add Vehicle
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddVehicleOverlay;
