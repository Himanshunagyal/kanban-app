// import React from 'react';
// import { Edit, Trash2 } from 'lucide-react';

// const ProjectCard = ({ project, onEdit, onDelete, getStatusColor }) => (
//   <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
//     <div className="flex items-center justify-between mb-4">
//       <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
//       <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
//         {project.status}
//       </span>
//     </div>
//     <p className="text-gray-600 mb-4">{project.description}</p>
//     <div className="space-y-3">
//       <div>
//         <div className="flex items-center justify-between text-sm mb-1">
//           <span className="text-gray-600">Progress</span>
//           <span className="font-medium">{project.progress}%</span>
//         </div>
//         <div className="w-full bg-gray-200 rounded-full h-2">
//           <div
//             className="bg-blue-600 h-2 rounded-full"
//             style={{ width: `${project.progress}%` }}
//           ></div>
//         </div>
//       </div>
//       <div className="flex items-center justify-between text-sm">
//         <span className="text-gray-600">Team: {project.team?.name || project.team}</span>
//         <span className="text-gray-600">Manager: {project.manager?.name || project.manager}</span>
//       </div>
//       <div className="flex items-center justify-between text-sm">
//         <span className="text-gray-600">Started: {new Date(project.createdAt).toLocaleDateString()}</span>
//         <span className="text-gray-600">Due: {new Date(project.deadline).toLocaleDateString()}</span>
//       </div>
//       <div className="flex items-center justify-end space-x-2">
//         <button
//           onClick={() => onEdit('project',project)}
//           className="p-1 text-gray-400 hover:text-blue-600"
//         >
//           <Edit className="w-4 h-4" />
//         </button>
//         <button
//           onClick={() => onDelete('project', project._id)}
//           className="p-1 text-gray-400 hover:text-red-600"
//         >
//           <Trash2 className="w-4 h-4" />
//         </button>
//       </div>
//     </div>
//   </div>
// );

// export default ProjectCard;



import { Pencil, Trash2 } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function ProjectCard({ project, onEdit, onDelete, getStatusColor }) {
  const { user } = useAuth();

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
          <p className="text-sm text-gray-600">{project.description}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
          {project.status}
        </span>
      </div>
      <div className="mt-3">
        <p className="text-sm text-gray-600">
          Manager: {project.manager?.name || 'N/A'}
        </p>
        <p className="text-sm text-gray-600">
          Deadline: {project.deadline ? new Date(project.deadline).toLocaleDateString() : 'N/A'}
        </p>
        <p className="text-sm text-gray-600">
          Members: {project.members?.map(m => m.name).join(', ') || 'None'}
        </p>
      </div>
      {(user.role === 'admin' || user.role === 'manager') && (
        <div className="mt-4 flex justify-end space-x-2">
          <button
            onClick={() => onEdit('project', project)}
            className="p-2 text-blue-600 hover:text-blue-800"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete('project', project._id)}
            className="p-2 text-red-600 hover:text-red-800"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}