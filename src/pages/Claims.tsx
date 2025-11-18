import React, { useEffect, useState } from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';

type Claim = {
  _id: string;
  claimNumber: string;
  insurerClaimNumber: string;
  asset: string;
  thirdParty: string;
  status?: string;
};

const Claims = () => {
  const navigate = useNavigate();
  const [claims, setClaims] = useState<Claim[]>([]);

  useEffect(() => {
    fetch('http://localhost:5002/api/claims')
      .then((res) => res.json())
      .then((data) => setClaims(data))
      .catch((err) => console.error('Failed to fetch claims:', err));
  }, []);

  return (
    <div className="flex font-lato">
      <Sidebar />
      <main className="flex-1 bg-[#F8FAFC] p-8">
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-black">My Claims</h2>
            <p className="mt-2 text-lg text-black">
              View and manage all submitted claims here.
            </p>
          </div>
          <button
            onClick={() => navigate('/new-claim')}
            className="mt-4 md:mt-0 bg-psgblue text-white px-4 py-2 rounded-xl font-bold shadow"
          >
            New Claim
          </button>
        </div>

        {/* Search + Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center mb-6">
          <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search claims..."
              className="w-full outline-none text-black"
            />
          </div>
          <div className="flex items-center justify-center bg-white px-4 py-2 rounded-xl shadow cursor-pointer">
            <FaFilter className="text-psgblue text-lg" />
            <span className="ml-2 text-black">Filter</span>
          </div>
          <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow">
            <label htmlFor="sort" className="text-black mr-2">Sort by:</label>
            <select id="sort" className="flex-1 bg-transparent outline-none text-black">
              <option>Claim Number</option>
              <option>Vehicle Reg</option>
              <option>Status</option>
            </select>
          </div>
        </div>

        {/* Claims Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow">
            <thead className="bg-psgblue text-white">
              <tr>
                <th className="text-left px-4 py-3 rounded-tl-xl">Claim Number</th>
                <th className="text-left px-4 py-3">Insurer Claim #</th>
                <th className="text-left px-4 py-3">Vehicle Reg</th>
                <th className="text-left px-4 py-3">Third Party</th>
                <th className="text-left px-4 py-3 rounded-tr-xl">Status</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((claim) => (
                <tr
                  key={claim._id}
                  onClick={() => navigate(`/claims/${claim._id}`)}
                  className="border-t hover:bg-gray-100 cursor-pointer transition"
                >
                  <td className="px-4 py-3 text-black">{claim.claimNumber}</td>
                  <td className="px-4 py-3 text-black">{claim.insurerClaimNumber}</td>
                  <td className="px-4 py-3 text-black">{claim.asset || '—'}</td>
                  <td className="px-4 py-3 text-black">{claim.thirdParty || 'No'}</td>
                  <td className="px-4 py-3 text-green-600 font-semibold">
                    {claim.status || 'Active'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Claims;
