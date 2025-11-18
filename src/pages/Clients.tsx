import React, { useEffect, useState } from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';

type Client = {
  _id: string;
  companyName: string;
  email: string;
  contactNumber: string;
  numPolicies: number;
};

const Clients = () => {
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    fetch('http://localhost:5002/api/clients')
      .then((res) => res.json())
      .then((data) => setClients(data))
      .catch((err) => console.error('Failed to fetch clients:', err));
  }, []);

  return (
    <div className="flex font-lato">
      <Sidebar />
      <main className="flex-1 bg-[#F8FAFC] p-8">
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-black">Clients</h2>
            <p className="mt-2 text-lg text-black">
              Manage your insurance clients, view details, and add new clients.
            </p>
          </div>
          <button
            onClick={() => navigate('/add-client')}
            className="mt-4 md:mt-0 bg-psgblue text-white px-4 py-2 rounded-xl font-bold shadow"
          >
            Add Client
          </button>
        </div>

        {/* Search, Filter, Sort Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center mb-6">
          {/* Search Bar */}
          <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search clients..."
              className="w-full outline-none text-black"
            />
          </div>

          {/* Filter Icon */}
          <div className="flex items-center justify-center bg-white px-4 py-2 rounded-xl shadow cursor-pointer">
            <FaFilter className="text-psgblue text-lg" />
            <span className="ml-2 text-black">Filter</span>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow">
            <label htmlFor="sort" className="text-black mr-2">Sort by:</label>
            <select id="sort" className="flex-1 bg-transparent outline-none text-black">
              <option>Name</option>
              <option>Email</option>
              <option>Status</option>
            </select>
          </div>
        </div>

        {/* Clients Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow">
            <thead className="bg-psgblue text-white rounded-xl">
              <tr>
                <th className="text-left px-4 py-3 rounded-tl-xl">Client Name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Phone</th>
                <th className="text-left px-4 py-3">Policies</th>
                <th className="text-left px-4 py-3 rounded-tr-xl">Status</th>
              </tr>
            </thead>
            <tbody>
  {clients.map((client) => (
    <tr
      key={client._id}
      onClick={() => navigate(`/clients/${client._id}`)}
      className="border-t hover:bg-gray-100 cursor-pointer transition"
    >
      <td className="px-4 py-3 text-black">{client.companyName}</td>
      <td className="px-4 py-3 text-black">{client.email}</td>
      <td className="px-4 py-3 text-black">{client.contactNumber}</td>
      <td className="px-4 py-3 text-black">{client.numPolicies || 0}</td>
      <td className="px-4 py-3 text-green-600 font-semibold">Active</td>
    </tr>
  ))}
</tbody>

          </table>
        </div>
      </main>
    </div>
  );
};

export default Clients;
