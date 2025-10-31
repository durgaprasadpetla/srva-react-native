
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { User, Role } from '../types';
import { useAuth } from '../context/AuthContext';
import AddUserModal from '../components/users/AddUserModal';

const Users: React.FC = () => {
    const { users, updateUser, addUser } = useData();
    const { user: currentUser } = useAuth();
    const [isAddModalOpen, setAddModalOpen] = useState(false);

    const toggleUserStatus = (user: User) => {
        updateUser({ ...user, isActive: !user.isActive });
    };

    const canManageUsers = currentUser?.role === Role.SUPER_ADMIN || currentUser?.role === Role.ADMIN;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
                 {canManageUsers && (
                    <button 
                        onClick={() => setAddModalOpen(true)}
                        className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors"
                    >
                        Add New User
                    </button>
                )}
            </div>
            <p className="text-gray-600">View, manage, and create user accounts.</p>
            
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined On</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <img className="h-10 w-10 rounded-full" src={user.profilePictureUrl} alt={user.name} />
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                                <div className="text-sm text-gray-500">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        {canManageUsers && (
                                            <button onClick={() => toggleUserStatus(user)} className="text-brand-accent hover:text-brand-primary">
                                                {user.isActive ? 'Deactivate' : 'Activate'}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {isAddModalOpen && (
                <AddUserModal
                    onClose={() => setAddModalOpen(false)}
                    onAddUser={addUser}
                />
            )}
        </div>
    );
};

export default Users;