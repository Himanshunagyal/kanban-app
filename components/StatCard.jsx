import React from 'react';

const StatCard = ({ title, value, icon: Icon, trend, color = 'blue' }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        {trend && (
          <div className="flex items-center mt-2 text-sm">
            <svg className="w-4 h-4 text-green-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <span className="text-green-600">{trend}</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-lg ${
        color === 'blue' ? 'bg-blue-100' :
        color === 'green' ? 'bg-green-100' :
        color === 'purple' ? 'bg-purple-100' :
        color === 'red' ? 'bg-red-100' : 'bg-orange-100'
      }`}>
        <Icon className={`w-6 h-6 ${
          color === 'blue' ? 'text-blue-600' :
          color === 'green' ? 'text-green-600' :
          color === 'purple' ? 'text-purple-600' :
          color === 'red' ? 'text-red-600' : 'text-orange-600'
        }`} />
      </div>
    </div>
  </div>
);

export default StatCard;