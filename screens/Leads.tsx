import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, SafeAreaView, ViewProps, TextProps, TextInputProps, TouchableOpacityProps, FlatListProps } from 'react-native';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Lead, LeadStatus, Role, User } from '../types';
// AddLeadModal and LeadDetailModal would also need to be converted to React Native
// For brevity, their invocation is shown, assuming they are converted.
// import AddLeadModal from '../components/leads/AddLeadModal'; 
// import LeadDetailModal from '../components/leads/LeadDetailModal'; 
import { Picker } from '@react-native-picker/picker'; // Assuming this library is added

// Fix: Add type definitions to allow className prop for NativeWind and prevent TypeScript errors.
const StyledSafeAreaView = SafeAreaView as React.ComponentType<ViewProps & { className?: string }>;
const StyledView = View as React.ComponentType<ViewProps & { className?: string }>;
const StyledText = Text as React.ComponentType<TextProps & { className?: string }>;
const StyledTextInput = TextInput as React.ComponentType<TextInputProps & { className?: string }>;
const StyledTouchableOpacity = TouchableOpacity as React.ComponentType<TouchableOpacityProps & { className?: string }>;
const StyledFlatList = FlatList as new <T>() => FlatList<T>;

const Leads = () => {
    const { user } = useAuth();
    const { leads, users, findUserById } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All');

    const getStatusColor = (status: LeadStatus) => {
        const colors: Record<LeadStatus, string> = {
            [LeadStatus.HOT]: 'bg-red-100',
            [LeadStatus.WARM]: 'bg-orange-100',
            [LeadStatus.COLD]: 'bg-sky-100',
            [LeadStatus.WON]: 'bg-green-100',
            [LeadStatus.LOST]: 'bg-gray-200',
            [LeadStatus.PENDING_APPROVAL]: 'bg-indigo-100',
        };
        const textColors: Record<LeadStatus, string> = {
            [LeadStatus.HOT]: 'text-red-800',
            [LeadStatus.WARM]: 'text-orange-800',
            [LeadStatus.COLD]: 'text-sky-800',
            [LeadStatus.WON]: 'text-green-800',
            [LeadStatus.LOST]: 'text-gray-700',
            [LeadStatus.PENDING_APPROVAL]: 'text-indigo-800',
        };
        return {
            bg: colors[status] || 'bg-gray-100',
            text: textColors[status] || 'text-gray-800'
        };
    };

    const filteredLeads = useMemo(() => {
        return leads
            .filter(lead => {
                if (user?.role === Role.SUPER_ADMIN) return true;
                if (user?.role === Role.EMPLOYEE || user?.role === Role.PARTNER) {
                    return lead.handledBy === user.id || lead.createdBy === user.id;
                }
                return true;
            })
            .filter(lead => statusFilter === 'All' || lead.status === statusFilter)
            .filter(lead => 
                lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
    }, [leads, user, statusFilter, searchTerm]);

    const renderLeadItem = ({ item }: { item: Lead }) => {
        const statusStyle = getStatusColor(item.status);
        return (
            <StyledTouchableOpacity className="bg-white p-4 my-1 mx-4 rounded-lg shadow-sm border border-gray-200">
                <StyledView className="flex-row justify-between items-center">
                    <StyledView className="flex-1">
                        <StyledText className="font-bold text-base text-gray-800">{item.name}</StyledText>
                        <StyledText className="text-sm text-gray-500">{item.email}</StyledText>
                    </StyledView>
                    <StyledView className={`px-2 py-1 rounded-full ${statusStyle.bg}`}>
                        <StyledText className={`text-xs font-semibold ${statusStyle.text}`}>{item.status}</StyledText>
                    </StyledView>
                </StyledView>
                <StyledView className="flex-row justify-between mt-2 pt-2 border-t border-gray-100">
                    <StyledText className="text-sm text-gray-600">Revenue: ${item.revenue?.toLocaleString() || 'N/A'}</StyledText>
                    <StyledText className="text-sm text-gray-600">By: {findUserById(item.handledBy)?.name || 'N/A'}</StyledText>
                </StyledView>
            </StyledTouchableOpacity>
        );
    };

    return (
        <StyledSafeAreaView className="flex-1 bg-brand-bg">
            <StyledView className="p-4 bg-white border-b border-gray-200 space-y-3">
                 <StyledTextInput 
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChangeText={setSearchTerm}
                    className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg"
                />
                <StyledView className="border border-gray-300 rounded-lg bg-gray-100">
                    <Picker
                        selectedValue={statusFilter}
                        onValueChange={(itemValue) => setStatusFilter(itemValue)}
                    >
                        <Picker.Item label="All Statuses" value="All" />
                        {Object.values(LeadStatus).map(s => <Picker.Item key={s} label={s} value={s} />)}
                    </Picker>
                </StyledView>
            </StyledView>
            {/* Fix: Replaced FlatList with StyledFlatList and fixed ListEmptyComponent prop */}
            <StyledFlatList<Lead>
                data={filteredLeads}
                renderItem={renderLeadItem}
                keyExtractor={item => item.id}
                ListEmptyComponent={<StyledText className="text-center text-gray-500 mt-10">No leads found.</StyledText>}
            />
        </StyledSafeAreaView>
    );
};

export default Leads;
