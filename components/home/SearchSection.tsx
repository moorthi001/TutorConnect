import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { usePathname } from 'expo-router';

export default function SearchSection({ showSubject = true, showLocation = true, onSearch }
    : { showSubject?: boolean, showLocation?: boolean, onSearch?: (params: { subject: string, location: string }) => void }) {


    const { subject: subjectParam, location: locationParam } = useLocalSearchParams();
    const [subject, setSubject] = useState<string>(subjectParam as string || '');
    const [location, setLocation] = useState<string>(locationParam as string || '');
    const router = useRouter();
    const pathname = usePathname();

    // Validation: Enable search button only if at least one field has content
    const isSearchEnabled = subject.trim() !== '' || location.trim() !== '';
    const isSearchPage = pathname.includes('/search');

    useEffect(() => {
        if (isSearchEnabled && isSearchPage) {
            console.log('call service if value is present in search page', isSearchPage);
        } else {
            console.log("home page");
            setSubject('');
            setLocation('');
        }
    }, []);

    useEffect(() => {
        if (subjectParam || locationParam) {
            setSubject(subjectParam as string);
            setLocation(locationParam as string);
        }
    }, [subjectParam, locationParam]);



    const handleSearch = () => {
        if (!isSearchEnabled) return;

        if (onSearch) {
            onSearch({ subject, location });
        }

    }

    return (
        <View className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <Text className="text-xl font-semibold text-gray-800 mb-4">
                Search Tutors
            </Text>

            <View className="space-y-4">
                {/* Subject Input */}
                {showSubject && (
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
                )}

                {/* Location Input */}
                {showLocation && (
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
                )}
                {/* Search Button */}
                <TouchableOpacity
                    className={`py-4 rounded-lg ${isSearchEnabled ? 'bg-primary' : 'bg-gray-300'}`}
                    onPress={handleSearch}
                    disabled={!isSearchEnabled}
                >
                    <Text className={`text-center font-semibold text-lg ${isSearchEnabled ? 'text-white' : 'text-gray-500'}`}>
                        Search
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
} 