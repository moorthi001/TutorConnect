import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TutorCardProps {
  name: string;
  subject: string;
  experience: string;
  rating: number;
  description: string;
}

export default function TutorCard({ name, subject, experience, rating, description }: TutorCardProps) {
  return (
    <View className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 mb-3">
      <View className="flex-row items-center mb-3">
        <View className="w-12 h-12 bg-gray-300 rounded-full mr-3" />
        <View className="flex-1">
          <Text className="font-semibold text-gray-800">{name}</Text>
          <Text className="text-sm text-gray-600">{subject} • {experience}</Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="star" size={16} color="#fbbf24" />
          <Text className="text-sm text-gray-600 ml-1">{rating}</Text>
        </View>
      </View>
      <Text className="text-gray-600 text-sm">
        {description}
      </Text>
    </View>
  );
} 