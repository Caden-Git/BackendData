import { useState } from 'react';
import { useAuthenticator } from '@aws-amplify/ui-react';
import Sidebar from '../components/Sidebar';
import { FaFileAlt, FaCheckCircle, FaHourglassHalf } from 'react-icons/fa';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import RegisterClaimOverlay from './RegisterClaimOverlay'; // ✅ FIXED path

const dummyStatusData = [
  { name: 'Approved', value: 12 },
  { name: 'Pending', value: 8 },
  { name: 'Rejected', value: 4 },
];

const dummyAmountData = [
  { name: 'Week 1', amount: 5000 },
  { name: 'Week 2', amount: 3000 },
  { name: 'Week 3', amount: 4500 },
  { name: 'Week 4', amount: 7000 },
];

const Dashboard = () => {
  const [showOverlay, setShowOverlay] = useState(false);
  const { user } = useAuthenticator();
  
  // Get user's email or username for display
  const userName = user?.signInDetails?.loginId || user?.username || 'User';

  return (
    <div className="flex font-lato relative">
      <Sidebar />
      <main className="flex-1 bg-[#F8FAFC] p-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-black">Insurance Claims Dashboard</h2>
            <p className="mt-2 text-lg text-black">
              Welcome back, <strong>{userName}</strong>. Here is a summary of your active claims.
            </p>
          </div>
          <button
            onClick={() => setShowOverlay(true)}
            className="bg-psgblue text-white px-4 py-2 rounded-xl font-bold shadow"
          >
            New Claim
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <div className="bg-white rounded-xl p-6 shadow text-center">
            <FaFileAlt className="text-3xl text-black mx-auto mb-2" />
            <div className="text-2xl font-bold text-black">0</div>
            <div className="text-sm text-gray-600">Total Claims</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow text-center">
            <FaCheckCircle className="text-3xl text-black mx-auto mb-2" />
            <div className="text-2xl font-bold text-black">0</div>
            <div className="text-sm text-gray-600">Approved</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow text-center">
            <FaHourglassHalf className="text-3xl text-black mx-auto mb-2" />
            <div className="text-2xl font-bold text-black">0</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          <div className="bg-white rounded-xl shadow p-6">
            <h4 className="text-lg font-semibold mb-4 text-black">Claims Status Overview</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dummyStatusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#00afef" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h4 className="text-lg font-semibold mb-4 text-black">Claims Amount This Month</h4>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={dummyAmountData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#00afef" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-black">Recent Claims</h3>
            <button className="text-psgblue font-bold">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-xl shadow">
              <thead className="bg-psgblue text-white rounded-xl">
                <tr>
                  <th className="text-left px-4 py-3 rounded-tl-xl">Claim ID</th>
                  <th className="text-left px-4 py-3">Type</th>
                  <th className="text-left px-4 py-3">Date Registered</th>
                  <th className="text-left px-4 py-3">Amount</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3 rounded-tr-xl">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={6} className="text-center py-6 text-gray-600 rounded-b-xl">
                    No recent claims found.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* ✅ Overlay Modal Component */}
      {showOverlay && <RegisterClaimOverlay onClose={() => setShowOverlay(false)} />}
    </div>
  );
};

export default Dashboard;
