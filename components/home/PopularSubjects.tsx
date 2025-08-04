import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface SubjectCardProps {
  title: string;
  tutorCount: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ title, tutorCount, icon, onPress }) => {
  return (
    <TouchableOpacity 
      className="bg-white mb-2 rounded-lg p-4 shadow-sm border border-gray-200 items-center justify-center flex-1 mx-1"
      onPress={onPress}
    >
      <View className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center mb-3">
        <Ionicons name={icon} size={24} color="#374151" />
      </View>
      <Text className="font-semibold text-gray-800 text-center text-sm mb-1">
        {title}
      </Text>
      <Text className="text-xs text-gray-500">
        {tutorCount}
      </Text>
    </TouchableOpacity>
  );
};

const popularSubjects = [
  {
    id: 1,
    title: 'Mathematics',
    tutorCount: '100+ tutors',
    icon: 'calculator' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: 2,
    title: 'Science',
    tutorCount: '80+ tutors',
    icon: 'flask' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: 3,
    title: 'Languages',
    tutorCount: '90+ tutors',
    icon: 'book' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: 4,
    title: 'Programming',
    tutorCount: '50+ tutors',
    icon: 'code-slash' as keyof typeof Ionicons.glyphMap,
  },
];

export default function PopularSubjects() {
  const handleSubjectPress = (subject: string) => {
    console.log(`Selected subject: ${subject}`);
    // TODO: Navigate to subject-specific tutors or filter
  };

  return (
    <View className="mt-8">
      <Text className="text-xl font-semibold text-gray-800 mb-4">
        Popular Subjects
      </Text>
      
      {/* 2x2 Grid Layout */}
      <View className="space-y-3">
        {/* First Row */}
        <View className="flex-row space-x-2">
          <SubjectCard
            title={popularSubjects[0].title}
            tutorCount={popularSubjects[0].tutorCount}
            icon={popularSubjects[0].icon}
            onPress={() => handleSubjectPress(popularSubjects[0].title)}
          />
          <SubjectCard
            title={popularSubjects[1].title}
            tutorCount={popularSubjects[1].tutorCount}
            icon={popularSubjects[1].icon}
            onPress={() => handleSubjectPress(popularSubjects[1].title)}
          />
        </View>
        
        {/* Second Row */}
        <View className="flex-row space-x-2">
          <SubjectCard
            title={popularSubjects[2].title}
            tutorCount={popularSubjects[2].tutorCount}
            icon={popularSubjects[2].icon}
            onPress={() => handleSubjectPress(popularSubjects[2].title)}
          />
          <SubjectCard
            title={popularSubjects[3].title}
            tutorCount={popularSubjects[3].tutorCount}
            icon={popularSubjects[3].icon}
            onPress={() => handleSubjectPress(popularSubjects[3].title)}
          />
        </View>
      </View>
    </View>
  );
} 