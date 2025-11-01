import React from 'react';
import { Building2, LogOut } from 'lucide-react';

const Sidebar = ({ userRole, activeView, setActiveView, roleViews, logout }) => (
  <div className="w-64 bg-white shadow-md h-screen p-4">
    <div className="flex items-center mb-8">
      <Building2 className="w-8 h-8 text-blue-600" />
      <span className="ml-2 text-xl font-bold text-gray-900">ProjectHub</span>
    </div>
    <nav className="space-y-2">
      {roleViews[userRole].map((view) => (
        <button
          key={view}
          onClick={() => setActiveView(view)}
          className={`w-full text-left px-4 py-2 text-sm font-medium rounded-md capitalize ${
            activeView === view ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          {view.replace('-', ' ')}
        </button>
      ))}
    </nav>
    <button
      onClick={logout}
      className="w-full flex items-center px-4 py-2 text-gray-600 hover:bg-gray-100 mt-4"
    >
      <LogOut className="w-4 h-4 mr-2" />
      Logout
    </button>
  </div>
);

export default Sidebar;