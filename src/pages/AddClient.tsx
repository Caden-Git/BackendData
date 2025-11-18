import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';

const AddClient = () => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [form, setForm] = useState({
    companyName: '',
    numPolicies: '',
    abbreviation: '',
    contactNumber: '',
    email: '',
    vatNumber: '',
    address: '',
    totalPremium: '',
    industry: '',
    broker: '',
  });

  const [keyPeople, setKeyPeople] = useState([{ name: '', phone: '', role: '' }]);
  const navigate = useNavigate();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleKeyPersonChange = (index: number, field: string, value: string) => {
    const updated = [...keyPeople];
    updated[index][field as keyof typeof updated[0]] = value;
    setKeyPeople(updated);
  };

  const addKeyPerson = () => {
    if (keyPeople.length < 3) {
      setKeyPeople([...keyPeople, { name: '', phone: '', role: '' }]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5002/api/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          profileImage: previewImage || '',
          keyPeople,
        }),
      });

      if (!response.ok) throw new Error('Failed to save client');
      navigate('/clients');
    } catch (err) {
      console.error(err);
      alert('Error saving client');
    }
  };

  return (
    <div className="flex font-lato">
      <Sidebar />
      <main className="flex-1 bg-[#F8FAFC] p-8">
        <h2 className="text-3xl font-bold text-black mb-6">Add New Client</h2>

        <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
          <div className="mb-6">
            <label className="block text-black font-semibold mb-2">Client Profile Photo</label>
            <div className="flex items-center gap-4">
              <input type="file" accept="image/*" onChange={handleImageUpload} />
              {previewImage && (
                <img src={previewImage} alt="Preview" className="w-20 h-20 object-cover rounded-xl" />
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="companyName" value={form.companyName} onChange={handleChange} type="text" placeholder="Company Name" className="w-full border px-4 py-2 rounded-xl" />
            <input name="numPolicies" value={form.numPolicies} onChange={handleChange} type="number" placeholder="Number of Policies" className="w-full border px-4 py-2 rounded-xl" />
            <input name="abbreviation" value={form.abbreviation} onChange={handleChange} type="text" placeholder="Company Abbreviation" className="w-full border px-4 py-2 rounded-xl" />
            <input name="contactNumber" value={form.contactNumber} onChange={handleChange} type="text" placeholder="Contact Number" className="w-full border px-4 py-2 rounded-xl" />
            <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" className="w-full border px-4 py-2 rounded-xl" />
            <input name="vatNumber" value={form.vatNumber} onChange={handleChange} type="text" placeholder="VAT Number" className="w-full border px-4 py-2 rounded-xl" />
            <input name="totalPremium" value={form.totalPremium} onChange={handleChange} type="number" placeholder="Total Premium" className="w-full border px-4 py-2 rounded-xl" />
            <input name="industry" value={form.industry} onChange={handleChange} type="text" placeholder="Industry" className="w-full border px-4 py-2 rounded-xl" />
            <input name="broker" value={form.broker} onChange={handleChange} type="text" placeholder="Broker" className="w-full border px-4 py-2 rounded-xl" />
            <textarea name="address" value={form.address} onChange={handleChange} placeholder="Address" className="md:col-span-2 w-full border px-4 py-2 rounded-xl resize-none" rows={3}></textarea>

            {/* Key People */}
            <div className="md:col-span-2 mt-4">
              <label className="block text-black font-semibold mb-2">Key People</label>
              {keyPeople.map((person, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                  <input
                    type="text"
                    placeholder="Name"
                    value={person.name}
                    onChange={(e) => handleKeyPersonChange(index, 'name', e.target.value)}
                    className="border px-4 py-2 rounded-xl"
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    value={person.phone}
                    onChange={(e) => handleKeyPersonChange(index, 'phone', e.target.value)}
                    className="border px-4 py-2 rounded-xl"
                  />
                  <input
                    type="text"
                    placeholder="Role"
                    value={person.role}
                    onChange={(e) => handleKeyPersonChange(index, 'role', e.target.value)}
                    className="border px-4 py-2 rounded-xl"
                  />
                </div>
              ))}
              {keyPeople.length < 3 && (
                <button
                  type="button"
                  onClick={addKeyPerson}
                  className="mt-2 text-sm text-psgblue underline"
                >
                  + Add another key person
                </button>
              )}
            </div>

            <div className="md:col-span-2 mt-6">
              <button type="submit" className="bg-psgblue text-white px-6 py-2 rounded-xl font-bold">
                Submit
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddClient;
