import React from 'react';

const UpdateCard = ({ update, getPriorityColor }) => (
  <div className="border border-gray-200 rounded-lg p-4">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <h4 className="font-medium text-gray-900">{update.memberName}</h4>
          <span className="text-sm text-gray-500">•</span>
          <span className="text-sm text-blue-600">{update.projectName}</span>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(update.priority)} bg-gray-100`}>
            {update.priority}
          </span>
        </div>
        <p className="text-gray-700 mt-2">{update.update}</p>
      </div>
      <div className="text-right">
        <p className="text-sm text-gray-500">{new Date(update.date).toLocaleDateString()}</p>
      </div>
    </div>
  </div>
);

export default UpdateCard;