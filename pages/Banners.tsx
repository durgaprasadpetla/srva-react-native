import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import Card from '../components/common/Card';
import AddBannerModal from '../components/banners/AddBannerModal';
import { Banner as BannerType } from '../types';

const Banners: React.FC = () => {
    const { banners, updateBanner, deleteBanner, addBanner } = useData();
    const [isAddModalOpen, setAddModalOpen] = useState(false);

    const toggleBannerStatus = (banner: BannerType) => {
        updateBanner({ ...banner, isActive: !banner.isActive });
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Manage Banners</h1>
                <button
                    onClick={() => setAddModalOpen(true)}
                    className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors"
                >
                    Add New Banner
                </button>
            </div>
            <p className="text-gray-600">Create, edit, and manage promotional banners for different user roles.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {banners.map(banner => (
                    <Card key={banner.id} className="flex flex-col">
                        <img src={banner.imageUrl} alt={banner.title} className="w-full h-40 object-cover" />
                        <div className="p-4 flex-1 flex flex-col">
                            <h2 className="text-lg font-semibold text-gray-800">{banner.title}</h2>
                            <p className="text-sm text-gray-500 mt-1">Visible to: {banner.forRoles.join(', ')}</p>
                            <div className="mt-auto pt-4 flex items-center justify-between">
                                <button 
                                    onClick={() => toggleBannerStatus(banner)}
                                    className={`px-3 py-1 text-sm rounded-full font-semibold ${banner.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-800'}`}
                                >
                                    {banner.isActive ? 'Active' : 'Inactive'}
                                </button>
                                <div className="space-x-2">
                                    <button className="text-sm text-brand-accent hover:text-brand-primary">Edit</button>
                                    <button onClick={() => deleteBanner(banner.id)} className="text-sm text-red-500 hover:text-red-700">Delete</button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {isAddModalOpen && (
                <AddBannerModal
                    onClose={() => setAddModalOpen(false)}
                    onAddBanner={addBanner}
                />
            )}
        </div>
    );
};

export default Banners;
