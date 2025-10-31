import React from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';

const Profile: React.FC = () => {
    const { user, logout } = useAuth();

    if (!user) {
        return <div>Loading user profile...</div>;
    }
    
    const LogoutIcon = () => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
    );

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
            <Card className="max-w-2xl">
                <div className="p-8">
                    <div className="flex flex-col items-center sm:flex-row sm:items-start space-y-6 sm:space-y-0 sm:space-x-8">
                        <img 
                            src={user.profilePictureUrl} 
                            alt={user.name} 
                            className="h-32 w-32 rounded-full object-cover border-4 border-brand-secondary"
                        />
                        <div className="flex-1 text-center sm:text-left">
                            <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                            <p className="text-md text-brand-accent">{user.role}</p>
                            <div className="mt-6 space-y-4">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Email</p>
                                    <p className="text-lg text-gray-800">{user.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Status</p>
                                    <p className={`text-lg font-semibold ${user.isActive ? 'text-green-600' : 'text-red-600'}`}>
                                        {user.isActive ? 'Active' : 'Inactive'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Member Since</p>
                                    <p className="text-lg text-gray-800">{new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                     <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                            onClick={logout}
                            className="w-full flex items-center justify-center px-4 py-3 bg-red-500 text-white rounded-lg font-semibold shadow-md hover:bg-red-600 transition-colors"
                        >
                            <LogoutIcon />
                            <span className="ml-2">Logout</span>
                        </button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Profile;