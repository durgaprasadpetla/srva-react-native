import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert, ViewProps, TextProps, TextInputProps, TouchableOpacityProps } from 'react-native';
import { useAuth } from '../context/AuthContext';
// Fix: Removed styled import from nativewind as it's not exported.

// Fix: Add type definitions to allow className prop for NativeWind and prevent TypeScript errors.
const StyledView = View as React.ComponentType<ViewProps & { className?: string }>;
const StyledText = Text as React.ComponentType<TextProps & { className?: string }>;
const StyledTextInput = TextInput as React.ComponentType<TextInputProps & { className?: string }>;
const StyledTouchableOpacity = TouchableOpacity as React.ComponentType<TouchableOpacityProps & { className?: string }>;
const StyledSafeAreaView = SafeAreaView as React.ComponentType<ViewProps & { className?: string }>;


const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await login(email);
    } catch (err) {
      if (err instanceof Error) {
        Alert.alert("Login Failed", err.message);
      } else {
        Alert.alert("Login Failed", "An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-brand-bg justify-center items-center">
      <StyledView className="w-full max-w-sm p-8 space-y-8 bg-white rounded-2xl shadow-xl">
        <StyledView className="items-center">
          <StyledText className="text-4xl font-bold text-center text-brand-primary">SRVA partner</StyledText>
          <StyledText className="mt-2 text-gray-600">Login to access your dashboard.</StyledText>
        </StyledView>
        
        <StyledView className="mt-4 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
            <StyledText className="font-semibold text-center mb-2">Use a mock email from the list:</StyledText>
            <StyledText className="text-xs">srinivas.k@srvapartner.com (Super Admin)</StyledText>
            <StyledText className="text-xs">lakshmi.p@srvapartner.com (Admin)</StyledText>
            <StyledText className="text-xs">arjun.r@srvapartner.com (Employee)</StyledText>
            <StyledText className="text-xs">anusha.c@srvapartner.com (Partner)</StyledText>
        </StyledView>
        
        <StyledView className="space-y-4">
          <StyledTextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email address"
            keyboardType="email-address"
            autoCapitalize="none"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base"
          />
          <StyledTextInput
            placeholder="Password (disabled for demo)"
            secureTextEntry
            editable={false}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base bg-gray-100 text-gray-500"
          />
        </StyledView>

        <StyledTouchableOpacity
          onPress={handleSubmit}
          disabled={loading}
          className="w-full flex-row justify-center py-3 px-4 bg-brand-primary rounded-lg shadow-md active:bg-brand-primary-dark"
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <StyledText className="text-white text-base font-semibold">Sign in</StyledText>
          )}
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default LoginScreen;
