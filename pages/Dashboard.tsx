
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import StatCard from '../components/dashboard/StatCard';
import BannerDisplay from '../components/dashboard/BannerDisplay';
import Card from '../components/common/Card';
import { LeadStatus } from '../types';

const LeadsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const RevenueIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1m0-1V4m0-1-3-3m3 3 3-3m-3 3v1m-3-3H9m3 3h.01M9 12l-3-3m3 3 3-3m-3 3v1m0-1-3 3m3-3 3 3m0 0v1" /></svg>;
const WonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const HotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A8.002 8.002 0 0118 10c0 .863-.134 1.693-.388 2.464M12 12h.01" /></svg>;


const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const { leads } = useData();
    
    const userLeads = leads.filter(lead => lead.handledBy === user?.id || lead.createdBy === user?.id);

    const totalLeads = userLeads.length;
    const totalRevenue = userLeads.filter(l => l.status === LeadStatus.WON).reduce((acc, lead) => acc + (lead.revenue || 0), 0);
    const wonLeads = userLeads.filter(l => l.status === LeadStatus.WON).length;
    const hotLeads = userLeads.filter(l => l.status === LeadStatus.HOT).length;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Welcome back, {user?.name}!</h1>
                <p className="mt-1 text-gray-600">Here's a summary of your activities.</p>
            </div>
            
            <BannerDisplay />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Fix: Removed invalid 'icon' prop from StatCard to match its definition */}
                <StatCard title="Total Leads" value={totalLeads} color="bg-blue-500" />
                <StatCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} color="bg-green-500" />
                <StatCard title="Leads Won" value={wonLeads} color="bg-purple-500" />
                <StatCard title="Hot Leads" value={hotLeads} color="bg-red-500" />
            </div>

            <Card>
                <div className="p-5">
                    <h2 className="text-lg font-semibold text-gray-700">Recent Activity</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lead Name</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Activity</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {userLeads.slice(0, 5).map(lead => (
                                <tr key={lead.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{lead.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lead.status}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lead.activityLog[0]?.note || 'N/A'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default Dashboard;