// src/pages/ClientDetail.tsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGlobe, FaPen } from 'react-icons/fa';
import AddVehicleOverlay from '../components/AddVehicleOverlay';
import AddPolicyOverlay from '../components/AddPolicyOverlay';

const ClientDetail = () => {
  const { id } = useParams();
  const [client, setClient] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('policies');
  const [showAddPolicy, setShowAddPolicy] = useState(false);
  const [showVehiclePopup, setShowVehiclePopup] = useState(false);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [isEditingVehicle, setIsEditingVehicle] = useState(false);
const [editVehicleForm, setEditVehicleForm] = useState<any>(null);
  const [_showVehicleDetails, _setShowVehicleDetails] = useState(false);
  const [policies, setPolicies] = useState<any[]>([]);
  // const [policyForm, setPolicyForm] = useState({
  //   policyNumber: '',
  //   insurer: '',
  //   policyType: '',
  //   coverType: '',
  //   inceptionDate: '',
  //   renewalDate: '',
  // });
  const [documents, setDocuments] = useState<any[]>([]);
  const [showAddDoc, setShowAddDoc] = useState(false);
  const [newDocCategory, setNewDocCategory] = useState('');
  const [newDocFile, setNewDocFile] = useState<File | null>(null);
  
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

  useEffect(() => {
    fetch(`http://localhost:5173/api/clients/${id}`)
      .then((res) => res.json())
      .then((data) => setClient(data));

    fetch(`http://localhost:5173/api/policies/${id}`)
      .then((res) => res.json())
      .then((data) => setPolicies(data));

    fetch(`http://localhost:5173/api/vehicles/client/${id}`)
      .then((res) => res.json())
      .then((data) => setVehicles(data));

      fetch(`http://localhost:5173/api/documents/client/${id}`)
  .then((res) => res.json())
  .then((data) => setDocuments(data))
  .catch((err) => console.error('Failed to fetch documents:', err));

  

  }, [id]);
// TEMP MOCK for now (replace when claims are added)
const totalClaims = 46000;

// Compute total premiums from all policies
const totalPremium = policies.reduce((sum, p) => sum + (p.totalPremium || 0), 0);

// Compute loss ratio
const lossRatio = totalPremium > 0 ? totalClaims / totalPremium : 0;

// Color indicator based on ratio
const getLossRatioColor = (ratio: number) => {
  if (ratio < 0.4) return 'bg-green-100 text-green-800';
  if (ratio < 0.7) return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
};
  // Unused handlers - kept for potential future use
  // const _handlePolicyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const { name, value } = e.target;
  //   setPolicyForm(prev => ({ ...prev, [name]: value }));
  // };

  // const _handleSavePolicy = async () => {
  //   const response = await fetch('http://localhost:5173/api/policies', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ ...policyForm, clientId: id }),
  //   });
  //   if (response.ok) {
  //     const newPolicy = await response.json();
  //     setPolicies(prev => [...prev, newPolicy]);
  //     setShowAddPolicy(false);
  //     setPolicyForm({
  //       policyNumber: '',
  //       insurer: '',
  //       policyType: '',
  //       coverType: '',
  //       inceptionDate: '',
  //       renewalDate: '',
  //     });
  //   } else {
  //     alert('Failed to save policy');
  //   }
  // };

  const handleDeleteVehicle = async (vehicleId: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this vehicle?');
    if (!confirmed) return;

    try {
      await fetch(`http://localhost:5173/api/vehicles/${vehicleId}`, {
        method: 'DELETE',
      });
      setVehicles(prev => prev.filter(v => v._id !== vehicleId));
    } catch (err) {
      console.error('Failed to delete vehicle:', err);
      alert('Failed to delete vehicle');
    }
  };

  // const _handleCancel = () => {
  //   setShowAddPolicy(false);
  //   setPolicyForm({
  //     policyNumber: '',
  //     insurer: '',
  //     policyType: '',
  //     coverType: '',
  //     inceptionDate: '',
  //     renewalDate: '',
  //   });
  // };

  if (!client) return <div>Loading...</div>;

  return (
    <div className="flex font-lato">
      <Sidebar />
      <main className="flex-1 bg-[#F8FAFC] p-8">
      <div className="bg-white rounded-2xl shadow p-8 mb-8">
  <div className="flex justify-between items-start">
    <h2 className="text-4xl font-bold text-black">{client.companyName}</h2>
    <div className={`px-4 py-1 rounded-full font-semibold text-sm ${getLossRatioColor(lossRatio)}`}>
      Loss Ratio: {(lossRatio * 100).toFixed(1)}%
    </div>
  </div>
  <div className="text-lg text-black mt-6 flex items-start gap-2">


  </div>


          <div className="text-lg text-black mb-6 flex items-start gap-2">
            <FaMapMarkerAlt className="mt-1 text-psgblue" />
            <p>{client.address}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 text-lg text-black">
            <div className="flex items-center gap-2"><FaEnvelope className="text-psgblue" /><span>{client.email}</span></div>
            <div className="flex items-center gap-2"><FaPhone className="text-psgblue" /><span>{client.contactNumber}</span></div>
            <div className="flex items-center gap-2"><FaGlobe className="text-psgblue" /><span>{client.website || 'N/A'}</span></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex gap-6 border-b pb-2 mb-4 text-black font-semibold">
            {['policies', 'prior-claims', 'vehicles', 'documents'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`capitalize border-b-2 pb-1 ${activeTab === tab ? 'border-psgblue text-psgblue' : 'border-transparent'}`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>

          {activeTab === 'vehicles' && (
  <div className="text-black">
    {!selectedVehicle ? (
      <>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">{vehicles.length} Vehicles</h3>
          <div className="flex gap-3">
            <button
              onClick={() => setShowVehiclePopup(true)}
              className="bg-psgblue text-white px-4 py-2 rounded-xl font-bold"
            >
              Add Vehicle
            </button>
            <label className="bg-green-600 text-white px-4 py-2 rounded-xl font-bold cursor-pointer">
              Add CSV
              <input
                type="file"
                accept=".csv"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const text = await file.text();
                  const rows = text.trim().split('\n');
                  const headers = rows[0].split(',').map(h => h.trim());
                  const vehiclesToUpload = rows.slice(1).map(row => {
                    const values = row.split(',').map(v => v.trim());
                    const entry: any = {};
                    headers.forEach((h, i) => {
                      const dbKey = keyMap[h];
                      if (dbKey) entry[dbKey] = values[i];
                    });
                    return { ...entry, clientId: id };
                  });

                  try {
                    const response = await fetch('http://localhost:5173/api/vehicles/bulk', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(vehiclesToUpload),
                    });
                    if (!response.ok) throw new Error('Bulk upload failed');
                    const newVehicles = await response.json();
                    setVehicles(prev => [...prev, ...newVehicles]);
                    alert('Vehicles imported successfully!');
                  } catch (err) {
                    console.error(err);
                    alert('CSV import failed.');
                  }
                }}
              />
            </label>
          </div>
        </div>

        {vehicles.length === 0 ? (
          <p>No vehicles yet.</p>
        ) : (
          <div className="grid gap-4">
            {vehicles.map((v) => (
              <div key={v._id} className="bg-gray-100 p-4 rounded-xl shadow flex justify-between items-center">
                <div>
                  <p className="font-semibold text-black">{v.vehicleMake} {v.vehicleModel} ({v.year})</p>
                  <p className="text-sm text-gray-600">Reg No: {v.regNo}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedVehicle(v)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleDeleteVehicle(v._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </>
    ) : (
      <div className="bg-white rounded-xl shadow p-6">
<div className="mb-6">
<div className="flex justify-between items-center mb-6">
  <h3 className="text-2xl font-bold text-black">Vehicle Details</h3>
  <div className="flex gap-4">
    <button
      onClick={() => setIsEditingVehicle(true)}
      className="flex items-center gap-1 text-blue-600 border border-blue-600 px-3 py-1 rounded hover:bg-blue-50"
    >
      <FaPen />
      Edit
    </button>
    <button
      onClick={() => {
        setSelectedVehicle(null);
        setIsEditingVehicle(false);
      }}
      className="text-psgblue font-semibold underline"
    >
      ← Back to Vehicle List
    </button>
  </div>
</div>

  <hr className="border-gray-200 mb-6" />
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-black text-base">
  {Object.entries(selectedVehicle)
    .filter(([key]) => !['_id', '__v', 'clientId'].includes(key))
    .map(([key, value]) => (
      <div key={key} className="border-b pb-4">
        <p className="capitalize font-semibold mb-1">
          {key.replace(/([A-Z])/g, ' $1')}:
        </p>
        {isEditingVehicle ? (
          <input
            type="text"
            className="w-full border rounded px-3 py-2 text-sm text-black"
            value={editVehicleForm?.[key] ?? selectedVehicle[key]}
            onChange={(e) =>
              setEditVehicleForm((prev: any) => ({
                ...prev,
                [key]: e.target.value,
              }))
            }
          />
        ) : (
          <span className="text-gray-700">{String(value || '—')}</span>
        )}
      </div>
    ))}
</div>
{isEditingVehicle && (
  <div className="flex justify-end mt-6">
    <button
      onClick={async () => {
        try {
          const response = await fetch(`http://localhost:5173/api/vehicles/${selectedVehicle._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editVehicleForm),
          });

          if (!response.ok) throw new Error('Update failed');

          const updatedVehicle = await response.json();
          setVehicles((prev) =>
            prev.map((v) => (v._id === updatedVehicle._id ? updatedVehicle : v))
          );
          setSelectedVehicle(updatedVehicle);
          setIsEditingVehicle(false);
        } catch (err) {
          console.error(err);
          alert('Failed to update vehicle');
        }
      }}
      className="bg-green-600 text-white px-6 py-2 rounded font-semibold"
    >
      Save Changes
    </button>
  </div>
)}

    
    </div>
    
    )}
  </div>
)}

{activeTab === 'policies' && (
  <div className="text-black">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-xl font-bold">{policies.length} Policies</h3>
      <button
        onClick={() => setShowAddPolicy(true)}
        className="bg-psgblue text-white px-4 py-2 rounded-xl font-bold"
      >
        Add Policy
      </button>
    </div>

    {policies.length === 0 ? (
      <p>No policies yet.</p>
    ) : (
      <div className="grid gap-4">
        {policies.map((p, idx) => (
          <div key={idx} className="bg-gray-100 p-4 rounded-xl shadow text-black">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">{p.policyName}</p>
                <p className="text-sm text-gray-600">Cover: {p.coverType} | Premium: R{p.totalPremium}</p>
              </div>
              <div className="flex gap-2 items-center">
                {p.documentUrl && (
                  <a
                    href={`http://localhost:5173${p.documentUrl}`}
                    download
                    className="bg-green-600 text-white px-3 py-1 rounded text-sm font-bold"
                  >
                    Download
                  </a>
                )}
                <button
                  onClick={() =>
                    setPolicies(prev =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, expanded: !item.expanded } : item
                      )
                    )
                  }
                  className="text-sm underline text-psgblue"
                >
                  {p.expanded ? 'Hide Vehicles' : 'Show Vehicles'}
                </button>
              </div>
            </div>

            {p.expanded && p.vehicles?.length > 0 && (
              <div className="mt-4 grid gap-2">
                {p.vehicles.map((v: any) => (
                  <div key={v._id} className="bg-white p-3 rounded shadow text-sm">
{v?.vehicleMake || 'Unknown'} {v?.vehicleModel || ''} ({v?.year || '—'}) — Reg: {v?.regNo || '—'}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    )}
  </div>
)}



          {activeTab === 'prior-claims' && <div className="text-black">Prior claims content goes here.</div>}
          {activeTab === 'documents' && (
  <div className="text-black">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-xl font-bold">{documents.length} Documents</h3>
      <button
        onClick={() => setShowAddDoc(true)}
        className="bg-psgblue text-white px-4 py-2 rounded-xl font-bold"
      >
        + Add
      </button>
    </div>

    {documents.length === 0 ? (
  <p className="text-gray-600">No documents uploaded yet.</p>
) : (
  <>
    {['Fleet List', 'Confirmation of Cover', 'Policy Wording', 'Claim Forms', 'Other'].map(category => {
      const docsInCategory = documents.filter(doc => doc.category === category);
      if (docsInCategory.length === 0) return null;

      return (
        <div key={category} className="mb-6">
          <h4 className="text-lg font-bold text-black mb-2">{category}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {docsInCategory.map((doc, index) => (
  <div
    key={index}
    className="bg-gray-100 p-4 rounded-xl shadow flex flex-col justify-between"
  >
    <div>
      <p className="font-semibold text-black mb-1">{doc.name}</p>
      <p className="text-sm text-gray-600 mb-3">
        Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
      </p>
    </div>
    <div className="flex gap-3 mt-auto">
      <a
        href={`http://localhost:5173${doc.url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-psgblue text-white px-4 py-1 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
      >
        View
      </a>
      <a
        href={`http://localhost:5173${doc.url}`}
        download={doc.name}
        className="bg-green-600 text-white px-4 py-1 rounded-lg text-sm font-semibold hover:bg-green-700 transition"
      >
        Download
      </a>
    </div>
  </div>
))}

          </div>
        </div>
      );
    })}
  </>
)}


    {showAddDoc && (
      <div className="bg-white border mt-6 p-4 rounded-xl shadow-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Document Category</label>
            <select
              value={newDocCategory}
              onChange={(e) => setNewDocCategory(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Select category</option>
              <option value="Fleet List">Fleet List</option>
              <option value="Confirmation of Cover">Confirmation of Cover</option>
              <option value="Policy Wording">Policy Wording</option>
              <option value="Claim Forms">Claim Forms</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Upload File</label>
            <input
              type="file"
              onChange={(e) => setNewDocFile(e.target.files?.[0] || null)}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-4">
          <button
            onClick={async () => {
              if (!newDocCategory || !newDocFile) {
                alert('Please select a category and upload a file.');
                return;
              }
            
              const formData = new FormData();
              formData.append('file', newDocFile);
              formData.append('clientId', id as string);
              formData.append('category', newDocCategory);
            
              try {
                const response = await fetch('http://localhost:5173/api/documents/upload', {
                  method: 'POST',
                  body: formData,
                });
            
                if (!response.ok) throw new Error('Upload failed');
            
                const savedDoc = await response.json();
            
                setDocuments((prev) => [...prev, savedDoc]);
                setShowAddDoc(false);
                setNewDocCategory('');
                setNewDocFile(null);
              } catch (err) {
                console.error(err);
                alert('Failed to upload document.');
              }
            }}
            
            className="bg-green-600 text-white px-4 py-2 rounded font-bold"
          >
            Upload
          </button>

          <button
            onClick={() => {
              setShowAddDoc(false);
              setNewDocCategory('');
              setNewDocFile(null);
            }}
            className="bg-gray-500 text-white px-4 py-2 rounded font-bold"
          >
            Cancel
          </button>
        </div>
      </div>
    )}
  </div>
)}
        </div>
      </main>

      {showVehiclePopup && (
        <AddVehicleOverlay
          onClose={() => setShowVehiclePopup(false)}
          clientId={id as string}
          onVehicleAdded={(newVehicle) => setVehicles((prev) => [...prev, newVehicle])}
        />
      )}
{showAddPolicy && (
  <AddPolicyOverlay
    onClose={() => setShowAddPolicy(false)}
    clientId={id as string}
    vehicles={vehicles}
    onPolicyAdded={(newPolicy) => setPolicies(prev => [...prev, newPolicy])}
  />
)}


    </div>
  );
};

export default ClientDetail;
