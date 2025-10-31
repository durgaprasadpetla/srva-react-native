import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Lead, LeadStatus, Role, User } from '../types';
import AddLeadModal from '../components/leads/AddLeadModal';
import LeadDetailModal from '../components/leads/LeadDetailModal';

const Leads: React.FC = () => {
    const { user } = useAuth();
    const { leads, users, updateLead, addLead, findUserById } = useData();
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All');
    const [expandedUserId, setExpandedUserId] = useState<string | null>(null);

    const getStatusColor = (status: LeadStatus) => {
        const colors: Record<LeadStatus, string> = {
            [LeadStatus.HOT]: 'bg-red-100 text-red-800',
            [LeadStatus.WARM]: 'bg-orange-100 text-orange-800',
            [LeadStatus.COLD]: 'bg-sky-100 text-sky-800',
            [LeadStatus.WON]: 'bg-green-100 text-green-800',
            [LeadStatus.LOST]: 'bg-gray-200 text-gray-700',
            [LeadStatus.PENDING_APPROVAL]: 'bg-indigo-100 text-indigo-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };
    
    // Default view for non-Super Admins
    const filteredLeads = useMemo(() => {
        if (user?.role === Role.SUPER_ADMIN) return []; // Super Admin has a different view
        return leads
            .filter(lead => {
                if (user?.role === Role.EMPLOYEE || user?.role === Role.PARTNER) {
                    return lead.handledBy === user.id || lead.createdBy === user.id;
                }
                return true; // Admins see all leads assigned to them or their team if logic was extended
            })
            .filter(lead => statusFilter === 'All' || lead.status === statusFilter)
            .filter(lead => 
                lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
    }, [leads, user, statusFilter, searchTerm]);

    // Super Admin View: Group users
    const employeesAndAdmins = useMemo(() => 
        users.filter(u => u.isActive && (u.role === Role.EMPLOYEE || u.role === Role.ADMIN)),
    [users]);

    const partners = useMemo(() =>
        users.filter(u => u.isActive && u.role === Role.PARTNER),
    [users]);

    const ChevronIcon: React.FC<{ isExpanded: boolean }> = ({ isExpanded }) => (
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transform transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
    );

    const renderSuperAdminView = () => (
        <div className="space-y-4">
            <UserLeadsGroup title="Employee Leads" userList={employeesAndAdmins} />
            <UserLeadsGroup title="Partner Leads" userList={partners} />
        </div>
    );
    
    const UserLeadsGroup: React.FC<{ title: string; userList: User[] }> = ({ title, userList }) => (
        <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-700 pb-2 border-b">{title}</h2>
            {userList.length > 0 ? userList.map(u => {
                const userLeads = leads.filter(l => l.handledBy === u.id);
                const filteredUserLeads = userLeads.filter(lead => 
                    (statusFilter === 'All' || lead.status === statusFilter) &&
                    (lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                     lead.email.toLowerCase().includes(searchTerm.toLowerCase()))
                );
                const isExpanded = expandedUserId === u.id;
                
                return (
                    <div key={u.id} className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
                       <button 
                           onClick={() => setExpandedUserId(isExpanded ? null : u.id)} 
                           className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-100 transition"
                           aria-expanded={isExpanded}
                       >
                           <div className="flex items-center">
                               <img src={u.profilePictureUrl} alt={u.name} className="h-10 w-10 rounded-full" />
                               <div className="ml-3">
                                   <p className="font-semibold text-gray-800">{u.name}</p>
                                   <p className="text-sm text-gray-500">{filteredUserLeads.length} lead(s)</p>
                               </div>
                           </div>
                           <ChevronIcon isExpanded={isExpanded} />
                       </button>
                       {isExpanded && (
                           <div className="border-t border-gray-200 bg-gray-50/50">
                               {filteredUserLeads.length > 0 ? (
                                   <div className="overflow-x-auto">
                                       <table className="min-w-full">
                                            <thead className="bg-gray-100">
                                                <tr>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {filteredUserLeads.map(lead => (
                                                    <tr key={lead.id} onClick={() => setSelectedLead(lead)} className="hover:bg-gray-50 cursor-pointer">
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                                                            <div className="text-sm text-gray-500">{lead.email}</div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(lead.status)}`}>
                                                                {lead.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">${lead.revenue?.toLocaleString() || 'N/A'}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(lead.createdAt).toLocaleDateString()}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                       </table>
                                   </div>
                               ) : <p className="p-4 text-center text-gray-500">No matching leads found for this user.</p>}
                           </div>
                       )}
                    </div>
                );
            }) : <p className="text-gray-500 px-2">No users found in this category.</p>}
        </section>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h1 className="text-3xl font-bold text-gray-800">Leads Management</h1>
                <button 
                    onClick={() => setAddModalOpen(true)}
                    className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors"
                >
                    Add New Lead
                </button>
            </div>
            
            <div className="p-4 bg-white rounded-xl shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-brand-accent focus:border-brand-accent"
                    />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as LeadStatus | 'All')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-brand-accent focus:border-brand-accent"
                    >
                        <option value="All">All Statuses</option>
                        {Object.values(LeadStatus).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>

            {user?.role === Role.SUPER_ADMIN ? renderSuperAdminView() : (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Handled By</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredLeads.map(lead => (
                                    <tr key={lead.id} onClick={() => setSelectedLead(lead)} className="hover:bg-gray-50 cursor-pointer">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                                            <div className="text-sm text-gray-500">{lead.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(lead.status)}`}>
                                                {lead.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">${lead.revenue?.toLocaleString() || 'N/A'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{findUserById(lead.handledBy)?.name || 'Unassigned'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(lead.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            
            {isAddModalOpen && <AddLeadModal onClose={() => setAddModalOpen(false)} onAddLead={addLead} />}
            {selectedLead && <LeadDetailModal lead={selectedLead} onClose={() => setSelectedLead(null)} onUpdateLead={updateLead} />}
        </div>
    );
};

export default Leads;