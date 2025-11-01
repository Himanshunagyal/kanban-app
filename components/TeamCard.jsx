// ============================================
// FILE 1: /components/TeamCard.jsx
// ============================================
import React from 'react';
import { Edit, Trash2, Users } from 'lucide-react';

const TeamCard = ({ team, onEdit, onDelete, members }) => {
  const teamMembers = members.filter(m => m.teams?.includes(team._id));
  
  return (
    <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{team.name}</h3>
            <p className="text-sm text-gray-500">{teamMembers.length} members</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit('team', team)}
            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
            title="Edit team"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete('team', team._id)}
            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
            title="Delete team"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Team Members:</p>
          {teamMembers.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {teamMembers.slice(0, 5).map(member => (
                <span
                  key={member._id}
                  className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                >
                  {member.name}
                </span>
              ))}
              {teamMembers.length > 5 && (
                <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-500 rounded-md text-xs">
                  +{teamMembers.length - 5} more
                </span>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">No members assigned</p>
          )}
        </div>

        <div className="pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Created: {new Date(team.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;


const renderContent = () => {
  switch (activeView) {
    case 'admin-panel':
      return <AdminPanelContent />;
    case 'teams':
      return <TeamsContent />;
    case 'daily-updates':
      return <DailyUpdatesContent />;
    case 'my-projects':
      return <MyProjectsContent />;
    case 'team-updates':
      return <TeamUpdatesContent />;
    default:
      return <OverviewContent />;
  }
};




// {modalType === 'team' && (
//   <>
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">Team Name</label>
//       <input
//         type="text"
//         required
//         value={formData.name}
//         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//         className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//         placeholder="Enter team name"
//       />
//     </div>
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">Team Members (Optional)</label>
//       <div className="border border-gray-300 rounded-lg p-3 max-h-40 overflow-y-auto">
//         {members.length === 0 ? (
//           <p className="text-sm text-gray-500">No members available</p>
//         ) : (
//           members.map((member) => (
//             <label key={member._id} className="flex items-center py-1 hover:bg-gray-50 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={(formData.members || []).includes(member._id)}
//                 onChange={() => handleMemberToggle(member._id)}
//                 className="mr-2"
//               />
//               <span className="text-sm">{member.name} - {member.role}</span>
//             </label>
//           ))
//         )}
//       </div>
//     </div>
//   </>
// )}


