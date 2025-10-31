
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';

const BannerDisplay: React.FC = () => {
    const { user } = useAuth();
    const { banners } = useData();

    if (!user) return null;

    const relevantBanners = banners.filter(banner => 
        banner.isActive && banner.forRoles.includes(user.role)
    );

    if (relevantBanners.length === 0) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relevantBanners.map(banner => (
                <div key={banner.id} className="relative rounded-xl overflow-hidden shadow-lg">
                    <img src={banner.imageUrl} alt={banner.title} className="w-full h-40 object-cover"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-6 flex flex-col justify-end">
                        <h3 className="text-white text-xl font-bold">{banner.title}</h3>
                        <Link to={banner.ctaLink} className="mt-2 text-sm font-semibold text-white bg-brand-secondary px-3 py-1 rounded-full self-start hover:bg-opacity-80 transition">
                            Learn More
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default BannerDisplay;
