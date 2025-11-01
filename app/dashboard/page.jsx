'use client';

import React, { useState, useEffect } from 'react';
import { fetchUsers, fetchProjects, fetchTeams, fetchDailyUpdates, createProject, updateProject, deleteProject, createUser, updateUser, deleteUser, createDailyUpdate, createTeam, updateTeam, deleteTeam } from '/lib/api';
import { useAuth } from '@/lib/auth-context';
import Sidebar from '@/components/Sidebar';
import StatCard from '@/components/StatCard';
import Modal from '@/components/Modal';
import ProjectCard from '@/components/ProjectCard';
import UpdateCard from '@/components/UpdateCard';
import MemberCard from '@/components/MemberCard';
import TeamCard from '@/components/TeamCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import { Users, FolderOpen, CheckSquare, MessageSquare, Plus, Search, Bell, Building2, Shield, Target, User, UserPlus, Activity, LogOut, Menu, X } from 'lucide-react';

const Dashboard = () => {
  const { user, token, logout } = useAuth();

  const [activeView, setActiveView] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState({
    users: [],
    projects: [],
    teams: [],
    dailyUpdates: [],
  });

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    teamId: '',
    deadline: '',
    managerId: '',
    members: [],
    role: 'member',
    email: '',
    updateText: '',
    priority: 'medium',
  });

  useEffect(() => {
    const loadData = async () => {
      if (!token || !user) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const [users, projects, teams, dailyUpdates] = await Promise.all([
          fetchUsers(token),
          fetchProjects(token),
          fetchTeams(token),
          fetchDailyUpdates(token),
        ]);
        setDashboardData({ users, projects, teams, dailyUpdates });
        setError(null);
      } catch (err) {
        console.error('API Error:', err.message, err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [token, user]);

  const roleViews = {
    admin: ['overview', 'admin-panel', 'projects', 'teams', 'members', 'reports'],
    manager: ['overview', 'projects', 'tasks', 'team-updates', 'reports'],
    member: ['overview', 'my-projects', 'daily-updates', 'tasks'],
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      active: 'bg-blue-100 text-blue-800',
      overdue: 'bg-red-100 text-red-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      todo: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-red-600',
      medium: 'text-yellow-600',
      low: 'text-green-600',
    };
    return colors[priority] || 'text-gray-600';
  };

  const getCurrentUserProjects = () => {
    if (user?.role === 'member') {
      return dashboardData.projects.filter((project) =>
        project.members?.some(member => member._id === user._id)
      );
    }
    return dashboardData.projects;
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    if (item) {
      setFormData({
        name: item.name || '',
        description: item.description || '',
        teamId: item.team?._id || item.team || '',
        deadline: item.deadline ? new Date(item.deadline).toISOString().split('T')[0] : '',
        managerId: item.manager?._id || item.manager || '',
        members: item.members?.map(m => m._id || m) || [],
        role: item.role || 'member',
        email: item.email || '',
        updateText: item.update || '',
        priority: item.priority || 'medium',
      });
    } else {
      setFormData({
        name: '',
        description: '',
        teamId: '',
        deadline: '',
        managerId: '',
        members: [],
        role: 'member',
        email: '',
        updateText: '',
        priority: 'medium',
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({
      name: '',
      description: '',
      teamId: '',
      deadline: '',
      managerId: '',
      members: [],
      role: 'member',
      email: '',
      updateText: '',
      priority: 'medium',
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === 'project') {
        const projectData = {
          name: formData.name,
          description: formData.description,
          team: formData.teamId || null,
          deadline: formData.deadline,
          manager: formData.managerId,
          members: formData.members || [],
        };
        if (editingItem) {
          const updatedProject = await updateProject(token, editingItem._id, { 
            _id: editingItem._id, 
            ...projectData 
          });
          setDashboardData((prev) => ({
            ...prev,
            projects: prev.projects.map((p) =>
              p._id === editingItem._id ? updatedProject : p
            ),
          }));
        } else {
          const newProject = await createProject(token, projectData);
          setDashboardData((prev) => ({
            ...prev,
            projects: [...prev.projects, newProject],
          }));
        }
      } else if (modalType === 'member') {
        const userData = {
          name: formData.name,
          email: formData.email,
          role: formData.role,
          teams: formData.teamId ? [formData.teamId] : [],
        };
        if (editingItem) {
          const updatedUser = await updateUser(token, editingItem._id, userData);
          setDashboardData((prev) => ({
            ...prev,
            users: prev.users.map((u) =>
              u._id === editingItem._id ? updatedUser : u
            ),
          }));
        } else {
          const newUser = await createUser(token, userData);
          setDashboardData((prev) => ({
            ...prev,
            users: [...prev.users, newUser],
          }));
        }
      } else if (modalType === 'update') {
        const updateData = {
          project: formData.teamId,
          content: formData.updateText,
          priority: formData.priority,
          user: user._id,
          date: new Date().toISOString(),
        };
        const newUpdate = await createDailyUpdate(token, updateData);
        setDashboardData((prev) => ({
          ...prev,
          dailyUpdates: [newUpdate, ...prev.dailyUpdates],
        }));
      } else if (modalType === 'team') {
        const teamData = {
          name: formData.name,
          members: formData.members || [],
        };
        if (editingItem) {
          const updatedTeam = await updateTeam(token, editingItem._id, {
            _id: editingItem._id,
            ...teamData
          });
          setDashboardData((prev) => ({
            ...prev,
            teams: prev.teams.map((t) =>
              t._id === editingItem._id ? updatedTeam : t
            ),
          }));
        } else {
          const newTeam = await createTeam(token, teamData);
          setDashboardData((prev) => ({
            ...prev,
            teams: [...prev.teams, newTeam],
          }));
        }
      }
      closeModal();
    } catch (err) {
      console.error('Form Submit Error:', err.message, err);
      setError(err.message);
    }
  };

  const deleteItem = async (type, id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        if (type === 'project') {
          await deleteProject(token, id);
          setDashboardData((prev) => ({
            ...prev,
            projects: prev.projects.filter((p) => p._id !== id),
          }));
        } else if (type === 'member') {
          await deleteUser(token, id);
          setDashboardData((prev) => ({
            ...prev,
            users: prev.users.filter((u) => u._id !== id),
          }));
        } else if (type === 'team') {
          await deleteTeam(token, id);
          setDashboardData((prev) => ({
            ...prev,
            teams: prev.teams.filter((t) => t._id !== id),
          }));
        }
      } catch (err) {
        console.error('Delete Error:', err.message, err);
        setError(err.message);
      }
    }
  };

  const AdminPanelContent = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Admin Panel</h2>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            onClick={() => openModal('project')}
            className="flex items-center justify-center px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </button>
          <button
            onClick={() => openModal('member')}
            className="flex items-center justify-center px-4 py-2 text-sm sm:text-base bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Add Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        <StatCard
          title="Total Projects"
          value={dashboardData.projects.length}
          icon={FolderOpen}
          color="blue"
        />
        <StatCard
          title="Team Members"
          value={dashboardData.users.length}
          icon={Users}
          color="green"
        />
        <StatCard
          title="Active Teams"
          value={dashboardData.teams.length}
          icon={Building2}
          color="purple"
        />
        <StatCard
          title="Daily Updates"
          value={dashboardData.dailyUpdates.length}
          icon={MessageSquare}
          color="orange"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 sm:p-6 border-b border-gray-100">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900">Project Management</h3>
        </div>
        <div className="p-4 sm:p-6">
          <div className="space-y-4">
            {dashboardData.projects
              .filter((project) =>
                project.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onEdit={openModal}
                  onDelete={deleteItem}
                  getStatusColor={getStatusColor}
                />
              ))}
            {dashboardData.projects.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <FolderOpen className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm sm:text-base">No projects available</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 sm:p-6 border-b border-gray-100">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900">Team Members</h3>
        </div>
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dashboardData.users
              .filter((member) =>
                member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                member.email.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((member) => (
                <MemberCard
                  key={member._id}
                  member={member}
                  teams={dashboardData.teams}
                  onEdit={openModal}
                  onDelete={deleteItem}
                />
              ))}
            {dashboardData.users.length === 0 && (
              <div className="col-span-full text-center py-8 text-gray-500">
                <Users className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm sm:text-base">No team members available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const TeamsContent = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Teams</h2>
        {user.role === 'admin' && (
          <button
            onClick={() => openModal('team')}
            className="flex items-center justify-center px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Team
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {dashboardData.teams
          .filter((team) =>
            team.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((team) => (
            <TeamCard
              key={team._id}
              team={team}
              members={dashboardData.users}
              onEdit={openModal}
              onDelete={deleteItem}
            />
          ))}
        {dashboardData.teams.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            <Building2 className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 opacity-50" />
            <p className="text-base sm:text-lg font-medium mb-2">No teams yet</p>
            <p className="text-xs sm:text-sm">Create your first team to get started</p>
          </div>
        )}
      </div>
    </div>
  );

  const DailyUpdatesContent = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Daily Updates</h2>
        <button
          onClick={() => openModal('update')}
          className="flex items-center justify-center px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Update
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">My Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {getCurrentUserProjects()
            .filter((project) =>
              project.name.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onEdit={user.role === 'admin' || user.role === 'manager' ? openModal : undefined}
                onDelete={user.role === 'admin' || user.role === 'manager' ? deleteItem : undefined}
                getStatusColor={getStatusColor}
              />
            ))}
          {getCurrentUserProjects().length === 0 && (
            <div className="col-span-full text-center py-8 text-gray-500">
              <FolderOpen className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm sm:text-base">No projects assigned</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 sm:p-6 border-b border-gray-100">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900">Recent Updates</h3>
        </div>
        <div className="p-4 sm:p-6">
          <div className="space-y-4">
            {dashboardData.dailyUpdates
              .filter((update) =>
                user.role === 'admin' ||
                user.role === 'manager' ||
                update.memberId === user._id
              )
              .filter((update) =>
                update.update.toLowerCase().includes(searchQuery.toLowerCase()) ||
                update.projectName.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((update) => (
                <UpdateCard
                  key={update._id}
                  update={update}
                  getPriorityColor={getPriorityColor}
                />
              ))}
            {dashboardData.dailyUpdates.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <MessageSquare className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm sm:text-base">No team updates yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const MyProjectsContent = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">My Projects</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {getCurrentUserProjects()
          .filter((project) =>
            project.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onEdit={user.role === 'admin' || user.role === 'manager' ? openModal : undefined}
              onDelete={user.role === 'admin' || user.role === 'manager' ? deleteItem : undefined}
              getStatusColor={getStatusColor}
            />
          ))}
        {getCurrentUserProjects().length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-500">
            <FolderOpen className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm sm:text-base">No projects assigned</p>
          </div>
        )}
      </div>
    </div>
  );

  const TeamUpdatesContent = () => {
    const teamUpdates = dashboardData.dailyUpdates.filter((update) => {
      const member = dashboardData.users.find((m) => m._id === update.memberId);
      return member?.teamId === user?.teamId;
    });

    return (
      <div className="space-y-4 sm:space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Team Updates</h2>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-4 sm:p-6 border-b border-gray-100">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">
              {dashboardData.teams.find((t) => t._id === user?.teamId)?.name || 'Team'} Updates
            </h3>
          </div>
          <div className="p-4 sm:p-6">
            <div className="space-y-4">
              {teamUpdates
                .filter((update) =>
                  update.update.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  update.projectName.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((update) => (
                  <UpdateCard
                    key={update._id}
                    update={update}
                    getPriorityColor={getPriorityColor}
                  />
                ))}
              {teamUpdates.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <MessageSquare className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm sm:text-base">No team updates yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const OverviewContent = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        <StatCard
          title="Total Projects"
          value={user.role === 'member' ? getCurrentUserProjects().length : dashboardData.projects.length}
          icon={FolderOpen}
          trend="+12% from last month"
          color="blue"
        />
        <StatCard
          title="Active Tasks"
          value={dashboardData.projects.reduce((acc, p) => acc + (p.tasks?.length || 0), 0)}
          icon={CheckSquare}
          trend="+8% from last month"
          color="green"
        />
        <StatCard
          title="Team Members"
          value={
            user.role === 'member'
              ? dashboardData.users.filter((u) => u.teamId === user?.teamId).length
              : dashboardData.users.length
          }
          icon={Users}
          trend="+3 new members"
          color="purple"
        />
        <StatCard
          title="Daily Updates"
          value={
            dashboardData.dailyUpdates.filter((u) =>
              user.role === 'member' ? u.memberId === user._id : true
            ).length
          }
          icon={MessageSquare}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-4 sm:p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                {user.role === 'member' ? 'My Projects' : 'Recent Projects'}
              </h3>
              <button className="text-blue-600 hover:text-blue-700 text-xs sm:text-sm font-medium">
                View All
              </button>
            </div>
          </div>
          <div className="p-4 sm:p-6">
            <div className="space-y-4">
              {(user.role === 'member' ? getCurrentUserProjects() : dashboardData.projects)
                .filter((project) =>
                  project.name.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((project) => (
                  <ProjectCard
                    key={project._id}
                    project={project}
                    onEdit={openModal}
                    onDelete={deleteItem}
                    getStatusColor={getStatusColor}
                  />
                ))}
              {(user.role === 'member' ? getCurrentUserProjects() : dashboardData.projects).length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <FolderOpen className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm sm:text-base">No projects available</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-4 sm:p-6 border-b border-gray-100">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-4 sm:p-6 space-y-3">
            {user.role === 'admin' && (
              <>
                <button
                  onClick={() => openModal('project')}
                  className="w-full flex items-center justify-center px-4 py-3 text-sm sm:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Project
                </button>
                <button
                  onClick={() => openModal('member')}
                  className="w-full flex items-center justify-center px-4 py-3 text-sm sm:text-base border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Invite Team Member
                </button>
              </>
            )}
            {(user.role === 'member' || user.role === 'manager') && (
              <button
                onClick={() => openModal('update')}
                className="w-full flex items-center justify-center px-4 py-3 text-sm sm:text-base bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Add Daily Update
              </button>
            )}
            <button className="w-full flex items-center justify-center px-4 py-3 text-sm sm:text-base border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export Report
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 text-sm sm:text-base border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Schedule Meeting
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 sm:p-6 border-b border-gray-100">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900">
            {user.role === 'member' ? 'My Recent Updates' : 'Recent Team Activity'}
          </h3>
        </div>
        <div className="p-4 sm:p-6">
          <div className="space-y-4">
            {dashboardData.dailyUpdates
              .filter((update) => {
                if (user.role === 'member') return update.user === user._id;
                if (user.role === 'manager') {
                  const member = dashboardData.users.find((m) => m._id === update.user);
                  return member?.teamId === user?.teamId;
                }
                return true;
              })
              .filter((update) => {
                const content = update?.content ?? '';
                const projectName = update?.project?.name ?? '';
                const query = searchQuery?.toLowerCase() ?? '';
                return (
                  content.toLowerCase().includes(query) ||
                  projectName.toLowerCase().includes(query)
                );
              })
              .slice(0, 5)
              .map((update) => (
                <UpdateCard
                  key={update._id}
                  update={update}
                  getPriorityColor={getPriorityColor}
                />
              ))}
            {dashboardData.dailyUpdates.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Activity className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm sm:text-base">No recent activity</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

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

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <p className="text-sm sm:text-base text-gray-600">Please log in to access the dashboard.</p>
      </div>
    );
  }

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed lg:static inset-y-0 left-0 z-50 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <Sidebar
          userRole={user?.role}
          activeView={activeView}
          setActiveView={(view) => {
            setActiveView(view);
            setSidebarOpen(false);
          }}
          roleViews={roleViews}
          logout={logout}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14 sm:h-16">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                <Menu className="w-6 h-6" />
              </button>

              <div className="flex items-center">
                <Building2 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
                <span className="ml-2 text-lg sm:text-xl font-bold text-gray-900">ProjectHub</span>
              </div>

              <div className="flex items-center space-x-2 sm:space-x-4">
                {/* Search - Hidden on mobile */}
                <div className="hidden md:block relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-48 lg:w-64"
                  />
                </div>

                {/* Notifications */}
                <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                </button>

                {/* User Profile - Hidden on small mobile */}
                <div className="hidden sm:flex items-center space-x-2 sm:space-x-3">
                  <img
                    src={user.avatar || 'https://via.placeholder.com/32'}
                    alt="Avatar"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full"
                  />
                  <div className="hidden md:block text-sm">
                    <p className="font-medium text-gray-900 truncate max-w-[100px]">{user.name}</p>
                    <p className="text-gray-600 flex items-center text-xs">
                      {user.role === 'admin' && <Shield className="w-3 h-3 mr-1" />}
                      {user.role === 'manager' && <Target className="w-3 h-3 mr-1" />}
                      {user.role === 'member' && <User className="w-3 h-3 mr-1" />}
                      {user.role}
                    </p>
                  </div>
                </div>

                {/* Logout Button */}
                <button 
                  onClick={logout} 
                  className="p-2 text-gray-400 hover:text-gray-600"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile Search Bar */}
            <div className="md:hidden pb-3">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
            <main>{renderContent()}</main>
          </div>
        </div>

        {/* Modal */}
        <Modal
          show={showModal}
          closeModal={closeModal}
          modalType={modalType}
          editingItem={editingItem}
          formData={formData}
          setFormData={setFormData}
          handleFormSubmit={handleFormSubmit}
          teams={dashboardData.teams}
          members={dashboardData.users}
          projects={getCurrentUserProjects()}
        />
      </div>
    </div>
  );
};

export default Dashboard;