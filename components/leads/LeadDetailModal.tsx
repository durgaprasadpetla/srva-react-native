import React, { useState } from 'react';
import { Lead, LeadStatus, Role, Activity } from '../../types';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

interface LeadDetailModalProps {
    lead: Lead;
    onClose: () => void;
    onUpdateLead: (updatedLead: Lead) => void;
}

const LeadDetailModal: React.FC<LeadDetailModalProps> = ({ lead, onClose, onUpdateLead }) => {
    const { user } = useAuth();
    const { findUserById } = useData();
    const [status, setStatus] = useState<LeadStatus>(lead.status);
    const [notes, setNotes] = useState(lead.notes);
    const [newActivityNote, setNewActivityNote] = useState('');
    
    const canEdit = user?.role === Role.SUPER_ADMIN || user?.role === Role.ADMIN || user?.id === lead.handledBy;

    const handleSaveChanges = () => {
        const updatedLead: Lead = {
            ...lead,
            status,
            notes,
        };
        onUpdateLead(updatedLead);
        // Do not close on save, allow further edits or activity logging
    };
    
    const handleAddActivity = () => {
        if (!newActivityNote.trim() || !user) return;
        const newActivity: Activity = {
            date: new Date().toISOString().split('T')[0],
            note: `${newActivityNote} - by ${user.name}`
        };
        const updatedLead: Lead = {
            ...lead,
            activityLog: [newActivity, ...lead.activityLog],
        };
        onUpdateLead(updatedLead);
        setNewActivityNote('');
    };
    
    const getStatusColor = (status: LeadStatus) => {
        switch (status) {
            case LeadStatus.HOT: return 'border-red-500';
            case LeadStatus.WARM: return 'border-orange-500';
            case LeadStatus.COLD: return 'border-sky-500';
            case LeadStatus.WON: return 'border-green-500';
            case LeadStatus.PENDING_APPROVAL: return 'border-indigo-500';
            case LeadStatus.LOST: return 'border-gray-400';
            default: return 'border-gray-300';
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{lead.name}</h2>
                        <p className="text-sm text-gray-500">Created on {new Date(lead.createdAt).toLocaleDateString()}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Column - Details */}
                    <div className="md:col-span-2 space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-600">Status</label>
                            <select value={status} onChange={e => setStatus(e.target.value as LeadStatus)} disabled={!canEdit} className={`mt-1 block w-full p-2 border-2 rounded-md ${getStatusColor(status)} focus:outline-none focus:ring-brand-accent focus:border-brand-accent`}>
                                {Object.values(LeadStatus).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                         <div>
                            <label className="text-sm font-medium text-gray-600">Notes</label>
                            <textarea value={notes} onChange={e => setNotes(e.target.value)} disabled={!canEdit} rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"></textarea>
                        </div>
                        {canEdit && <button onClick={handleSaveChanges} className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors">Save Changes</button>}
                        
                        {/* Activity Log */}
                        <div className="pt-4">
                             <h3 className="text-lg font-semibold text-gray-700 mb-2">Activity Log</h3>
                             <div className="space-y-3 max-h-60 overflow-y-auto border p-3 rounded-md">
                                {lead.activityLog.map((activity, index) => (
                                    <div key={index} className="text-sm">
                                        <p className="font-semibold text-gray-800">{activity.note}</p>
                                        <p className="text-xs text-gray-500">{new Date(activity.date).toLocaleDateString()}</p>
                                    </div>
                                ))}
                            </div>
                            {canEdit && (
                                <div className="mt-4">
                                    <textarea value={newActivityNote} onChange={e => setNewActivityNote(e.target.value)} placeholder="Add a new activity note..." rows={2} className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"></textarea>
                                    <button onClick={handleAddActivity} className="mt-2 px-4 py-2 bg-brand-secondary text-white rounded-lg font-semibold shadow-md hover:bg-opacity-90 transition-colors">Add Note</button>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    {/* Right Column - Info */}
                    <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Lead Information</h3>
                        <div>
                            <p className="text-xs text-gray-500">Email</p>
                            <p className="font-medium text-gray-800">{lead.email}</p>
                        </div>
                         <div>
                            <p className="text-xs text-gray-500">Phone</p>
                            <p className="font-medium text-gray-800">{lead.phone}</p>
                        </div>
                         <div>
                            <p className="text-xs text-gray-500">Potential Revenue</p>
                            <p className="font-medium text-gray-800">${lead.revenue?.toLocaleString() || 'N/A'}</p>
                        </div>
                         <div>
                            <p className="text-xs text-gray-500">Created By</p>
                            <p className="font-medium text-gray-800">{findUserById(lead.createdBy)?.name || 'Unknown'}</p>
                        </div>
                         <div>
                            <p className="text-xs text-gray-500">Handled By</p>
                            <p className="font-medium text-gray-800">{findUserById(lead.handledBy)?.name || 'Unassigned'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeadDetailModal;