import React from 'react';
import { ScrollView, Text, View, FlatList, ScrollViewProps, ViewProps, TextProps, FlatListProps } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import StatCard from '../components/dashboard/StatCard';
import BannerDisplay from '../components/dashboard/BannerDisplay';
import Card from '../components/common/Card';
import { Lead, LeadStatus } from '../types';

// Fix: Add type definitions to allow className prop for NativeWind and prevent TypeScript errors.
const StyledScrollView = ScrollView as React.ComponentType<ScrollViewProps & { className?: string }>;
const StyledView = View as React.ComponentType<ViewProps & { className?: string }>;
const StyledText = Text as React.ComponentType<TextProps & { className?: string }>;
const StyledFlatList = FlatList as new <T>() => FlatList<T>;


const Home = () => {
    const { user } = useAuth();
    const { leads } = useData();
    
    const userLeads = leads.filter(lead => lead.handledBy === user?.id || lead.createdBy === user?.id);

    const totalLeads = userLeads.length;
    const totalRevenue = userLeads.filter(l => l.status === LeadStatus.WON).reduce((acc, lead) => acc + (lead.revenue || 0), 0);
    const wonLeads = userLeads.filter(l => l.status === LeadStatus.WON).length;
    const hotLeads = userLeads.filter(l => l.status === LeadStatus.HOT).length;

    const stats = [
        { title: "Total Leads", value: totalLeads, color: "bg-brand-secondary" },
        { title: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, color: "bg-green-500" },
        { title: "Leads Won", value: wonLeads, color: "bg-indigo-500" },
        { title: "Hot Leads", value: hotLeads, color: "bg-red-500" }
    ];

    const renderRecentLead = ({ item }: { item: Lead }) => (
        <StyledView className="flex-row p-3 border-b border-gray-200">
            <StyledText className="w-1/3 text-sm text-gray-800 font-medium">{item.name}</StyledText>
            <StyledText className="w-1/3 text-sm text-gray-600">{item.status}</StyledText>
            <StyledText className="w-1/3 text-sm text-gray-600" numberOfLines={1}>{item.activityLog[0]?.note || 'N/A'}</StyledText>
        </StyledView>
    );

    return (
        <StyledScrollView className="bg-brand-bg flex-1">
            <StyledView className="p-4 space-y-6">
                <StyledView>
                    <StyledText className="text-3xl font-bold text-gray-800">Welcome back,</StyledText>
                    <StyledText className="text-3xl font-bold text-brand-primary">{user?.name}!</StyledText>
                    <StyledText className="mt-1 text-gray-600">Here's a summary of your activities.</StyledText>
                </StyledView>
                
                <BannerDisplay />

                <StyledView className="flex-row flex-wrap -mx-2">
                    {stats.map((stat, index) => (
                        <StyledView key={index} className="w-1/2 px-2 mb-4">
                            <StatCard title={stat.title} value={stat.value} color={stat.color} />
                        </StyledView>
                    ))}
                </StyledView>

                <Card>
                    <StyledView className="p-4 border-b border-gray-200">
                        <StyledText className="text-lg font-semibold text-gray-700">Recent Activity</StyledText>
                    </StyledView>
                    <StyledView className="flex-row p-3 bg-gray-50 border-b border-gray-200">
                        <StyledText className="w-1/3 text-xs font-bold text-gray-500 uppercase">Lead Name</StyledText>
                        <StyledText className="w-1/3 text-xs font-bold text-gray-500 uppercase">Status</StyledText>
                        <StyledText className="w-1/3 text-xs font-bold text-gray-500 uppercase">Last Activity</StyledText>
                    </StyledView>
                    {/* Fix: Replaced FlatList with StyledFlatList to address potential type issues, removed invalid `scrollEnabled` prop for nested lists. */}
                    <StyledFlatList<Lead>
                        data={userLeads.slice(0, 5)}
                        renderItem={renderRecentLead}
                        keyExtractor={item => item.id}
                    />
                </Card>
            </StyledView>
        </StyledScrollView>
    );
};

export default Home;