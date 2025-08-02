import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function TitleSection() {

  const router = useRouter();
  return (
    <View className="items-center mb-8">
      <Text className="text-3xl font-bold text-gray-800 text-center mb-4">
        Find Your Perfect Tutor
      </Text>
      <Text className="text-gray-600 text-center text-base leading-6 mb-8">
        Connect with qualified teachers and tutors for personalized learning
      </Text>

      {/* Main Action Buttons */}
      <View className="w-full space-y-4">
        <TouchableOpacity className="bg-primary py-4 rounded-lg w-full" onPress={() => router.push('/student/registration')}>
          <Text className="text-white text-center font-semibold text-lg">
            Find a Tutor
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="border-2 border-gray-300 py-4 rounded-lg w-full">
          <Text className="text-gray-700 text-center font-semibold text-lg">
            Become a Tutor
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 