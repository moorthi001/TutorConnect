import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SearchSection() {

    const [subject, setSubject] = useState('');
    const [location, setLocation] = useState('');
    const router = useRouter();

    const handleSearch = () => {
        console.log('Searching for tutors with subject:', subject, 'and location:', location);
        router.push(`/search?subject=${encodeURIComponent(subject)}&location=${encodeURIComponent(location)}`);
    }

    return (
        <View className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <Text className="text-xl font-semibold text-gray-800 mb-4">
                Search Tutors
            </Text>

            <View className="space-y-4">
                {/* Subject Input */}
                <View className="relative">
                    <View className="absolute left-3 top-4 z-10">
                        <Ionicons name="search" size={20} color="#9ca3af" />
                    </View>
                    <TextInput
                        placeholder="Subject or topic"
                        value={subject}
                        onChangeText={setSubject}
                        className="bg-gray-50 border border-gray-200 outline-primary rounded-lg py-4 pl-12 pr-4 text-gray-700"
                        placeholderTextColor="#9ca3af"
                    />
                </View>

                {/* Location Input */}
                <View className="relative">
                    <View className="absolute left-3 top-4 z-10">
                        <Ionicons name="location" size={20} color="#9ca3af" />
                    </View>
                    <TextInput
                        placeholder="Location"
                        value={location}
                        onChangeText={setLocation}
                        className="bg-gray-50 border border-gray-200 outline-primary rounded-lg py-4 pl-12 pr-4 text-gray-700"
                        placeholderTextColor="#9ca3af"
                    />
                </View>

                {/* Search Button */}
                <TouchableOpacity className="bg-primary py-4 rounded-lg" onPress={handleSearch}>
                    <Text className="text-white text-center font-semibold text-lg">
                        Search
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
} 