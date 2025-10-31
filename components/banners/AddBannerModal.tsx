import React, { useState } from 'react';
import { Banner, Role } from '../../types';

interface AddBannerModalProps {
  onClose: () => void;
  onAddBanner: (newBanner: Banner) => void;
}

const AddBannerModal: React.FC<AddBannerModalProps> = ({ onClose, onAddBanner }) => {
    const [title, setTitle] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [ctaLink, setCtaLink] = useState('');
    const [selectedRoles, setSelectedRoles] = useState<Role[]>([]);
    const [error, setError] = useState('');

    const handleRoleChange = (role: Role) => {
        setSelectedRoles(prev => 
            prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !imageUrl || !ctaLink || selectedRoles.length === 0) {
            setError('Please fill out all fields and select at least one role.');
            return;
        }
        
        const newBanner: Banner = {
            id: `banner-${new Date().getTime()}`,
            title,
            imageUrl,
            ctaLink,
            isActive: true,
            forRoles: selectedRoles
        };
        
        onAddBanner(newBanner);
        onClose();
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-xl shadow-2xl w-full max-w-lg"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800">Add New Banner</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Banner Title</label>
                        <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
                    </div>
                    <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">Image URL</label>
                        <input type="text" id="imageUrl" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
                    </div>
                    <div>
                        <label htmlFor="ctaLink" className="block text-sm font-medium text-gray-700">CTA Link</label>
                        <input type="text" id="ctaLink" value={ctaLink} onChange={e => setCtaLink(e.target.value)} required placeholder="e.g., /tutorials" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Visible To Roles</label>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                            {Object.values(Role).map(role => (
                                <div key={role} className="flex items-center">
                                    <input 
                                        id={`role-${role}`}
                                        type="checkbox"
                                        checked={selectedRoles.includes(role)}
                                        onChange={() => handleRoleChange(role)}
                                        className="h-4 w-4 text-brand-primary border-gray-300 rounded focus:ring-brand-accent"
                                    />
                                    <label htmlFor={`role-${role}`} className="ml-2 block text-sm text-gray-900">{role}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <div className="flex justify-end pt-2 space-x-2">
                         <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors">
                            Add Banner
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBannerModal;
