// src/components/Sidebar.tsx
import { Link, useLocation } from 'react-router-dom';
import { useAuthenticator } from '@aws-amplify/ui-react';
import {
  FaTachometerAlt,
  FaClipboardList,
  FaPlusSquare,
  FaShieldAlt,
  FaUserFriends
} from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();
  const { user, signOut } = useAuthenticator();

  const tabs = [
    { name: 'Dashboard', icon: <FaTachometerAlt />, path: '/' },
    { name: 'My Claims', icon: <FaClipboardList />, path: '/claims' },
    { name: 'New Claim', icon: <FaPlusSquare />, path: '/new-claim' },
    { name: 'My Policies', icon: <FaShieldAlt />, path: '/policies' },
    { name: 'Clients', icon: <FaUserFriends />, path: '/clients' },
  ];

  // Get user's email or username for display
  const userDisplayName = user?.signInDetails?.loginId || user?.username || 'User';

  return (
    <div className="w-64 bg-white h-screen p-4 flex flex-col justify-between">
      <div>
        <div className="flex justify-center mb-10">
          <img src="/PsgLogo.png" alt="Company Logo" className="w-36" />
        </div>
        <ul className="space-y-2">
          {tabs.map((tab, index) => {
            const isActive = location.pathname === tab.path;
            return (
              <li key={index}>
                <Link
                  to={tab.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer transition-colors ${
                    isActive ? 'bg-psgblue text-white' : 'text-black hover:text-psgblue'
                  }`}
                >
                  {tab.icon}
                  {tab.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="text-sm text-black border-t pt-4">
        <p>{userDisplayName}</p>
        <button 
          onClick={signOut}
          className="text-red-600 mt-2 hover:text-red-800 transition-colors"
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
