import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogin = () => {
    if (!formData.email || !formData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Handle login logic here
    Alert.alert('Success', 'Login successful!');
    console.log('Login:', formData);
    
    // Navigate back or to dashboard
    router.back();
  };

  const isFormValid = formData.email.trim() && formData.password.trim();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          {/* Header */}

          {/* Welcome Text */}
          <View className="mb-8">
            <Text className="text-3xl font-bold text-gray-800 mb-2">
              Welcome Back
            </Text>
            <Text className="text-gray-600 text-base">
              Sign in to your TutorConnect account
            </Text>
          </View>

          {/* Form */}
          <View className="space-y-4">
            {/* Email */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Email Address
              </Text>
              <TextInput
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                className="bg-white border border-gray-200 rounded-lg py-4 px-4 text-gray-700 outline-primary"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            {/* Password */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Password
              </Text>
              <TextInput
                placeholder="Enter your password"
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                secureTextEntry
                className="bg-white border border-gray-200 rounded-lg py-4 px-4 text-gray-700 outline-primary"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity className="mt-4 self-end">
            <Text className="text-gray-600 text-sm">
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            className={`mt-8 py-4 rounded-lg ${isFormValid ? 'bg-primary' : 'bg-gray-300'}`}
            onPress={handleLogin}
            disabled={!isFormValid}
          >
            <Text className={`text-center  font-semibold text-lg ${isFormValid ? 'text-white' : 'text-gray-500'}`}>
              Login
            </Text>
          </TouchableOpacity>

          {/* Sign Up Link */}
          {/* <View className="flex-row justify-center mt-6">
            <Text className="text-gray-600">Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/auth/signup')}>
              <Text className="text-gray-800 font-semibold">Sign Up</Text>
            </TouchableOpacity>
          </View> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
} 