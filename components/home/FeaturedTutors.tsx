import React from 'react';
import { View, Text } from 'react-native';
import TutorCard from './TutorCard';

const tutorsData = [
  {
    id: 1,
    name: "Sarah Johnson",
    subject: "Mathematics",
    experience: "5 years exp",
    rating: 4.9,
    description: "Experienced math tutor specializing in algebra and calculus..."
  },
  {
    id: 2,
    name: "Michael Chen",
    subject: "Physics",
    experience: "8 years exp",
    rating: 4.8,
    description: "PhD in Physics with expertise in quantum mechanics and thermodynamics..."
  }
];

export default function FeaturedTutors() {
  return (
    <View className="mt-8">
      <Text className="text-xl font-semibold text-gray-800 mb-4">
        Featured Tutors
      </Text>
      
      {tutorsData.map((tutor) => (
        <TutorCard
          key={tutor.id}
          name={tutor.name}
          subject={tutor.subject}
          experience={tutor.experience}
          rating={tutor.rating}
          description={tutor.description}
        />
      ))}
    </View>
  );
} 