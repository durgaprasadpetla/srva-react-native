
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Role } from '../types';
import Card from '../components/common/Card';
import AddTutorialModal from '../components/tutorials/AddTutorialModal';

const Tutorials: React.FC = () => {
    const { user } = useAuth();
    const { tutorials, addTutorial } = useData();
    const [isAddModalOpen, setAddModalOpen] = useState(false);

    const relevantTutorials = tutorials.filter(tut => user && tut.forRoles.includes(user.role));

    const canAddTutorials = user?.role === Role.SUPER_ADMIN;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Tutorials</h1>
                {canAddTutorials && (
                    <button
                        onClick={() => setAddModalOpen(true)}
                        className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold shadow-md hover:bg-brand-primary-dark transition-colors"
                    >
                        Add New Tutorial
                    </button>
                )}
            </div>
            <p className="text-gray-600">Watch these videos to learn more about using the platform.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relevantTutorials.map(tutorial => (
                    <Card key={tutorial.id}>
                        <div className="aspect-w-16 aspect-h-9 bg-black rounded-t-xl">
                            <iframe 
                                src={tutorial.videoUrl} 
                                title={tutorial.title} 
                                frameBorder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen
                                className="w-full h-full rounded-t-xl"
                            ></iframe>
                        </div>
                        <div className="p-4">
                            <h2 className="text-lg font-semibold text-gray-800">{tutorial.title}</h2>
                            <p className="text-sm text-gray-500 mt-1">{tutorial.description}</p>
                        </div>
                    </Card>
                ))}
            </div>

            {isAddModalOpen && (
                <AddTutorialModal 
                    onClose={() => setAddModalOpen(false)}
                    onAddTutorial={addTutorial}
                />
            )}
        </div>
    );
};

export default Tutorials;
