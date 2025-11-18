import React, { useState } from 'react';

interface Props {
  clientId: string;
  vehicles: any[];
  onClose: () => void;
  onPolicyAdded: (policy: any) => void;
}

const AddPolicyOverlay: React.FC<Props> = ({ clientId, vehicles, onClose, onPolicyAdded }) => {
  const [policyName, setPolicyName] = useState('');
  const [totalPremium, setTotalPremium] = useState('');
  const [coverType, setCoverType] = useState('');
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const handleVehicleToggle = (id: string) => {
    setSelectedVehicles(prev =>
      prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    if (!policyName || !totalPremium || !coverType || !file) {
      alert('Please fill all fields and upload the policy document.');
      return;
    }

    setSaving(true);

    try {
      // Step 1: Upload document
      const formData = new FormData();
      formData.append('file', file);
      formData.append('clientId', clientId);
      formData.append('category', 'Policies');

      const uploadRes = await fetch('http://localhost:5002/api/documents/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadRes.ok) throw new Error('Failed to upload document');

      const uploadedDoc = await uploadRes.json();

      // Step 2: Create policy
      const policyData = {
        clientId,
        policyName,
        totalPremium,
        coverType,
        vehicles: selectedVehicles,
        documentUrl: uploadedDoc.url,
      };

      const policyRes = await fetch('http://localhost:5002/api/policies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(policyData),
      });

      if (!policyRes.ok) throw new Error('Failed to save policy');

      const savedPolicy = await policyRes.json();
      onPolicyAdded(savedPolicy);
      onClose();
    } catch (err) {
      console.error(err);
      alert('An error occurred while saving the policy.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl p-6 rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">Add New Policy</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Policy Name"
            value={policyName}
            onChange={(e) => setPolicyName(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <input
            type="number"
            placeholder="Total Premium"
            value={totalPremium}
            onChange={(e) => setTotalPremium(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <select
            value={coverType}
            onChange={(e) => setCoverType(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option value="">Select Cover Type</option>
            <option value="Comprehensive">Comprehensive</option>
            <option value="Third Party">Third Party</option>
          </select>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="border rounded px-3 py-2"
          />
        </div>

        <h3 className="font-semibold text-lg mt-6 mb-2">Select Vehicles</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-40 overflow-y-auto border p-3 rounded">
          {vehicles.map((v) => (
            <label key={v._id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selectedVehicles.includes(v._id)}
                onChange={() => handleVehicleToggle(v._id)}
              />
              <span>{v.vehicleMake} {v.vehicleModel} ({v.regNo})</span>
            </label>
          ))}
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-400 text-white font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 rounded bg-green-600 text-white font-semibold"
          >
            {saving ? 'Saving...' : 'Save Policy'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPolicyOverlay;
